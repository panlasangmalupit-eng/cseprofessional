// App Component
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  where,
} from "firebase/firestore/lite";
import { ArrowLeft, CheckCircle, Info, RefreshCw, XCircle } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { generateDailyTip } from "./aiService";
import AdminView from "./components/AdminView";
import BookmarksView from "./components/BookmarksView";
import CalendarView from "./components/CalendarView";
import ChatBox from "./components/ChatBox";
import DictionaryView from "./components/DictionaryView";
import EnglishLessonView from "./components/EnglishLessonView";
import ExamSetupView from "./components/ExamSetupView";
import { GuideView } from "./components/GuideView";
import { HistoryView } from "./components/HistoryView";
import PricingView from "./components/PricingView";
import QuizView from "./components/QuizView";
import { ResultsView } from "./components/ResultsView";
import { StudyView } from "./components/StudyView";
import { CSE_QUESTIONS, STUDY_MATERIALS } from "./constants";
import { ALL_FETCHED_QUESTIONS } from "./fetched_questions";
import { auth, db, googleProvider } from "./firebase";
import {
  Category,
  ExamLevel,
  ExamResult,
  Question,
  ReferenceItem,
  UserProfile,
  View,
} from "./types";
import {
  downloadICSFile,
  generateGoogleCalendarLink,
  getLocalDateStr,
  shuffleArray,
} from "./utils";

import {
  AlertCircle,
  ArrowRight,
  Book,
  Bookmark,
  BookOpen,
  Calendar,
  ClipboardList,
  Crown,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  History,
  Languages,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  User,
  X,
} from "lucide-react";

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format time parts manually to ensure consistent 0-padding
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const isPm = hours >= 12;

  const hour12 = hours % 12 || 12;
  const hourStr = hour12.toString().padStart(2, "0");
  const minuteStr = minutes.toString().padStart(2, "0");
  const ampmStr = isPm ? "PM" : "AM";

  return (
    <div className="digital-clock">
      <div className="digital-clock-time">
        <span className="clock-hour">{hourStr}</span>
        <span className="clock-colon">:</span>
        <span className="clock-minute">{minuteStr}</span>
        <span className="clock-ampm">{ampmStr}</span>
      </div>
      <div className="digital-clock-date">
        <span>
          {time.toLocaleDateString([], {
            weekday: "short",
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>
    </div>
  );
};

const App = () => {
  const [currentView, setCurrentView] = useState<View>(() => {
    // Priority 1: Restore ongoing quiz
    const savedQuiz = localStorage.getItem("cse_ongoing_quiz");
    if (savedQuiz) {
      try {
        const parsed = JSON.parse(savedQuiz);
        // Extra validation: Check if it has essential fields
        if (parsed && parsed.questions && Array.isArray(parsed.questions)) {
          return "QUIZ";
        }
      } catch (e) {
        console.error("Corrupt quiz data found during view init, resetting.");
        localStorage.removeItem("cse_ongoing_quiz");
      }
    }

    // Priority 2: Restore last visited view (Dictionary, Calendar, etc.)
    const lastView = localStorage.getItem("cse_last_view") as View;
    const SAFE_VIEWS = [
      "DICTIONARY",
      "CALENDAR",
      "PRICING",
      "SETTINGS",
      "ADMIN",
      "DASHBOARD",
      "ENGLISH_LESSON",
    ];
    if (lastView && SAFE_VIEWS.includes(lastView)) {
      return lastView;
    }

    // Priority 3: Onboarding Check
    const completed = localStorage.getItem("cse_onboarding_completed");
    // If completed is 'false' (from settings reset) or null/undefined, show onboarding
    // Only skip if explicitly 'true'
    return completed === "true" ? "DASHBOARD" : "ONBOARDING";
  });

  const [onboardingStep, setOnboardingStep] = useState(0);

  // Ref to track sign-up flow and prevent auto-login
  const isSignUpFlow = useRef(false);

  const [results, setResults] = useState<ExamResult[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);
  const [dismissedDbErrorDate, setDismissedDbErrorDate] = useState<
    string | null
  >(() => localStorage.getItem("cse_db_error_dismissed_date"));
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Calendar State
  const [examSchedule, setExamSchedule] = useState<string | null>(
    localStorage.getItem("cse_exam_date"),
  );

  // Auth State
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true,
  );
  const [showUploadQR, setShowUploadQR] = useState(false);

  // Auth Modal State
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<"LOGIN" | "SIGNUP" | "FORGOT">(
    "LOGIN",
  );
  const [authEmail, setAuthEmail] = useState("");
  const [authFullName, setAuthFullName] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  const [preExamConfig, setPreExamConfig] = useState<{
    level: ExamLevel;
    selectedCategories: Category[];
    itemCount: number;
    language: "English" | "Filipino" | "Both";
    mode: "EXAM" | "PRACTICE";
  } | null>(null);

  const [schedule, setSchedule] = useState<Record<string, "EXAM" | "REVIEW">>(
    {},
  );
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());

  // Load Bookmarks (Persistent & Cloud Synced)
  useEffect(() => {
    const loadBookmarks = async () => {
      if (!user) {
        setBookmarks(new Set());
        return;
      }

      let stored: string | null = null;

      // 1. Try Local Storage first (Cache)
      stored = localStorage.getItem(`cse_bookmarks_${user.uid}`);

      // 2. Try Cloud if online
      if (db && navigator.onLine) {
        try {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists() && docSnap.data().bookmarks) {
            const cloudBookmarks = docSnap.data().bookmarks;
            setBookmarks(new Set(cloudBookmarks));
            // Update local cache
            localStorage.setItem(
              `cse_bookmarks_${user.uid}`,
              JSON.stringify(cloudBookmarks),
            );
            return; // Found in cloud, use it
          }
        } catch (e: any) {
          const msg = e?.message || e?.toString() || "";
          const code = e?.code || "";
          if (msg.includes("Quota exceeded") || code === "resource-exhausted") {
            console.warn(
              "Quota exceeded: Bookmarks loaded from local cache only.",
            );
          } else if (
            msg.includes("aborted") ||
            msg.includes("Abort") ||
            msg.includes("undefined") ||
            msg.includes("Request failed")
          ) {
          } else {
            console.error("Error loading bookmarks from cloud", e);
          }
        }
      }

      if (stored) {
        try {
          const ids = JSON.parse(stored);
          if (Array.isArray(ids)) setBookmarks(new Set(ids));
        } catch (e) {
          console.error("Failed to parse bookmarks", e);
        }
      } else {
        setBookmarks(new Set()); // Reset if nothing found
      }
    };

    loadBookmarks();
  }, [user]);

  const toggleBookmark = (questionId: string) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }

      const bookmarkArray = Array.from(next);

      if (user) {
        // User: Local Cache + Cloud
        localStorage.setItem(
          `cse_bookmarks_${user.uid}`,
          JSON.stringify(bookmarkArray),
        );
        if (db && navigator.onLine) {
          const docRef = doc(db, "users", user.uid);
          // Fire and forget cloud sync
          setDoc(docRef, { bookmarks: bookmarkArray }, { merge: true }).catch(
            () => {},
          );
        }
      }

      return next;
    });
  };

  const [currentQuiz, setCurrentQuiz] = useState<{
    questions: Question[];
    currentIndex: number;
    userAnswers: number[];
    timeLeft: number;
    hasAnsweredCurrent: boolean;
    level: ExamLevel;
    mode: "EXAM" | "PRACTICE";
  } | null>(() => {
    const saved = localStorage.getItem("cse_ongoing_quiz");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to restore quiz", e);
        return null;
      }
    }
    return null;
  });

  const [lastQuizReview, setLastQuizReview] = useState<{
    questions: Question[];
    userAnswers: number[];
  } | null>(null);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
    }
  };

  // Keep a ref to the latest quiz state to avoid stale closures in effects without triggering re-renders
  const latestQuizState = React.useRef(currentQuiz);
  useEffect(() => {
    latestQuizState.current = currentQuiz;
  }, [currentQuiz]);

  // Auto-Migration: Upload Local Questions to Cloud (Run once)
  useEffect(() => {
    const migrateQuestions = async () => {
      // Guard: Check if already done or if DB is missing
      if (
        localStorage.getItem("cse_db_migration_complete") === "true" ||
        !db ||
        !isOnline ||
        !user?.isAdmin
      )
        return;

      try {
        let count = 0;
        // Upload in chunks to avoid overwhelming the network
        const chunkSize = 50;
        for (let i = 0; i < CSE_QUESTIONS.length; i += chunkSize) {
          const chunk = CSE_QUESTIONS.slice(i, i + chunkSize);
          await Promise.all(
            chunk.map(async (q) => {
              const docRef = doc(db, "questions", q.id);
              // Check if exists first to save writes? No, setDoc with merge is fine.
              // We remove 'id' from the data payload as it's the key
              const { id, ...data } = q;
              await setDoc(
                docRef,
                {
                  ...data,
                  uploadedAt: new Date().toISOString(),
                  source: "AUTO_MIGRATION",
                  isVerified: true,
                },
                { merge: true },
              );
            }),
          );
          count += chunk.length;
        }

        localStorage.setItem("cse_db_migration_complete", "true");
        // Refresh DB questions
        window.location.reload();
      } catch (e: any) {
        if (e?.message?.includes("Quota exceeded")) return;
        console.error("Migration failed:", e);
      }
    };

    // Delay slightly to allow app to load
    const timer = setTimeout(migrateQuestions, 3000);
    return () => clearTimeout(timer);
  }, [db, isOnline, user]);

  // Cloud Sync Effect for Exam Progress (Debounced)
  useEffect(() => {
    if (!user || !db) return;

    // Only save if there is an active quiz
    // If currentQuiz is null, we might want to delete from cloud?
    // Handled separately in cleanup functions (submit/exit).
    if (!currentQuiz) return;

    const saveToCloud = async () => {
      const quizToSave = latestQuizState.current;
      if (!quizToSave) return;

      try {
        // Save to 'ongoing_exams' collection with userID as document ID
        const docRef = doc(db, "ongoing_exams", user.uid);
        await setDoc(docRef, {
          ...quizToSave,
          userId: user.uid,
          lastUpdated: new Date().toISOString(),
        });
      } catch (e) {
        console.error("Failed to sync exam progress:", e);
      }
    };

    // Debounce save (e.g., 2 seconds after last answer/nav change)
    const timeoutId = setTimeout(saveToCloud, 2000);

    return () => clearTimeout(timeoutId);
  }, [
    user,
    // Trigger save only on meaningful state changes, NOT on every timer tick
    currentQuiz?.userAnswers,
    currentQuiz?.currentIndex,
    currentQuiz?.hasAnsweredCurrent,
  ]);

  // Restore from Cloud on Login (if no local session)
  useEffect(() => {
    const checkCloudSession = async () => {
      if (!user || !db) return;

      // If we already have a local session active, don't overwrite it automatically
      // (Local is usually more up-to-date if they are on the same device)
      if (currentQuiz) return;

      try {
        const docRef = doc(db, "ongoing_exams", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          // Optional: Ask user if they want to resume?
          // For now, auto-resume if it looks valid
          if (data && data.questions && data.timeLeft > 0) {
            setInfoModal({
              show: true,
              title: "Unfinished Exam Found",
              message:
                "Found an unfinished exam from another device. Do you want to resume it?",
              type: "CONFIRM",
              actionLabel: "Resume",
              onAction: () => {
                const { userId, lastUpdated, ...quizState } = data as any;
                setCurrentQuiz(quizState);
                setCurrentView("QUIZ");
              },
            });
          }
        }
      } catch (e: any) {
        const msg = e?.message || e?.toString() || "";
        const code = e?.code || "";
        if (msg.includes("Quota exceeded") || code === "resource-exhausted") {
          return;
        } else if (
          msg.includes("aborted") ||
          msg.includes("Abort") ||
          msg.includes("undefined") ||
          msg.includes("Request failed")
        ) {
          return;
        } else {
          console.error("Error checking cloud session:", e);
        }
      }
    };

    if (user && !currentQuiz) {
      checkCloudSession();
    }
  }, [user]); // Run once when user logs in

  // Auto-Migration for Fetched Questions
  useEffect(() => {
    const migrateFetchedQuestions = async () => {
      // Updated key to force re-migration for new questions (Clerical/Analytical)
      if (
        localStorage.getItem("cse_fetched_migration_complete_v2") === "true" ||
        !db ||
        !isOnline ||
        !user?.isAdmin
      )
        return;
      try {
        const batchSize = 50;
        for (let i = 0; i < ALL_FETCHED_QUESTIONS.length; i += batchSize) {
          const chunk = ALL_FETCHED_QUESTIONS.slice(i, i + batchSize);
          await Promise.all(
            chunk.map(async (q) => {
              const docRef = doc(db, "questions", q.id);
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              const { id, ...data } = q;
              await setDoc(
                docRef,
                {
                  ...data,
                  uploadedAt: new Date().toISOString(),
                  source: "FETCHED_MIGRATION",
                  isVerified: true,
                },
                { merge: true },
              );
            }),
          );
        }
        localStorage.setItem("cse_fetched_migration_complete_v2", "true");
      } catch (e: any) {
        if (e?.message?.includes("Quota exceeded")) return;
        console.error("Fetched migration failed:", e);
      }
    };

    // Delay to allow auth/db init
    const timer = setTimeout(migrateFetchedQuestions, 5000);
    return () => clearTimeout(timer);
  }, [db, isOnline, user]);

  // Persist Quiz State (Local)
  useEffect(() => {
    if (currentQuiz) {
      localStorage.setItem("cse_ongoing_quiz", JSON.stringify(currentQuiz));
    } else {
      localStorage.removeItem("cse_ongoing_quiz");
    }
  }, [currentQuiz]);

  // Persist General View State (Dictionary, Calendar, etc.)
  useEffect(() => {
    // Don't overwrite if we are in a temporary/complex state
    // QUIZ is handled by cse_ongoing_quiz logic
    // LEVEL_SELECT and RESULTS rely on volatile state, so fall back to DASHBOARD/last safe view
    const SAFE_VIEWS = [
      "DICTIONARY",
      "CALENDAR",
      "PRICING",
      "SETTINGS",
      "ADMIN",
      "DASHBOARD",
      "ENGLISH_LESSON",
    ];

    if (SAFE_VIEWS.includes(currentView)) {
      localStorage.setItem("cse_last_view", currentView);
    }
  }, [currentView]);

  const [dailyReminder, setDailyReminder] = useState<{
    type: "STUDY" | "EXAM";
    message: string;
  } | null>(null);

  const [dbQuestions, setDbQuestions] = useState<Question[]>(() => {
    // Initialize from local storage if available (Instant Offline Access)
    try {
      const cached = localStorage.getItem("cse_questions_cache");
      return cached ? JSON.parse(cached) : [];
    } catch (e) {
      console.error("Failed to load questions from cache", e);
      return [];
    }
  });
  const [allAnsweredIds, setAllAnsweredIds] = useState<Set<string>>(new Set());
  const [announcements, setAnnouncements] = useState<any[]>([]);

  useEffect(() => {
    const fetchAnnouncements = async (retryCount = 0) => {
      const ONE_HOUR = 60 * 60 * 1000;

      const filterValidAnnouncements = (list: any[]) => {
        return list.filter((a) => {
          if (!a.createdAt) return false;
          const created = new Date(a.createdAt).getTime();
          return Date.now() - created < ONE_HOUR;
        });
      };

      // 1. Check Local Cache First
      const cached = localStorage.getItem("cse_announcements_cache");
      const cachedTime = localStorage.getItem("cse_announcements_time");
      const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

      if (cached && cachedTime) {
        const age = Date.now() - parseInt(cachedTime);
        if (age < CACHE_DURATION) {
          // Use cache if fresh, BUT filter for expired items inside
          const cachedData = JSON.parse(cached);
          const valid = filterValidAnnouncements(cachedData);

          setAnnouncements(valid);
          // If really fresh (< 5 mins), skip fetch entirely
          if (age < 5 * 60 * 1000) return;
        }
      }

      if (!navigator.onLine) return;
      if (!db) return;

      try {
        const q = query(
          collection(db, "announcements"),
          orderBy("createdAt", "desc"),
          limit(1),
        );
        const snapshot = await getDocs(q);
        const fetched = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Filter out older than 1 hour
        const validFetched = filterValidAnnouncements(fetched);

        setAnnouncements((prev) => {
          // Simple equality check to avoid unnecessary re-renders
          if (JSON.stringify(prev) === JSON.stringify(validFetched))
            return prev;
          return validFetched;
        });

        // Update Cache (store everything fetched, or just valid? Store valid to save space)
        localStorage.setItem(
          "cse_announcements_cache",
          JSON.stringify(validFetched),
        );
        localStorage.setItem("cse_announcements_time", Date.now().toString());
      } catch (e: any) {
        const msg = e?.message || e?.toString() || "";
        const code = e?.code || "";
        if (msg.includes("Quota exceeded") || code === "resource-exhausted") {
          console.warn("Quota exceeded: Announcements disabled temporarily.");
          if (cached) {
            const cachedData = JSON.parse(cached);
            setAnnouncements(filterValidAnnouncements(cachedData));
          }
          return;
        }
        const isNetworkError =
          msg.includes("Failed to fetch") ||
          code === "unavailable" ||
          msg.includes("undefined") ||
          msg.includes("Network") ||
          msg.includes("network-request-failed") ||
          msg.includes("auth/network-request-failed") ||
          msg.includes("ERR_NETWORK_IO_SUSPENDED") ||
          msg.includes("ERR_NETWORK_CHANGED") ||
          msg.includes("IO_SUSPENDED") ||
          msg.includes("aborted") ||
          msg.includes("Abort");

        if (!isNetworkError) {
          console.error("Failed to fetch announcements", e);
        }

        if (isNetworkError && retryCount < 2) {
          setTimeout(() => fetchAnnouncements(retryCount + 1), 2000);
          return;
        }

        if (cached) {
          const cachedData = JSON.parse(cached);
          setAnnouncements(filterValidAnnouncements(cachedData));
        }
      }
    };

    fetchAnnouncements();
    // Poll every 15 minutes (Optimized to save quota)
    const interval = setInterval(fetchAnnouncements, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, [db]);

  // Load Answered History (Persistent)
  useEffect(() => {
    const stored = localStorage.getItem("cse_all_answered_ids");
    if (stored) {
      try {
        const ids = JSON.parse(stored);
        if (Array.isArray(ids)) {
          setAllAnsweredIds(new Set(ids));
        }
      } catch (e) {
        console.error("Failed to parse answered IDs", e);
      }
    }
  }, []);

  const [selectedPlan, setSelectedPlan] = useState<"WEEKLY" | "LIFETIME">(
    "WEEKLY",
  );
  const [showPaymentQR, setShowPaymentQR] = useState(false);
  const selectedPlanLabel =
    selectedPlan === "WEEKLY" ? "Weekly Access" : "Lifetime Access";
  const selectedPlanAmount = selectedPlan === "WEEKLY" ? "₱100" : "₱350";

  // Handle Navigation with Warning
  const handleNavigation = (targetView: View) => {
    if (currentView === "QUIZ" && currentQuiz) {
      setInfoModal({
        show: true,
        title: "Confirm Navigation",
        message:
          currentQuiz.mode === "EXAM"
            ? "Warning: You are currently taking an exam. Exiting now will end your session. Are you sure you want to exit?"
            : "Warning: You are currently in a practice session. Exiting will lose your current progress. Are you sure?",
        actionLabel: "Yes, Exit",
        onAction: () => {
          setCurrentView(targetView);
          setCurrentQuiz(null); // Clear local quiz state

          // Cleanup Cloud Session immediately
          if (user && db) {
            deleteDoc(doc(db, "ongoing_exams", user.uid)).catch(() => {});
          }
        },
      });
    } else {
      setCurrentView(targetView);
    }
  };

  // Browser Navigation Warning (Reload/Close)
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (currentView === "QUIZ" && currentQuiz) {
        e.preventDefault();
        e.returnValue = ""; // Required for Chrome
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [currentView, currentQuiz]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    if (!dismissedDbErrorDate) return;
    const today = new Date().toDateString();
    if (dismissedDbErrorDate !== today) {
      localStorage.removeItem("cse_db_error_dismissed_date");
      setDismissedDbErrorDate(null);
    }
  }, [dismissedDbErrorDate]);

  // AUTH EFFECT
  useEffect(() => {
    let isMounted = true;

    if (!auth || !isOnline) {
      if (isMounted) setAuthLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!isMounted) return;

      // If we are in the middle of a sign-up flow, ignore the intermediate "signed in" state
      // to prevent auto-login before we redirect to the login screen.
      if (isSignUpFlow.current && firebaseUser) {
        return;
      }

      if (firebaseUser) {
        // Check Local Storage for Premium Expiry
        const storedExpiry = localStorage.getItem("cse_premium_expiry");
        const isLifetime =
          localStorage.getItem("cse_premium_lifetime") === "true";
        let isPremium = false;
        let premiumExpiry: number | null = null;

        if (isLifetime) {
          isPremium = true;
        } else if (storedExpiry) {
          const expiryDate = parseInt(storedExpiry);
          if (Date.now() < expiryDate) {
            isPremium = true;
            premiumExpiry = expiryDate;
          } else {
            // Expired
            localStorage.removeItem("cse_premium_expiry");
          }
        }

        // Also check Mock Firebase (for backward compatibility or overrides)
        if (firebaseUser.email?.includes("premium")) isPremium = true;

        let isAdmin = false;

        // OFFLINE ADMIN SUPPORT:
        // 1. Check Local Storage Override
        if (localStorage.getItem("cse_is_admin") === "true") {
          isAdmin = true;
        }
        // 2. Hardcoded Admin for specific email
        if (firebaseUser.email === "admin@test.com") {
          isAdmin = true;
        }

        // Fetch User Role and Premium Status from Firestore
        if (db) {
          try {
            const userRef = doc(db, "users", firebaseUser.uid);
            const userSnap = await getDoc(userRef);

            if (!isMounted) return; // Guard after await

            if (userSnap.exists()) {
              const userData = userSnap.data();
              if (userData.isAdmin === true) isAdmin = true;

              // Restore Premium from Cloud if valid
              if (userData.isPremium === true) {
                // Check expiry if it exists
                if (userData.premiumExpiry) {
                  let expiryTimestamp = userData.premiumExpiry;
                  // Handle legacy/string format if present
                  if (typeof expiryTimestamp === "string") {
                    expiryTimestamp = new Date(expiryTimestamp).getTime();
                  }

                  if (Date.now() < expiryTimestamp) {
                    isPremium = true;
                    premiumExpiry = expiryTimestamp;
                    // Sync back to local storage
                    localStorage.setItem(
                      "cse_premium_expiry",
                      expiryTimestamp.toString(),
                    );
                  }
                } else {
                  // Lifetime or no expiry set
                  isPremium = true;
                  localStorage.setItem("cse_premium_lifetime", "true");
                }
              }
            }
          } catch (e: any) {
            if (!isMounted) return;
            const msg = e?.message || e?.toString() || "";
            const code = e?.code || "";
            if (
              msg.includes("Quota exceeded") ||
              code === "resource-exhausted"
            ) {
            } else if (
              msg.includes("aborted") ||
              msg.includes("Abort") ||
              msg.includes("undefined") ||
              msg.includes("Request failed") ||
              msg.includes("Failed to fetch")
            ) {
            } else {
              console.error("Error fetching user data:", e);
            }
          }
        }

        if (isMounted) {
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
            isPremium: isPremium,
            premiumExpiry: premiumExpiry,
            isAdmin: isAdmin,
          });
        }

        // Track User Login (Admin Feature)
        if (db && isMounted) {
          const userRef = doc(db, "users", firebaseUser.uid);
          setDoc(
            userRef,
            {
              email: firebaseUser.email,
              displayName: firebaseUser.displayName,
              photoURL: firebaseUser.photoURL,
              lastLogin: new Date().toISOString(),
              isPremium: isPremium,
              isAdmin: isAdmin,
            },
            { merge: true },
          ).catch(() => {});
        }
      } else {
        if (isMounted) {
          setUser(null);
          setResults([]); // Clear results on logout
        }
      }
      if (isMounted) setAuthLoading(false);
    });
    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  // Daily Notification Check
  useEffect(() => {
    const checkDailyReminder = () => {
      if (!("Notification" in window) || Notification.permission !== "granted")
        return;

      const lastNotificationDate = localStorage.getItem(
        "cse_last_notification_date",
      );
      const today = new Date().toDateString();

      if (lastNotificationDate !== today) {
        new Notification("Time to Review! 📚", {
          body: "Consistency is key. Take a quick quiz today to keep your mind sharp!",
        });
        localStorage.setItem("cse_last_notification_date", today);
      }
    };

    checkDailyReminder();
  }, []);

  // Fetch Questions from Firestore (Exposed for Refresh)
  const fetchQuestions = async (retryCount = 0, force = false) => {
    // 1. Check Cache Freshness (Skip if not forced)
    const cachedTime = localStorage.getItem("cse_questions_time");
    const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

    // If we have questions loaded and cache is fresh, skip network (unless forced)
    if (!force && dbQuestions.length > 0 && cachedTime) {
      const age = Date.now() - parseInt(cachedTime);
      if (age < CACHE_DURATION) {
        return;
      }
    }

    if (!db) return;
    try {
      const qRef = collection(db, "questions");
      const qSnap = await getDocs(qRef);
      const fetched: Question[] = [];
      qSnap.forEach((doc) => {
        fetched.push({ id: doc.id, ...doc.data() } as Question);
      });

      if (fetched.length > 0) {
        setDbQuestions(fetched);
        setDbError(null);

        // AUTOMATIC SAVE: Persist to Local Storage
        localStorage.setItem("cse_questions_cache", JSON.stringify(fetched));
        localStorage.setItem("cse_questions_time", Date.now().toString());
      }
    } catch (err: any) {
      const errMessage = err?.message || "";
      if (
        errMessage.includes("Quota exceeded") ||
        err?.code === "resource-exhausted"
      ) {
        console.warn("Quota exceeded: Using local questions.");
        if (dbQuestions.length === 0)
          setDbError("Cloud limit reached. Using local data. Reset tomorrow.");
        return;
      }

      console.error(
        `Failed to sync questions (Attempt ${retryCount + 1}):`,
        err,
      );

      // If we already have data (from lazy init), we are fine.
      // Just log the error.

      // Detect Network/CORS/Blocked errors
      const isNetworkError =
        errMessage.includes("Failed to fetch") ||
        err?.code === "unavailable" ||
        errMessage.includes("undefined") ||
        errMessage.includes("Network") ||
        errMessage.includes("Quota exceeded");

      if (
        isNetworkError &&
        retryCount < 2 &&
        !errMessage.includes("Quota exceeded")
      ) {
        setTimeout(() => fetchQuestions(retryCount + 1, force), 2000);
      } else if (isNetworkError) {
        if (dbQuestions.length === 0)
          setDbError("Offline Mode: No questions available.");
      } else {
        setDbError(`Cloud Error: ${errMessage}`);
      }
    }
  };

  useEffect(() => {
    // Only fetch if we suspect we need updates (or on first load if empty)
    fetchQuestions();
  }, []); // Run once on mount

  const handleLogin = async () => {
    if (!auth || !googleProvider) return;
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      console.error("Login failed", error);
      if (
        error?.code === "auth/configuration-not-found" ||
        error?.code === "auth/operation-not-allowed"
      ) {
        alert(
          "Login Error: Google Sign-In is not enabled in Firebase Console.\n\nPlease enable it in Authentication > Sign-in method tab.\n\nUse 'Dev Login' to bypass this for now.",
        );
      } else if (error?.code === "auth/too-many-requests") {
        alert("Too many failed login attempts. Please try again later.");
      } else if (
        error?.code === "auth/cancelled-popup-request" ||
        error?.code === "auth/popup-closed-by-user"
      ) {
        console.warn("Login popup cancelled by user.");
      } else {
        alert(`Login Failed: ${error.message}`);
      }
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setAuthError(null);
    setAuthMessage(null);
    try {
      await signInWithEmailAndPassword(auth, authEmail, authPassword);
      setShowAuthModal(false);
      setAuthEmail("");
      setAuthPassword("");
    } catch (error: any) {
      console.error("Login error:", error.code, error.message);
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setAuthError("You are not registered yet or incorrect password.");
      } else if (error.code === "auth/too-many-requests") {
        setAuthError(
          "Too many failed login attempts. Access to this account has been temporarily disabled. You can reset your password or try again later.",
        );
      } else {
        setAuthError(error.message);
      }
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setAuthError(null);
    try {
      isSignUpFlow.current = true;
      await createUserWithEmailAndPassword(auth, authEmail, authPassword);

      // Allow Firebase internals to complete the initial sign-in handshake
      // to prevent net::ERR_ABORTED on identitytoolkit lookup
      await new Promise((resolve) => setTimeout(resolve, 1000));

      await signOut(auth);

      setAuthMode("LOGIN");
      setAuthMessage("Account created successfully! Please log in.");
      // setAuthEmail(""); // Keep email populated for convenience
      setAuthPassword("");
    } catch (error: any) {
      if (error.code === "auth/email-already-in-use") {
        setAuthError("This email is already in use.");
      } else if (error.code === "auth/weak-password") {
        setAuthError("Password should be at least 6 characters.");
      } else {
        setAuthError(error.message);
      }
    } finally {
      isSignUpFlow.current = false;
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setAuthError(null);
    setAuthMessage(null);
    try {
      await sendPasswordResetEmail(auth, authEmail);
      setAuthMessage("Confirmation link sent to your email.");
    } catch (error: any) {
      if (error.code === "auth/too-many-requests") {
        setAuthError(
          "Too many requests. Please wait a moment before trying again.",
        );
      } else {
        setAuthError(error.message);
      }
    }
  };

  // DEV: Mock Premium Upgrade (Clicking the button will upgrade user for session)
  const handleDevUpgrade = (plan: "WEEKLY" | "LIFETIME" = "LIFETIME") => {
    if (currentView === "QUIZ" && currentQuiz?.mode === "EXAM") {
      if (
        !window.confirm(
          "Warning: You are currently taking an exam. Exiting now will end your session. Are you sure you want to exit?",
        )
      ) {
        return;
      }
    }

    let expiry: number | null = null;
    if (plan === "WEEKLY") {
      // 7 Days Paid + 3 Days Free Trial = 10 Days
      expiry = Date.now() + 10 * 24 * 60 * 60 * 1000;
    }

    // Persist expiry to local storage
    if (expiry) {
      localStorage.setItem("cse_premium_expiry", expiry.toString());
    } else {
      localStorage.removeItem("cse_premium_expiry"); // Lifetime
      localStorage.setItem("cse_premium_lifetime", "true");
    }

    if (!user) {
      alert("Please login first to upgrade.");
    } else {
      // Update local state to simulate Premium
      setUser({ ...user, isPremium: true, premiumExpiry: expiry });
      alert(
        `Payment Successful! You are now Premium ${plan === "WEEKLY" ? "(10 Days Access)" : "(Lifetime)"}.`,
      );
    }
    setCurrentView("DASHBOARD");
  };

  const handleLogout = async () => {
    const logout = async () => {
      if (!auth) return;

      // Capture UID before signing out to clear specific data
      const uid = user?.uid;

      await signOut(auth);

      // 1. Reset State
      setUser(null);
      setResults([]);
      setCurrentView("DASHBOARD");
      setCurrentQuiz(null);
      setSchedule({});
      setExamSchedule(null);
      setAllAnsweredIds(new Set()); // Clear answered history state
      setBookmarks(new Set()); // Clear bookmarks state

      // 2. Clear Local Storage (User Data)
      // We leave 'cse_onboarding_completed' and 'cse_db_migration_complete' as they are system/device specific

      if (uid) {
        localStorage.removeItem(`cse_results_${uid}`);
        localStorage.removeItem(`cse_bookmarks_${uid}`);
      }

      const keysToRemove = [
        "cse_ongoing_quiz",
        "cse_premium_expiry",
        "cse_premium_lifetime",
        "cse_schedule",
        "cse_exam_date",
        "cse_all_answered_ids", // Will be restored from Cloud on next login
        "pending_payment_id",
        "pending_payment_plan",
        "cse_last_view",
        "cse_bookmarks", // Legacy key
      ];

      keysToRemove.forEach((key) => localStorage.removeItem(key));
    };

    if (currentView === "QUIZ" && currentQuiz) {
      setInfoModal({
        show: true,
        title: "Confirm Logout",
        message:
          currentQuiz.mode === "EXAM"
            ? "Warning: You are currently taking an exam. Logging out will end your session. Are you sure you want to exit?"
            : "Warning: You are currently in a practice session. Logging out will lose your progress. Are you sure?",
        actionLabel: "Yes, Logout",
        onAction: logout,
      });
    } else {
      setInfoModal({
        show: true,
        title: "Confirm Logout",
        message: "Are you sure you want to log out?",
        actionLabel: "Yes, Logout",
        onAction: logout,
      });
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("cse_schedule");
    if (saved) {
      try {
        setSchedule(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse schedule", e);
      }
    }
  }, []);

  const toggleSchedule = (dateStr: string) => {
    const current = schedule[dateStr];
    let next: "EXAM" | "REVIEW" | undefined;

    // Cycle: None -> REVIEW -> EXAM -> None
    if (!current) next = "REVIEW";
    else if (current === "REVIEW") next = "EXAM";
    else next = undefined;

    const newSchedule = { ...schedule };
    if (next) newSchedule[newSchedule[dateStr] ? dateStr : dateStr] = next; // Logic simplification below

    // Cleaner implementation
    const updatedSchedule = { ...schedule };
    if (next) {
      updatedSchedule[dateStr] = next;
    } else {
      delete updatedSchedule[dateStr];
    }

    setSchedule(updatedSchedule);
    localStorage.setItem("cse_schedule", JSON.stringify(updatedSchedule));
  };

  const [infoModal, setInfoModal] = useState<{
    show: boolean;
    title: string;
    message: string;
    actionLabel?: string;
    onAction?: () => void;
    type?: "ALERT" | "CONFIRM";
  } | null>(null);

  const [legalModal, setLegalModal] = useState<"TERMS" | "PRIVACY" | null>(
    null,
  );

  useEffect(() => {
    let timer: any;
    if (currentView !== "QUIZ") return;

    // Disable timer for Practice Mode
    if (currentQuiz?.mode === "PRACTICE") return;

    timer = setInterval(() => {
      setCurrentQuiz((prev) => {
        if (!prev) return null;

        if (prev.timeLeft <= 0) {
          clearInterval(timer);
          return { ...prev, timeLeft: 0 };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentView]);

  // Handle Time Up
  useEffect(() => {
    if (currentView === "QUIZ" && currentQuiz && currentQuiz.timeLeft === 0) {
      alert("Time's up! Submitting your exam.");
      submitExam();
    }
  }, [currentQuiz?.timeLeft]);

  // LOAD DATA
  useEffect(() => {
    let isMounted = true;
    if (authLoading) return; // Wait for auth to settle

    const fetchResults = async (retryCount = 0) => {
      if (!user) {
        setResults([]);
        return;
      }

      const storageKey = `cse_results_${user.uid}`;
      const storage = localStorage;

      // Always load local first for speed (only on first attempt)
      if (retryCount === 0 && isMounted) {
        const localData = storage.getItem(storageKey);
        if (localData) {
          setResults(JSON.parse(localData));
        } else {
          setResults([]); // Clear results if no local data for this user
        }
      }

      // Pre-check online status
      if (!navigator.onLine) {
        if (isMounted) {
          setDbError("Offline Mode: No internet connection.");
          setIsSyncing(false);
        }
        return;
      }

      if (!db) {
        if (isMounted) setIsSyncing(false);
        return;
      }

      // Only sync from cloud if user is logged in
      if (!user) {
        if (isMounted) setIsSyncing(false);
        return;
      }

      if (isMounted) setIsSyncing(true);

      try {
        // Fetch user-specific results
        // Note: Using client-side sorting to avoid requiring composite index
        const q = query(
          collection(db, "results"),
          where("userId", "==", user.uid),
        );
        const querySnapshot = await getDocs(q);

        if (!isMounted) return;

        let fetchedResults: ExamResult[] = [];
        querySnapshot.forEach((doc) => {
          fetchedResults.push({ id: doc.id, ...doc.data() } as ExamResult);
        });

        // Sort by date desc
        fetchedResults.sort((a, b) => b.date - a.date);

        // REBUILD 'allAnsweredIds' from ALL Cloud History (before slicing) to prevent repetition
        const cloudAnsweredIds = new Set<string>();
        fetchedResults.forEach((r) => {
          if (r.answeredQuestionIds) {
            r.answeredQuestionIds.forEach((id) => cloudAnsweredIds.add(id));
          }
        });

        // Slice to limit results in UI state
        const slicedResults = fetchedResults.slice(0, 100);

        // Merge strategy: If cloud has data, use it.
        if (slicedResults.length > 0) {
          setResults(slicedResults);
          localStorage.setItem(storageKey, JSON.stringify(slicedResults));

          // Merge with existing local answered IDs
          const storedAnswered = localStorage.getItem("cse_all_answered_ids");
          if (storedAnswered) {
            const localIds = JSON.parse(storedAnswered);
            localIds.forEach((id: string) => cloudAnsweredIds.add(id));
          }

          setAllAnsweredIds(cloudAnsweredIds);
          localStorage.setItem(
            "cse_all_answered_ids",
            JSON.stringify(Array.from(cloudAnsweredIds)),
          );
        }
        setIsSyncing(false);
      } catch (error: any) {
        if (!isMounted) return;

        const errString = error?.toString() || "";
        const errMessage = error?.message || "";
        const errCode = error?.code || "";

        // Check for Quota Exceeded explicitly
        if (
          errMessage.includes("Quota exceeded") ||
          errCode === "resource-exhausted"
        ) {
          console.warn("Quota exceeded: Cloud sync paused.");
          setDbError("Cloud limit reached. Using local data. Reset tomorrow.");
          setIsSyncing(false);
          return;
        }

        // Suppress generic network/aborted errors
        const isNetworkError =
          errString.includes("offline") ||
          errMessage.includes("offline") ||
          error?.code === "unavailable" ||
          errMessage.includes("network-request-failed") ||
          errString.includes("ERR_NETWORK_IO_SUSPENDED") ||
          errString.includes("ERR_NETWORK_CHANGED") ||
          errMessage.includes("IO_SUSPENDED") ||
          errString.includes("aborted") ||
          errMessage.includes("aborted") ||
          errString.includes("Request failed") ||
          errMessage.includes("Request failed") ||
          errMessage.includes("undefined"); // Catch "Request failed with error: undefined"

        // RETRY LOGIC for flaky connections
        if (isNetworkError && retryCount < 2) {
          setTimeout(() => {
            if (isMounted) fetchResults(retryCount + 1);
          }, 2000); // Wait 2s before retry
          return;
        }

        if (isNetworkError) {
          // console.warn("Cloud sync skipped (Offline/Network Issue).");
        } else {
          // console.error("Cloud Fetch Error: ", error);
        }
        setDbError("Offline Mode: Cloud sync paused.");
        // Force fallback to local only if cloud fails
        setIsSyncing(false);
      }
    };

    // Debounce fetch to avoid React Strict Mode double-invoke causing ERR_ABORTED
    const timeoutId = setTimeout(() => {
      fetchResults();

      // Trigger Daily Update Check if user is Admin
      /*
        if (user?.isAdmin && db) {
            checkAndRunDailyUpdate(user, db).then(res => {
                if (res.success && res.message) {
                    // Simple alert or toast could go here. 
                    // For now, let's just log it or maybe set a state to show a "New Questions Available!" badge
                    alert(res.message); // Inform the admin
                }
            });
        }
        */
    }, 500);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [user, authLoading]);

  const saveToDatabase = async (newResult: ExamResult) => {
    if (!user) return;

    setIsSyncing(true);

    // Add userId if logged in
    const resultToSave = {
      ...newResult,
      userId: user.uid,
    };

    const storageKey = `cse_results_${user.uid}`;
    const storage = localStorage;

    // Optimistic UI update
    const updatedResults = [resultToSave, ...results].slice(0, 100);
    setResults(updatedResults);

    try {
      storage.setItem(storageKey, JSON.stringify(updatedResults));
    } catch (e) {
      console.error("Local Storage Full/Error:", e);
      setInfoModal({
        show: true,
        title: "Storage Warning",
        message:
          "Your device storage is full. This exam result may not be saved permanently.",
        actionLabel: "OK",
        onAction: () => setInfoModal(null),
      });
    }

    if (!db || dbError || !user) {
      // If db is missing, error, OR USER NOT LOGGED IN, skip cloud save
      setIsSyncing(false);
      return;
    }

    try {
      await addDoc(collection(db, "results"), {
        ...resultToSave,
        timestamp: new Date(),
      });
    } catch (e: any) {
      if (
        e?.message?.includes("Quota exceeded") ||
        e?.code === "resource-exhausted"
      ) {
        console.warn("Quota exceeded: Result saved locally.");
        setDbError(
          "Cloud Limit Reached: Result saved locally (Resets tomorrow)",
        );
      } else {
        console.error("Save Error:", e);
        setDbError("Save failed. Data saved locally.");
      }
    } finally {
      setIsSyncing(false);
    }
  };

  const handleLevelClick = (level: ExamLevel) => {
    if (!user) {
      setAuthMode("LOGIN");
      setAuthMessage("Please log in to start an exam.");
      setShowAuthModal(true);
      return;
    }

    const startLevel = () => {
      // GATE CONTENT
      if (level === "Professional" && !user?.isPremium && !user?.isAdmin) {
        setCurrentView("PRICING");
        return;
      }

      const availableCats: Category[] =
        level === "Professional"
          ? ["Numerical", "Verbal", "Analytical", "General Info"]
          : ["Numerical", "Verbal", "General Info", "Clerical Ability"];

      setPreExamConfig({
        level,
        selectedCategories: availableCats,
        itemCount: level === "Sub-Professional" ? 165 : 170,
        language: "English",
        mode: "EXAM",
      });
      setCurrentView("LEVEL_SELECT");
    };

    if (currentView === "QUIZ" && currentQuiz) {
      setInfoModal({
        show: true,
        title: "Confirm New Exam",
        message:
          currentQuiz.mode === "EXAM"
            ? "Warning: You are currently taking an exam. Starting a new one will end your current session. Are you sure?"
            : "Warning: You are currently in a practice session. Starting a new one will lose your progress. Are you sure?",
        actionLabel: "Yes, Start New",
        onAction: startLevel,
      });
    } else {
      startLevel();
    }
  };

  const toggleCategory = (cat: Category) => {
    if (!preExamConfig) return;
    const next = preExamConfig.selectedCategories.includes(cat)
      ? preExamConfig.selectedCategories.filter((c) => c !== cat)
      : [...preExamConfig.selectedCategories, cat];
    if (next.length > 0)
      setPreExamConfig({ ...preExamConfig, selectedCategories: next });
  };

  const shuffleOptions = (question: Question): Question => {
    // Shuffle the options using Fisher-Yates
    const shuffledOptions = shuffleArray(question.options);

    // Find the new index of the original correct answer
    // Original correct answer string
    const correctAnswerString = question.options[question.correctAnswer];

    // New index
    const newCorrectAnswer = shuffledOptions.indexOf(correctAnswerString);

    return {
      ...question,
      options: shuffledOptions,
      correctAnswer: newCorrectAnswer,
    };
  };

  const startExam = () => {
    if (!preExamConfig) return;

    // Strict User Check (Double Safety)
    if (!user) {
      setAuthMode("LOGIN");
      setAuthMessage("Please log in to start an exam.");
      setShowAuthModal(true);
      return;
    }

    const allQuestions = [
      ...CSE_QUESTIONS,
      ...ALL_FETCHED_QUESTIONS,
      ...dbQuestions,
    ];
    const uniqueById = Array.from(
      new Map(allQuestions.map((item) => [item.id, item])).values(),
    );
    const seenText = new Set<string>();
    const uniqueQuestions = uniqueById.filter((q) => {
      const key = q.question.trim().toLowerCase().replace(/\s+/g, " ");
      if (seenText.has(key)) return false;
      seenText.add(key);
      return true;
    });

    // CHECK DAILY LIMIT FOR FREE USERS (ONLINE ONLY)
    if (isOnline && !user?.isPremium && preExamConfig.mode === "EXAM") {
      const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
      const usageKey = `cse_exam_usage_${today}`;
      const usage = parseInt(localStorage.getItem(usageKey) || "0");
      const DAILY_LIMIT = 1;

      if (usage >= DAILY_LIMIT) {
        setInfoModal({
          show: true,
          title: "Daily Limit Reached",
          message:
            "You have used your free exam attempt for today. Upgrade to Premium for Unlimited Exams!",
          actionLabel: "Go Premium",
          onAction: () => {
            setCurrentView("PRICING");
            setInfoModal(null);
          },
        });
        return;
      }

      // Increment usage
      localStorage.setItem(usageKey, (usage + 1).toString());
    }

    const pool = uniqueQuestions.filter(
      (q) =>
        (q.level === preExamConfig.level || q.level === "Both") &&
        preExamConfig.selectedCategories.includes(q.category) &&
        (preExamConfig.language === "Both" ||
          (q.language || "English") === preExamConfig.language),
    );

    if (pool.length === 0) {
      alert("No questions available for the selected criteria.");
      return;
    }

    // Collect IDs of answered questions from history
    const answeredIds = new Set<string>(allAnsweredIds);

    // DAILY SEEN: Track questions served today to ensure per-day uniqueness
    const today = new Date().toISOString().split("T")[0];
    const dailyKey = `cse_daily_seen_${today}`;
    let dailySeenIds: string[] = [];
    try {
      const storedDaily = localStorage.getItem(dailyKey);
      if (storedDaily) {
        const parsed = JSON.parse(storedDaily);
        if (Array.isArray(parsed)) dailySeenIds = parsed;
      }
    } catch {}
    const dailySeen = new Set<string>(dailySeenIds);

    // SAFETY: Force-merge from localStorage to ensure we have the latest persisted data
    // This fixes issues where state might be stale or desynced in offline/guest modes, causing repetition
    try {
      const stored = localStorage.getItem("cse_all_answered_ids");
      if (stored) {
        const storedIds = JSON.parse(stored);
        if (Array.isArray(storedIds)) {
          storedIds.forEach((id: string) => answeredIds.add(id));
        }
      }
    } catch (e) {
      console.error("Failed to read local history", e);
    }

    // Also include current results history just in case allAnsweredIds missed something (migration)
    results.forEach((r) => {
      if (r.answeredQuestionIds) {
        r.answeredQuestionIds.forEach((id) => answeredIds.add(id));
      }
    });

    // Filter out answered questions and those already served today
    const freshQuestions = pool.filter(
      (q) => !answeredIds.has(q.id) && !dailySeen.has(q.id),
    );

    let finalQuestions: Question[] = [];

    // Logic: Prioritize fresh questions. If not enough, recycle old ones.
    if (freshQuestions.length >= preExamConfig.itemCount) {
      finalQuestions = shuffleArray(freshQuestions).slice(
        0,
        preExamConfig.itemCount,
      );
    } else {
      // Not enough fresh questions
      if (freshQuestions.length === 0) {
        // Fallback to Review Mode (Unseen Today) - Auto-Reuse for "Another Day" logic
        const reviewQuestions = pool.filter((q) => !dailySeen.has(q.id));

        if (reviewQuestions.length === 0) {
          alert(
            "Naubos mo na ang lahat ng tanong para sa araw na ito (Both Fresh and Review)! \n\nBumalik bukas para sa bagong rotation.",
          );
          return;
        }

        // Auto-switch to Review Mode
        finalQuestions = shuffleArray(reviewQuestions).slice(
          0,
          preExamConfig.itemCount,
        );
      } else {
        const proceed = window.confirm(
          `Mayroon na lang ${freshQuestions.length} na bagong tanong (kulang sa ${preExamConfig.itemCount} na gusto mo).\n\nGusto mo bang ituloy na ${freshQuestions.length} lang ang sasagutan?`,
        );

        if (proceed) {
          finalQuestions = shuffleArray(freshQuestions);
        } else {
          return;
        }
      }
    }

    // Shuffle options for each question
    const questionsWithShuffledOptions = finalQuestions.map((q) =>
      shuffleOptions(q),
    );

    // MARK AS SEEN IMMEDIATELY to prevent repetition on refresh/abandon
    // This fixes the "questions still repeating" issue if user quits early
    const updatedAnsweredIds = new Set(answeredIds);
    finalQuestions.forEach((q) => updatedAnsweredIds.add(q.id));
    setAllAnsweredIds(updatedAnsweredIds);

    try {
      localStorage.setItem(
        "cse_all_answered_ids",
        JSON.stringify(Array.from(updatedAnsweredIds)),
      );
      // Also persist today's seen set for per-day uniqueness
      const updatedDaily = Array.from(
        new Set([...dailySeenIds, ...finalQuestions.map((q) => q.id)]),
      );
      localStorage.setItem(dailyKey, JSON.stringify(updatedDaily));
    } catch (e) {
      console.error("Failed to save answered IDs:", e);
      // Alert user if storage is full/error, explaining why questions might repeat
      alert(
        "Warning: Failed to save progress (Storage Error). Questions may repeat. Please free up space or disable Private Browsing.",
      );
    }

    setCurrentQuiz({
      questions: questionsWithShuffledOptions,
      currentIndex: 0,
      userAnswers: Array(questionsWithShuffledOptions.length).fill(-1),
      timeLeft: questionsWithShuffledOptions.length * 60, // 1 min per question
      hasAnsweredCurrent: false,
      level: preExamConfig.level,
      mode: preExamConfig.mode,
    });
    setCurrentView("QUIZ");
  };

  const handleAnswer = (idx: number) => {
    if (!currentQuiz) return;

    // In PRACTICE mode, lock after answering to show explanation
    if (currentQuiz.mode === "PRACTICE" && currentQuiz.hasAnsweredCurrent)
      return;

    // In EXAM mode, allow changing answer (and lock 'hasAnsweredCurrent' to true)
    const newAnswers = [...currentQuiz.userAnswers];
    newAnswers[currentQuiz.currentIndex] = idx;
    setCurrentQuiz({
      ...currentQuiz,
      userAnswers: newAnswers,
      hasAnsweredCurrent: true,
    });
  };

  const handleBack = () => {
    if (!currentQuiz) return;
    if (currentQuiz.currentIndex > 0) {
      setCurrentQuiz({
        ...currentQuiz,
        currentIndex: currentQuiz.currentIndex - 1,
        hasAnsweredCurrent:
          currentQuiz.userAnswers[currentQuiz.currentIndex - 1] !== -1,
      });
    } else {
      setInfoModal({
        show: true,
        title: "Confirm Exit",
        message:
          currentQuiz.mode === "EXAM"
            ? "Warning: You are currently taking an exam. Exiting now will end your session. Are you sure you want to exit?"
            : "Warning: You are currently in a practice session. Exiting will lose your current progress. Are you sure?",
        actionLabel: "Yes, Exit",
        onAction: () => {
          setCurrentView("DASHBOARD");
          setCurrentQuiz(null);

          // Cleanup Cloud Session
          if (user && db) {
            deleteDoc(doc(db, "ongoing_exams", user.uid)).catch(() => {});
          }
        },
      });
    }
  };

  const handleNext = () => {
    if (!currentQuiz) return;
    if (currentQuiz.currentIndex < currentQuiz.questions.length - 1) {
      setCurrentQuiz({
        ...currentQuiz,
        currentIndex: currentQuiz.currentIndex + 1,
        hasAnsweredCurrent:
          currentQuiz.userAnswers[currentQuiz.currentIndex + 1] !== -1,
      });
    } else {
      handleFinish();
    }
  };

  const submitExam = () => {
    if (!currentQuiz) return;
    const score = currentQuiz.questions.reduce(
      (acc, q, idx) =>
        acc + (currentQuiz.userAnswers[idx] === q.correctAnswer ? 1 : 0),
      0,
    );

    // Calculate category scores
    const catScores: any = {};
    currentQuiz.questions.forEach((q, idx) => {
      if (!catScores[q.category])
        catScores[q.category] = { correct: 0, total: 0 };
      catScores[q.category].total++;
      if (currentQuiz.userAnswers[idx] === q.correctAnswer) {
        catScores[q.category].correct++;
      }
    });

    const history = currentQuiz.questions.map((q, idx) => ({
      questionId: q.id,
      userAnswer: currentQuiz.userAnswers[idx],
      correctAnswer: q.correctAnswer,
      shuffledOptions: q.options,
    }));

    const newResult: ExamResult = {
      id: Date.now().toString(),
      date: Date.now(),
      level: currentQuiz.level,
      score,
      totalQuestions: currentQuiz.questions.length,
      categoryScores: catScores,
      answeredQuestionIds: currentQuiz.questions.map((q) => q.id),
      history,
    };

    // Save for Review Mode
    setLastQuizReview({
      questions: currentQuiz.questions,
      userAnswers: currentQuiz.userAnswers,
    });

    // Update Global Answered IDs (Persistent)
    const updatedAnsweredIds = new Set(allAnsweredIds);
    currentQuiz.questions.forEach((q) => updatedAnsweredIds.add(q.id));
    setAllAnsweredIds(updatedAnsweredIds);
    localStorage.setItem(
      "cse_all_answered_ids",
      JSON.stringify(Array.from(updatedAnsweredIds)),
    );

    saveToDatabase(newResult);
    setCurrentView("RESULTS");
    setCurrentQuiz(null); // Clear current quiz

    // Cleanup Cloud Session
    if (user && db) {
      deleteDoc(doc(db, "ongoing_exams", user.uid)).catch(() => {});
    }
  };

  const handleFinish = () => {
    setInfoModal({
      show: true,
      title: "Confirm Finish",
      message:
        "Are you sure you want to finish the exam? You cannot change your answers after submitting.",
      actionLabel: "Yes, Finish",
      onAction: submitExam,
    });
  };

  const getLatestScore = () => {
    if (results.length === 0) return "0%";
    const latest = results[0];
    return `${Math.round((latest.score / latest.totalQuestions) * 100)}%`;
  };

  const getExamsTaken = () => results.length;

  // Storage Auto-Pruning: prevent localStorage from filling up
  useEffect(() => {
    try {
      // 1) Remove old daily-seen keys older than 14 days
      const prefix = "cse_daily_seen_";
      const today = new Date();
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i) || "";
        if (key.startsWith(prefix)) {
          const dateStr = key.substring(prefix.length);
          const date = new Date(dateStr + "T00:00:00");
          const diffDays = Math.floor(
            (today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24),
          );
          if (diffDays > 14) {
            localStorage.removeItem(key);
          }
        }
      }
      // 2) Cap global answered IDs to 6000 entries
      const idsRaw = localStorage.getItem("cse_all_answered_ids");
      if (idsRaw) {
        const arr = JSON.parse(idsRaw);
        if (Array.isArray(arr) && arr.length > 6000) {
          const trimmed = arr.slice(arr.length - 6000);
          localStorage.setItem("cse_all_answered_ids", JSON.stringify(trimmed));
        }
      }
    } catch {
      // ignore pruning errors
    }
  }, []);

  const handleReview = (result: ExamResult) => {
    if (!result.history) {
      alert("Detailed history is not available for this exam.");
      return;
    }

    const allSourceQuestions = [
      ...CSE_QUESTIONS,
      ...ALL_FETCHED_QUESTIONS,
      ...dbQuestions,
    ];
    const questionMap = new Map(allSourceQuestions.map((q) => [q.id, q]));

    const reconstructedQuestions: Question[] = result.history.map((h) => {
      const original = questionMap.get(h.questionId);
      if (!original) {
        return {
          id: h.questionId,
          category: "General Info",
          level: "Both",
          question: "[Question content no longer available]",
          options: h.shuffledOptions,
          correctAnswer: h.correctAnswer,
          explanation: "Original question data missing.",
        } as Question;
      }

      return {
        ...original,
        options: h.shuffledOptions,
        correctAnswer: h.correctAnswer,
      };
    });

    const userAnswers = result.history.map((h) => h.userAnswer);

    setLastQuizReview({
      questions: reconstructedQuestions,
      userAnswers: userAnswers,
    });
    setCurrentQuestionIndex(0);
    setCurrentView("REVIEW");
  };

  const handleResetHistory = async () => {
    if (
      !window.confirm(
        "Are you sure you want to clear your entire exam history? This cannot be undone.",
      )
    ) {
      return;
    }

    // 1. Clear local state
    setResults([]);

    // 2. Clear local storage
    const key = user ? `cse_results_${user.uid}` : "cse_guest_results";
    localStorage.removeItem(key);

    // 3. Clear Firestore if user is logged in
    if (user && db) {
      try {
        const q = query(
          collection(db, "results"),
          where("userId", "==", user.uid),
        );
        const snapshot = await getDocs(q);
        await Promise.all(snapshot.docs.map((d) => deleteDoc(d.ref)));
      } catch (error) {
        console.error("Failed to clear cloud history", error);
        alert("Failed to clear cloud history. Please check your connection.");
      }
    }
  };

  const dashboardStats = useMemo(() => {
    if (results.length === 0)
      return { average: 0, weakest: null, strongest: null };

    let totalScore = 0;
    let totalMax = 0;
    const catTotals: Record<string, { correct: number; total: number }> = {};

    results.forEach((r) => {
      totalScore += r.score;
      totalMax += r.totalQuestions;

      Object.entries(r.categoryScores).forEach(
        ([cat, stats]: [string, any]) => {
          if (!catTotals[cat]) catTotals[cat] = { correct: 0, total: 0 };
          catTotals[cat].correct += stats.correct;
          catTotals[cat].total += stats.total;
        },
      );
    });

    const average =
      totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

    let weakest = { name: "", percent: 101 }; // Start > 100
    let strongest = { name: "", percent: -1 }; // Start < 0

    Object.entries(catTotals).forEach(([cat, stats]) => {
      if (stats.total === 0) return;
      const percent = (stats.correct / stats.total) * 100;

      if (percent < weakest.percent) {
        weakest = { name: cat, percent };
      }
      if (percent > strongest.percent) {
        strongest = { name: cat, percent };
      }
    });

    return {
      average,
      weakest: weakest.name ? weakest : null,
      strongest: strongest.name ? strongest : null,
    };
  }, [results]);

  useEffect(() => {
    const todayStr = getLocalDateStr(new Date());
    const status = schedule[todayStr];

    if (status === "EXAM") {
      setDailyReminder({
        type: "EXAM",
        message:
          "🎯 Today is your EXAM DAY! Good luck, Future Officer! You've got this.",
      });
    } else if (status === "REVIEW") {
      setDailyReminder({
        type: "STUDY",
        message:
          "📚 Reminder: You scheduled a STUDY SESSION for today. Let's answer a few questions!",
      });
    } else {
      // Fallback: Low Score Reminder
      if (results.length > 0) {
        const latest = results[0];
        const latestPercent = Math.round(
          (latest.score / latest.totalQuestions) * 100,
        );

        if (latestPercent < 80) {
          setDailyReminder({
            type: "STUDY",
            message: `📉 You scored ${latestPercent}% on your last exam (Passing is 80%). Don't give up! Review your mistakes and try again.`,
          });
        } else if (dashboardStats.average < 75) {
          setDailyReminder({
            type: "STUDY",
            message: `📉 Your average score is ${dashboardStats.average}%. We recommend reading the Reviewer notes to improve your foundation.`,
          });
        } else {
          setDailyReminder(null);
        }
      } else {
        setDailyReminder(null);
      }
    }
  }, [schedule, dashboardStats, results.length]);

  const upcomingExamDays = useMemo(() => {
    const todayStr = getLocalDateStr(new Date());
    const examDates = Object.entries(schedule)
      .filter(([date, type]) => type === "EXAM" && date >= todayStr)
      .sort((a, b) => a[0].localeCompare(b[0]));

    if (examDates.length === 0) return null;

    const nextExamDateStr = examDates[0][0];
    const nextExam = new Date(nextExamDateStr);
    const today = new Date();
    // Reset hours to compare dates only
    nextExam.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffTime = Math.abs(nextExam.getTime() - today.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return { days: diffDays, dateStr: nextExamDateStr };
  }, [schedule]);
  const [isTipLoading, setIsTipLoading] = useState(false);
  const [dailyTip, setDailyTip] = useState<ReferenceItem>(() => {
    const today = new Date().toISOString().split("T")[0];
    const key = `cse_daily_tip_${today}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    const randomIndex = Math.floor(Math.random() * STUDY_MATERIALS.length);
    return STUDY_MATERIALS[randomIndex];
  });

  const fetchDailyTip = async (force = false) => {
    const today = new Date().toISOString().split("T")[0];
    const key = `cse_daily_tip_${today}`;

    if (!force && localStorage.getItem(key)) return;

    setIsTipLoading(true);
    try {
      const newTip = await generateDailyTip();
      if (newTip) {
        setDailyTip(newTip);
        localStorage.setItem(key, JSON.stringify(newTip));
      }
    } catch (error) {
      console.error("Error fetching daily tip:", error);
    } finally {
      setIsTipLoading(false);
    }
  };

  useEffect(() => {
    fetchDailyTip();
  }, []);

  if (currentView === "ONBOARDING") {
    const slides = [
      {
        title: "CSE Reviewer",
        subtitle: "Pass your civil service exam",
        description: "Your complete study companion",
        image: "🛡️",
      },
      {
        title: "Smart Learning Features",
        subtitle: "Study Smarter",
        description: "With adaptive quizzes and detailed explanations",
        image: "🧠",
      },
      {
        title: "STAY UPDATED",
        subtitle: "Get Notified",
        description: "About new questions and study reminders",
        image: "🔔",
        action: "NOTIFY",
      },
      {
        title: "READY TO START?",
        subtitle: "Success Awaits",
        description: "Your journey to success begins now",
        image: "🚀",
        action: "START",
      },
    ];

    const currentSlide = slides[onboardingStep];

    const nextStep = () => {
      if (onboardingStep < slides.length - 1) {
        setOnboardingStep(onboardingStep + 1);
      } else {
        completeOnboarding();
      }
    };

    const completeOnboarding = () => {
      localStorage.setItem("cse_onboarding_completed", "true");
      setOnboardingStep(0);
      setCurrentView("DASHBOARD");
    };

    return (
      <div className="onboarding-container">
        <div className="onboarding-card animate-fade-in" key={onboardingStep}>
          <div className="onboarding-icon">{currentSlide.image}</div>
          <h1 className="onboarding-title">{currentSlide.title}</h1>
          <h2 className="onboarding-subtitle">{currentSlide.subtitle}</h2>
          <p className="onboarding-desc">{currentSlide.description}</p>

          {currentSlide.action === "NOTIFY" ? (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <div
                style={{
                  background: "#f8fafc",
                  padding: "1.25rem",
                  borderRadius: "1rem",
                  border: "1px solid #e2e8f0",
                  marginBottom: "1rem",
                }}
              >
                <p
                  style={{
                    marginBottom: "1rem",
                    fontWeight: 600,
                    color: "#334155",
                  }}
                >
                  Allow notifications for study reminders?
                </p>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <button
                    className="btn btn-outline"
                    style={{ flex: 1, padding: "0.75rem" }}
                    onClick={() => nextStep()}
                  >
                    Skip
                  </button>
                  <button
                    className="btn btn-primary"
                    style={{ flex: 1, padding: "0.75rem" }}
                    onClick={async () => {
                      try {
                        if ("Notification" in window) {
                          const permission =
                            await Notification.requestPermission();
                          if (permission === "granted") {
                            new Notification("Notifications Enabled! 🔔", {
                              body: "You will now receive study reminders to keep you on track.",
                            });
                          }
                        }
                      } catch (e) {
                        console.error("Notification permission error:", e);
                      } finally {
                        nextStep();
                      }
                    }}
                  >
                    Allow
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              className="btn btn-primary"
              style={{
                width: "100%",
                padding: "1rem",
                fontSize: "1.1rem",
                borderRadius: "12px",
                fontWeight: 600,
                boxShadow: "0 4px 6px -1px rgba(37, 99, 235, 0.2)",
              }}
              onClick={
                currentSlide.action === "START" ? completeOnboarding : nextStep
              }
            >
              {currentSlide.action === "START" ? "GET STARTED" : "Next"}
            </button>
          )}

          <div className="onboarding-dots">
            {slides.map((_, idx) => (
              <div
                key={idx}
                className={`onboarding-dot ${idx === onboardingStep ? "active" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {!isSidebarOpen && (
        <button
          className="mobile-menu-btn"
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu size={24} />
        </button>
      )}

      {isSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header flex items-center justify-between p-4 border-b border-slate-100">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => {
              handleNavigation("DASHBOARD");
              setIsSidebarOpen(false);
            }}
          >
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <ShieldCheck size={24} />
            </div>
            <div>
              <span className="block text-lg font-bold text-slate-800 leading-none">
                CSE PROFESSIONAL
              </span>
              <span className="text-[10px] font-semibold text-blue-600 tracking-wider uppercase">
                Reviewer
              </span>
            </div>
          </div>
          <button
            className="md:hidden p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>
        <nav className="nav-menu">
          <div
            className={`nav-item ${currentView === "DASHBOARD" ? "active" : ""}`}
            onClick={() => {
              handleNavigation("DASHBOARD");
              setIsSidebarOpen(false);
            }}
          >
            <span>
              <LayoutDashboard size={20} />
            </span>{" "}
            Dashboard
          </div>
          <div
            className={`nav-item ${currentView === "LEVEL_SELECT" || currentView === "QUIZ" || currentView === "EXAM_MODE_SELECT" ? "active" : ""}`}
            onClick={() => {
              handleNavigation("EXAM_MODE_SELECT");
              setIsSidebarOpen(false);
            }}
          >
            <span>
              <FileText size={20} />
            </span>{" "}
            Take Exam
          </div>
          <div
            className={`nav-item ${currentView === "GUIDE" ? "active" : ""}`}
            onClick={() => {
              handleNavigation("GUIDE");
              setIsSidebarOpen(false);
            }}
          >
            <span>
              <Info size={20} />
            </span>{" "}
            Exam Guide
          </div>
          <div
            className={`nav-item ${currentView === "DICTIONARY" ? "active" : ""}`}
            onClick={() => {
              handleNavigation("DICTIONARY");
              setIsSidebarOpen(false);
            }}
          >
            <span>
              <Book size={20} />
            </span>{" "}
            Dictionary
          </div>

          <div
            className={`nav-item ${currentView === "HISTORY" ? "active" : ""}`}
            onClick={() => {
              handleNavigation("HISTORY");
              setIsSidebarOpen(false);
            }}
          >
            <span>
              <History size={20} />
            </span>{" "}
            History
          </div>
          <div
            className={`nav-item ${currentView === "STUDY" ? "active" : ""}`}
            onClick={() => {
              handleNavigation("STUDY");
              setIsSidebarOpen(false);
            }}
          >
            <span>
              <BookOpen size={20} />
            </span>{" "}
            Reviewer
          </div>
          <div
            className={`nav-item ${currentView === "ENGLISH_LESSON" ? "active" : ""}`}
            onClick={() => {
              handleNavigation("ENGLISH_LESSON");
              setIsSidebarOpen(false);
            }}
          >
            <span>
              <Languages size={20} />
            </span>{" "}
            English Lessons
          </div>
          <div
            className={`nav-item ${currentView === "CALENDAR" ? "active" : ""}`}
            onClick={() => {
              handleNavigation("CALENDAR");
              setIsSidebarOpen(false);
            }}
          >
            <span>
              <Calendar size={20} />
            </span>{" "}
            Calendar
          </div>
          <div
            className={`nav-item ${currentView === "BOOKMARKS" ? "active" : ""}`}
            onClick={() => {
              handleNavigation("BOOKMARKS");
              setIsSidebarOpen(false);
            }}
          >
            <span>
              <Bookmark size={20} />
            </span>{" "}
            Bookmarks
          </div>
          <div
            className={`nav-item ${currentView === "SETTINGS" ? "active" : ""}`}
            onClick={() => {
              handleNavigation("SETTINGS");
              setIsSidebarOpen(false);
            }}
          >
            <span>
              <Settings size={20} />
            </span>{" "}
            Settings
          </div>

          {deferredPrompt && (
            <div
              className="nav-item"
              onClick={handleInstallClick}
              style={{
                background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
                color: "#2563eb",
                border: "1px solid #bfdbfe",
              }}
            >
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </span>{" "}
              Install App
            </div>
          )}

          {user?.isAdmin && (
            <div
              className={`nav-item ${currentView === "ADMIN" ? "active" : ""}`}
              onClick={() => {
                handleNavigation("ADMIN");
                setIsSidebarOpen(false);
              }}
              style={{
                marginTop: "1rem",
                borderTop: "1px solid var(--border)",
                paddingTop: "1rem",
              }}
            >
              <span>
                <ShieldCheck size={20} />
              </span>{" "}
              Admin Panel
            </div>
          )}

          <div
            className="sidebar-user"
            style={{ marginTop: "auto", padding: "1rem 0" }}
          >
            {user ? (
              <div className="flex flex-col gap-3 px-4">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 shadow-sm">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                      alt="User"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                      <User size={20} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-slate-800 truncate">
                      {user.displayName || user.email?.split("@")[0] || "User"}
                    </div>
                    {user.isPremium ? (
                      <div className="text-xs text-amber-600 font-medium flex items-center gap-1">
                        <Crown size={12} fill="currentColor" /> Premium
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500 truncate">
                        {user.email}
                      </div>
                    )}
                  </div>
                </div>

                {!user.isPremium && (
                  <button
                    onClick={() => handleNavigation("PRICING")}
                    className="w-full py-2.5 px-3 bg-linear-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white rounded-lg font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <Crown size={16} />
                    Upgrade Plan
                  </button>
                )}

                <button
                  onClick={handleLogout}
                  className="w-full py-2 px-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                  title="Log out of your account"
                >
                  <LogOut size={16} />
                  Log Out
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 px-4">
                <button
                  onClick={handleLogin}
                  className="w-full py-2.5 px-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <span className="text-lg font-bold">G</span> Sign in with
                  Google
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setAuthMode("LOGIN");
                      setShowAuthModal(true);
                    }}
                    className="py-2 px-3 border border-slate-200 hover:border-blue-500 hover:text-blue-600 text-slate-600 rounded-lg text-sm font-medium transition-colors bg-white"
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => {
                      setAuthMode("SIGNUP");
                      setShowAuthModal(true);
                    }}
                    className="py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm"
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>

        <div style={{ marginTop: "auto", padding: "1rem" }}>
          <div
            style={{
              fontSize: "0.75rem",
              color: isSyncing ? "#3b82f6" : db ? "#10b981" : "#ef4444",
              background: "rgba(255,255,255,0.05)",
              padding: "0.5rem",
              borderRadius: "4px",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            {isSyncing
              ? "🔄 Syncing..."
              : db
                ? "☁️ Cloud Connected"
                : "📡 Local Mode"}
            <span style={{ marginLeft: "auto", opacity: 0.5 }}>v1.9.2</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        {(() => {
          if (!dbError) return null;
          const isCloudLimit = dbError.toLowerCase().includes("cloud limit");
          const displayDbError = isCloudLimit
            ? "Cloud limit reached. Using local data. Reset tomorrow."
            : dbError;
          const isDismissed =
            isCloudLimit && dismissedDbErrorDate === new Date().toDateString();
          if (isDismissed) return null;
          return (
            <div className="alert alert-warning alert-dismissible">
              <span>⚠️</span>
              <span className="alert-text">{displayDbError}</span>
              {isCloudLimit && (
                <button
                  type="button"
                  className="alert-close"
                  onClick={() => {
                    const today = new Date().toDateString();
                    localStorage.setItem("cse_db_error_dismissed_date", today);
                    setDismissedDbErrorDate(today);
                  }}
                >
                  ✕
                </button>
              )}
            </div>
          );
        })()}

        {currentView === "ADMIN" && user?.isAdmin && (
          <AdminView
            onBack={() => setCurrentView("DASHBOARD")}
            dbQuestions={dbQuestions}
            onRefresh={() => fetchQuestions(0, true)}
          />
        )}

        {currentView === "DICTIONARY" && (
          <DictionaryView onBack={() => setCurrentView("DASHBOARD")} />
        )}

        {currentView === "BOOKMARKS" && (
          <BookmarksView
            bookmarks={bookmarks}
            allQuestions={[
              ...CSE_QUESTIONS,
              ...ALL_FETCHED_QUESTIONS,
              ...dbQuestions,
            ]}
            onRemoveBookmark={(id) => toggleBookmark(id)}
            onBack={() => setCurrentView("DASHBOARD")}
          />
        )}

        {currentView === "PRICING" && (
          <PricingView
            onClose={() => setCurrentView("DASHBOARD")}
            onContinue={() => setShowPaymentQR(true)}
            onRestorePurchase={async () => {
              if (user?.isPremium) {
                setInfoModal({
                  show: true,
                  title: "Already Premium",
                  message: "You already have Premium access!",
                  type: "ALERT",
                });
                return;
              }

              // 1. Check Cloud (Firestore) if logged in
              if (user && db) {
                try {
                  const userRef = doc(db, "users", user.uid);
                  const snap = await getDoc(userRef);
                  if (snap.exists()) {
                    const data = snap.data();
                    if (data.isPremium) {
                      // Validate expiry
                      if (
                        data.premiumExpiry &&
                        Date.now() > data.premiumExpiry
                      ) {
                        setInfoModal({
                          show: true,
                          title: "Subscription Expired",
                          message: "Your subscription has expired.",
                          type: "ALERT",
                        });
                        return;
                      }

                      setUser({
                        ...user,
                        isPremium: true,
                        premiumExpiry: data.premiumExpiry,
                      });
                      // Persist
                      if (data.premiumExpiry) {
                        localStorage.setItem(
                          "cse_premium_expiry",
                          data.premiumExpiry.toString(),
                        );
                      } else {
                        localStorage.setItem("cse_premium_lifetime", "true");
                      }

                      setInfoModal({
                        show: true,
                        title: "Restore Successful",
                        message: "Purchase restored successfully from cloud!",
                        type: "ALERT",
                        onAction: () => setCurrentView("DASHBOARD"),
                      });
                      return;
                    }
                  }
                } catch (e) {
                  console.error("Restore failed", e);
                }
              }

              // 2. Check Local Storage (Legacy)
              const savedPremium =
                localStorage.getItem("cse_is_premium") ||
                localStorage.getItem("cse_premium_lifetime");
              if (savedPremium === "true") {
                setUser((prev) => (prev ? { ...prev, isPremium: true } : null));
                setInfoModal({
                  show: true,
                  title: "Restore Successful",
                  message: "Purchase restored from local device history.",
                  type: "ALERT",
                  onAction: () => setCurrentView("DASHBOARD"),
                });
              } else {
                if (!user) {
                  setInfoModal({
                    show: true,
                    title: "No Purchase Found",
                    message:
                      "No purchase found on this device. Please log in to restore purchases from your account.",
                    type: "ALERT",
                  });
                } else {
                  setInfoModal({
                    show: true,
                    title: "No Subscription Found",
                    message: "No active subscription found for this account.",
                    type: "ALERT",
                  });
                }
              }
            }}
            onTerms={() => setLegalModal("TERMS")}
            onPrivacy={() => setLegalModal("PRIVACY")}
            selectedPlan={selectedPlan}
            onSelectPlan={setSelectedPlan}
          />
        )}

        {currentView === "HISTORY" && (
          <HistoryView
            results={results}
            onBack={() => setCurrentView("DASHBOARD")}
            onReview={handleReview}
            onResetHistory={handleResetHistory}
          />
        )}

        {currentView === "REVIEW" && lastQuizReview && (
          <QuizView
            quiz={{
              questions: lastQuizReview.questions,
              currentIndex: currentQuestionIndex,
              userAnswers: lastQuizReview.userAnswers,
              timeLeft: 0,
              hasAnsweredCurrent: true,
              level: "Both",
              mode: "REVIEW",
            }}
            onAnswer={() => {}}
            onNext={() => {
              if (currentQuestionIndex < lastQuizReview.questions.length - 1) {
                setCurrentQuestionIndex((prev) => prev + 1);
              } else {
                setCurrentView("HISTORY");
                setCurrentQuestionIndex(0);
              }
            }}
            onBack={() => {
              if (currentQuestionIndex > 0) {
                setCurrentQuestionIndex((prev) => prev - 1);
              } else {
                setCurrentView("HISTORY");
                setCurrentQuestionIndex(0);
              }
            }}
            isBookmarked={bookmarks.has(
              lastQuizReview.questions[currentQuestionIndex]?.id,
            )}
            onToggleBookmark={() =>
              toggleBookmark(lastQuizReview.questions[currentQuestionIndex]?.id)
            }
          />
        )}

        {currentView === "GUIDE" && (
          <GuideView onBack={() => setCurrentView("DASHBOARD")} />
        )}

        {currentView === "STUDY" && <StudyView />}

        {currentView === "ENGLISH_LESSON" && (
          <EnglishLessonView onBack={() => setCurrentView("DASHBOARD")} />
        )}

        {currentView === "CALENDAR" && (
          <CalendarView
            schedule={schedule}
            onToggleSchedule={toggleSchedule}
            onDownloadICS={() =>
              downloadICSFile(
                schedule,
                user?.displayName || authFullName || "Future Officer",
              )
            }
            userName={user?.displayName || authFullName || "Future Officer"}
          />
        )}

        {currentView === "DASHBOARD" && (
          <div className="dashboard animate-fade-in">
            <header className="dashboard-header">
              <div className="dashboard-header-content">
                <h1>
                  {(() => {
                    const h = new Date().getHours();
                    return h < 5
                      ? "Good Evening"
                      : h < 12
                        ? "Good Morning"
                        : h < 18
                          ? "Good Afternoon"
                          : "Good Evening";
                  })()}
                  ,{" "}
                  {user?.displayName
                    ? user.displayName.split(" ")[0]
                    : "Future Officer"}
                  !
                </h1>
                <p>
                  Ready to ace the Civil Service Exam? Let's keep the momentum
                  going.
                </p>
              </div>
              <div style={{ flexShrink: 0 }}>
                <DigitalClock />
              </div>
            </header>

            {/* ANNOUNCEMENTS */}
            {announcements.length > 0 && (
              <div
                className="announcement-ticker-bar"
                style={{
                  marginBottom: "1.5rem",
                  borderRadius: "0.75rem",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="animate-marquee inline-block">
                  {announcements.map((ann: any, index: number) => (
                    <span key={ann.id} className="inline-flex items-center">
                      <span className="mx-4 text-xl">📢</span>
                      <span
                        className={`font-bold mx-2 ${ann.type === "danger" ? "text-red-500" : "text-blue-500"}`}
                      >
                        {ann.title}:
                      </span>
                      <span className="mr-2">{ann.message}</span>
                      <span className="text-sm opacity-70">
                        ({new Date(ann.createdAt).toLocaleTimeString()})
                      </span>
                      <span className="mx-6 text-gray-400">|</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {dailyReminder && (
              <div
                className={`dashboard-reminder ${dailyReminder.type === "EXAM" ? "type-exam" : "type-study"}`}
              >
                <div className="dashboard-reminder-icon">
                  {dailyReminder.type === "EXAM" ? "🎯" : "⏰"}
                </div>
                <div className="dashboard-reminder-content">
                  <h3>
                    {dailyReminder.type === "EXAM"
                      ? "Big Day Today!"
                      : "Study Reminder"}
                  </h3>
                  <p>{dailyReminder.message}</p>
                  {dailyReminder.type === "STUDY" && (
                    <div className="dashboard-reminder-action-container">
                      <div className="dashboard-reminder-buttons">
                        <button
                          onClick={() =>
                            setInfoModal({
                              show: true,
                              title: "Add to Google Calendar",
                              message:
                                "This will open Google Calendar in a new tab to add today's study session. Would you like to proceed?",
                              actionLabel: "Proceed",
                              onAction: () =>
                                window.open(
                                  generateGoogleCalendarLink(
                                    `📚 CSE Review Session - ${user?.displayName || authFullName || "Future Officer"}`,
                                    "Scheduled review time via CSE PROFESSIONAL",
                                    new Date().toISOString().split("T")[0],
                                  ),
                                  "_blank",
                                ),
                            })
                          }
                          className="btn btn-sm btn-outline dashboard-reminder-btn-gcal"
                          title="Add this session to your Google Calendar"
                        >
                          <span>📅</span> Add to Google Calendar
                        </button>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => handleLevelClick("Professional")}
                        >
                          Start Now
                        </button>
                      </div>
                      <span className="dashboard-reminder-note">
                        Save to phone calendar
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="dashboard-grid">
              <div className="stat-card">
                <span className="stat-label">LATEST SCORE</span>
                <div className="stat-value">{getLatestScore()}</div>
                <div className="stat-trend trend-up">
                  <span>↗</span> Latest attempt
                </div>
              </div>

              <div className="stat-card">
                <span className="stat-label">AVERAGE SCORE</span>
                <div className="stat-value">{dashboardStats.average}%</div>
                <div className="stat-trend">
                  <span>•</span> Lifetime average
                </div>
              </div>

              <div
                className="stat-card"
                style={{ borderLeft: "4px solid var(--danger)" }}
              >
                <span className="stat-label">NEEDS IMPROVEMENT</span>
                {dashboardStats.weakest ? (
                  <>
                    <div
                      className="stat-value"
                      style={{
                        fontSize: "1.25rem",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {dashboardStats.weakest.name}
                    </div>
                    <div
                      className="stat-trend"
                      style={{ color: "var(--danger)" }}
                    >
                      <span>↘</span>{" "}
                      {Math.round(dashboardStats.weakest.percent)}% accuracy
                    </div>
                  </>
                ) : (
                  <div
                    className="stat-value"
                    style={{
                      fontSize: "1.2rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    --
                  </div>
                )}
              </div>

              <div
                className="stat-card"
                style={{ borderLeft: "4px solid var(--accent)" }}
              >
                <span className="stat-label">STRONGEST AREA</span>
                {dashboardStats.strongest ? (
                  <>
                    <div
                      className="stat-value"
                      style={{
                        fontSize: "1.25rem",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {dashboardStats.strongest.name}
                    </div>
                    <div
                      className="stat-trend"
                      style={{ color: "var(--accent)" }}
                    >
                      <span>★</span>{" "}
                      {Math.round(dashboardStats.strongest.percent)}% accuracy
                    </div>
                  </>
                ) : (
                  <div
                    className="stat-value"
                    style={{
                      fontSize: "1.2rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    --
                  </div>
                )}
              </div>

              {upcomingExamDays !== null ? (
                <div
                  className="stat-card"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--primary), var(--primary-hover))",
                    color: "white",
                  }}
                >
                  <span
                    className="stat-label"
                    style={{ color: "rgba(255,255,255,0.8)" }}
                  >
                    DAYS UNTIL EXAM
                  </span>
                  <div className="stat-value" style={{ color: "white" }}>
                    {upcomingExamDays.days}
                  </div>
                  <div
                    className="stat-trend"
                    style={{
                      color: "rgba(255,255,255,0.8)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.25rem",
                      }}
                    >
                      <Calendar size={16} /> Keep studying!
                    </span>
                    <a
                      href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=Civil+Service+Exam&details=Big+Day!+Good+luck!&dates=${upcomingExamDays.dateStr.replace(/-/g, "")}/${upcomingExamDays.dateStr.replace(/-/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: "white",
                        fontSize: "0.8rem",
                        textDecoration: "underline",
                        cursor: "pointer",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Add to Google Calendar ↗
                    </a>
                  </div>
                </div>
              ) : (
                <div
                  className="stat-card exam-date-card"
                  onClick={() => setCurrentView("CALENDAR")}
                >
                  <div className="exam-date-content">
                    <div className="exam-date-icon-wrapper">
                      <Calendar size={24} className="text-primary" />
                    </div>
                    <div className="exam-date-info">
                      <span className="stat-label">EXAM DATE</span>
                      <div
                        className="stat-value"
                        style={{ fontSize: "1.1rem" }}
                      >
                        Not Set
                      </div>
                    </div>
                  </div>
                  <div className="stat-trend">
                    <span
                      style={{
                        color: "var(--primary)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontWeight: 500,
                      }}
                    >
                      Set Date <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              )}

              <div
                className="stat-card"
                onClick={() => setCurrentView("BOOKMARKS")}
                style={{ cursor: "pointer", borderLeft: "4px solid #fbbf24" }}
              >
                <span className="stat-label">BOOKMARKS</span>
                <div className="stat-value">{bookmarks.size}</div>
                <div
                  className="stat-trend"
                  style={{
                    color: "#fbbf24",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.25rem",
                  }}
                >
                  <Bookmark size={16} /> Review Saved
                </div>
              </div>
            </div>

            <div className="quick-review-card lg:max-w-4xl">
              <div className="quick-review-content">
                <h4 className="quick-review-header">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={16} /> Quick Review: {dailyTip.category}
                  </div>
                  <div className="flex items-center gap-2">
                    {dailyTip.id.startsWith("daily_ai") && (
                      <span
                        style={{
                          fontSize: "0.6rem",
                          background: "#f3e8ff",
                          color: "#9333ea",
                          padding: "0.1rem 0.5rem",
                          borderRadius: "99px",
                          border: "1px solid #e9d5ff",
                        }}
                      >
                        AI Daily
                      </span>
                    )}
                    <button
                      onClick={() => fetchDailyTip(true)}
                      className="p-1 hover:bg-slate-100 rounded-full transition-colors"
                      disabled={isTipLoading}
                      title="Get new tip"
                    >
                      <RefreshCw
                        size={14}
                        className={
                          isTipLoading
                            ? "animate-spin text-primary"
                            : "text-slate-400"
                        }
                      />
                    </button>
                  </div>
                </h4>
                <h3 className="quick-review-title">{dailyTip.title}</h3>
                <p className="quick-review-text">
                  {dailyTip.tips ? dailyTip.tips[0] : dailyTip.content[0]}
                </p>
              </div>
              <button
                className="btn btn-sm btn-outline quick-review-btn"
                onClick={() => setCurrentView("STUDY")}
              >
                Read More
              </button>
            </div>

            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Start New Exam</h3>
              </div>
              <div className="exam-level-grid" style={{ marginTop: "1rem" }}>
                <div
                  onClick={() => handleLevelClick("Professional")}
                  className="exam-level-card"
                >
                  <div className="exam-level-icon">
                    <GraduationCap size={48} />
                  </div>
                  <div className="exam-level-info">
                    <div className="exam-level-title">Professional Level</div>
                    <div className="exam-level-desc">
                      Analytical, Verbal, Numerical, Gen Info
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => handleLevelClick("Sub-Professional")}
                  className="exam-level-card"
                >
                  <div
                    className="exam-level-icon"
                    style={{ background: "#f0fdf4", color: "#166534" }}
                  >
                    <ClipboardList size={48} />
                  </div>
                  <div className="exam-level-info">
                    <div className="exam-level-title">
                      Sub-Professional Level
                    </div>
                    <div className="exam-level-desc">
                      Clerical, Verbal, Numerical, Gen Info
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentView === "EXAM_MODE_SELECT" && (
          <div
            className="animate-fade-in"
            style={{ maxWidth: "900px", margin: "0 auto", paddingTop: "2rem" }}
          >
            <button
              className="btn-back"
              onClick={() => setCurrentView("DASHBOARD")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back to Dashboard
            </button>

            <div className="card">
              <div className="card-header">
                <h3
                  className="card-title"
                  style={{ textAlign: "center", fontSize: "1.5rem" }}
                >
                  Select Exam Level
                </h3>
                <p
                  style={{
                    textAlign: "center",
                    color: "var(--text-secondary)",
                    marginTop: "0.5rem",
                  }}
                >
                  Choose your Civil Service Exam level to proceed
                </p>
              </div>
              <div className="exam-level-grid">
                <div
                  onClick={() => handleLevelClick("Professional")}
                  className="exam-level-card"
                >
                  <div className="exam-level-icon">
                    <GraduationCap size={48} />
                  </div>
                  <div className="exam-level-info">
                    <div className="exam-level-title">Professional Level</div>
                    <div className="exam-level-desc">
                      Analytical, Verbal, Numerical, Gen Info
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => handleLevelClick("Sub-Professional")}
                  className="exam-level-card"
                >
                  <div
                    className="exam-level-icon"
                    style={{ background: "#f0fdf4", color: "#166534" }}
                  >
                    <ClipboardList size={48} />
                  </div>
                  <div className="exam-level-info">
                    <div className="exam-level-title">
                      Sub-Professional Level
                    </div>
                    <div className="exam-level-desc">
                      Clerical, Verbal, Numerical, Gen Info
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentView === "LEVEL_SELECT" && preExamConfig && (
          <div className="animate-fade-in" style={{ width: "100%" }}>
            <ExamSetupView
              config={preExamConfig}
              onConfigChange={setPreExamConfig}
              onStart={startExam}
              onBack={() => setCurrentView("DASHBOARD")}
            />
          </div>
        )}

        {currentView === "QUIZ" && currentQuiz && (
          <QuizView
            quiz={currentQuiz}
            onAnswer={handleAnswer}
            onNext={handleNext}
            onBack={handleBack}
            isBookmarked={
              currentQuiz
                ? bookmarks.has(
                    currentQuiz.questions[currentQuiz.currentIndex].id,
                  )
                : false
            }
            onToggleBookmark={() =>
              currentQuiz &&
              toggleBookmark(currentQuiz.questions[currentQuiz.currentIndex].id)
            }
          />
        )}

        {currentView === "RESULTS" && results.length > 0 && (
          <ResultsView
            result={results[0]}
            onReview={() => setCurrentView("REVIEW")}
            onHome={() => setCurrentView("DASHBOARD")}
            onRetake={startExam}
            canReview={!!lastQuizReview}
          />
        )}

        {currentView === "REVIEW" && lastQuizReview && (
          <div
            className="animate-fade-in"
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              paddingBottom: "3rem",
            }}
          >
            <div className="dashboard-header">
              <div>
                <h1>Exam Review</h1>
                <p>Review your answers and learn from explanations.</p>
              </div>
              <button
                className="btn btn-outline"
                onClick={() => setCurrentView("RESULTS")}
              >
                Back to Results
              </button>
            </div>

            <div className="space-y-8">
              {lastQuizReview.questions.map((q, idx) => {
                const userAnswer = lastQuizReview.userAnswers[idx];
                const isCorrect = userAnswer === q.correctAnswer;

                return (
                  <div
                    key={idx}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"
                  >
                    {/* Header with Status */}
                    <div
                      className={`px-6 py-4 border-b flex justify-between items-center ${isCorrect ? "bg-green-50 border-green-100" : "bg-red-50 border-red-100"}`}
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-white px-2 py-1 rounded border border-slate-200">
                        {q.category}
                      </span>
                      <div
                        className={`flex items-center gap-2 font-bold ${isCorrect ? "text-green-700" : "text-red-700"}`}
                      >
                        {isCorrect ? (
                          <CheckCircle size={18} />
                        ) : (
                          <XCircle size={18} />
                        )}
                        <span>{isCorrect ? "Correct" : "Incorrect"}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      {/* Question */}
                      <h3 className="text-lg font-semibold text-slate-800 mb-6 leading-relaxed">
                        <span className="text-slate-400 mr-2">{idx + 1}.</span>
                        {q.question}
                      </h3>

                      {/* Options */}
                      <div className="space-y-3 mb-8">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = optIdx === userAnswer;
                          const isTarget = optIdx === q.correctAnswer;

                          let cardClass =
                            "p-4 rounded-lg border flex justify-between items-center transition-all ";

                          if (isTarget) {
                            cardClass +=
                              "bg-green-50 border-green-200 text-green-800 ring-1 ring-green-200";
                          } else if (isSelected && !isCorrect) {
                            cardClass +=
                              "bg-red-50 border-red-200 text-red-800 ring-1 ring-red-200";
                          } else {
                            cardClass +=
                              "bg-white border-slate-200 text-slate-600 hover:bg-slate-50";
                          }

                          return (
                            <div key={optIdx} className={cardClass}>
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border ${
                                    isTarget
                                      ? "bg-green-200 border-green-300 text-green-800"
                                      : isSelected && !isCorrect
                                        ? "bg-red-200 border-red-300 text-red-800"
                                        : "bg-slate-100 border-slate-200 text-slate-500"
                                  }`}
                                >
                                  {String.fromCharCode(65 + optIdx)}
                                </div>
                                <span className="font-medium">{opt}</span>
                              </div>

                              {isTarget && (
                                <div className="flex items-center gap-1 text-green-600 text-sm font-bold">
                                  <CheckCircle size={16} />
                                  <span className="hidden sm:inline">
                                    Correct Answer
                                  </span>
                                </div>
                              )}

                              {isSelected && !isTarget && (
                                <div className="flex items-center gap-1 text-red-600 text-sm font-bold">
                                  <XCircle size={16} />
                                  <span className="hidden sm:inline">
                                    Your Answer
                                  </span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Explanation */}
                      <div className="bg-blue-50 rounded-xl p-5 border border-blue-100 flex gap-4">
                        <div className="shrink-0 mt-1">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                            <Info size={18} />
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-blue-800 uppercase tracking-wide mb-1">
                            Explanation
                          </h4>
                          <p className="text-blue-900 leading-relaxed text-sm opacity-90 whitespace-pre-line">
                            {q.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ textAlign: "center", marginTop: "3rem" }}>
              <button
                className="btn btn-primary"
                onClick={() => setCurrentView("DASHBOARD")}
              >
                Finish Review
              </button>
            </div>
          </div>
        )}

        {currentView === "SETTINGS" && (
          <div
            className="animate-fade-in"
            style={{ maxWidth: "600px", margin: "0 auto" }}
          >
            <header className="dashboard-header">
              <h1>Settings</h1>
              <p>Manage your application preferences and data.</p>
            </header>

            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Data Management</h3>
              </div>
              <div style={{ padding: "1rem 0" }}>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    marginBottom: "1.5rem",
                  }}
                >
                  Resetting your progress will delete all exam history and
                  statistics. This action cannot be undone.
                </p>
                <button
                  className="btn btn-outline"
                  style={{
                    borderColor: "var(--danger)",
                    color: "var(--danger)",
                  }}
                  onClick={() => {
                    if (
                      window.confirm(
                        "Are you sure you want to RESET ALL PROGRESS? This cannot be undone.",
                      )
                    ) {
                      const storageKey = user
                        ? `cse_results_${user.uid}`
                        : "cse_guest_results";
                      localStorage.removeItem(storageKey);
                      localStorage.removeItem("cse_schedule");
                      localStorage.removeItem("cse_all_answered_ids"); // Clear tracked questions
                      setResults([]);
                      setSchedule({});
                      setAllAnsweredIds(new Set());
                      alert(
                        "All progress has been reset. Questions will now repeat from the beginning.",
                      );
                    }
                  }}
                >
                  ⚠️ Reset All Progress
                </button>
              </div>
            </div>

            <div className="card" style={{ marginTop: "2rem" }}>
              <div className="card-header">
                <h3 className="card-title">About</h3>
              </div>
              <div
                style={{
                  padding: "1rem 0",
                  color: "var(--text-secondary)",
                  lineHeight: "1.6",
                }}
              >
                <p>
                  <strong>CSE PROFESSIONAL Reviewer</strong>
                </p>
                <p>Version 2.5.0 (2025 Edition)</p>
                <p>
                  Designed to help aspiring civil servants pass the Philippine
                  Civil Service Exam.
                </p>

                {deferredPrompt && (
                  <div
                    style={{
                      marginTop: "1.5rem",
                      paddingTop: "1.5rem",
                      borderTop: "1px solid var(--border)",
                    }}
                  >
                    <button
                      className="btn btn-primary"
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.5rem",
                      }}
                      onClick={async () => {
                        if (deferredPrompt) {
                          deferredPrompt.prompt();
                          const { outcome } = await deferredPrompt.userChoice;
                          if (outcome === "accepted") {
                            setDeferredPrompt(null);
                          }
                        }
                      }}
                    >
                      📱 Install App on Phone
                    </button>
                    <p
                      style={{
                        fontSize: "0.8rem",
                        textAlign: "center",
                        marginTop: "0.5rem",
                      }}
                    >
                      Install for offline access and better experience
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* WEBSITE FOOTER */}
        <footer className="app-footer">
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} CSE PROFESSIONAL Reviewer. All
            rights reserved.
          </div>
          <div className="footer-links">
            <span
              className="footer-link"
              onClick={() => setLegalModal("TERMS")}
            >
              Terms of Service
            </span>
            <span
              className="footer-link"
              onClick={() => setLegalModal("PRIVACY")}
            >
              Privacy Policy
            </span>
          </div>
        </footer>
      </main>

      {/* AUTH MODAL */}
      {showAuthModal && (
        <div className="modal-overlay" onClick={() => setShowAuthModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {authMode === "LOGIN" && "Sign In"}
                {authMode === "SIGNUP" && "Create Account"}
                {authMode === "FORGOT" && "Reset Password"}
              </h3>
            </div>

            <div className="modal-body">
              {authError && (
                <div
                  className="alert alert-warning"
                  style={{ marginBottom: "1rem" }}
                >
                  {authError}
                </div>
              )}
              {authMessage &&
                !(
                  authMode === "FORGOT" &&
                  authMessage.includes("Confirmation link sent")
                ) && (
                  <div
                    className="alert alert-success"
                    style={{
                      marginBottom: "1rem",
                      background: "#dcfce7",
                      color: "#166534",
                      border: "1px solid #bbf7d0",
                    }}
                  >
                    {authMessage}
                  </div>
                )}

              {authMode === "FORGOT" ? (
                authMessage &&
                authMessage.includes("Confirmation link sent") ? (
                  <div style={{ textAlign: "center", padding: "1rem 0" }}>
                    <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                      📨
                    </div>
                    <h3
                      style={{
                        marginBottom: "0.5rem",
                        color: "var(--text-primary)",
                      }}
                    >
                      Check your mail
                    </h3>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        marginBottom: "1.5rem",
                        fontSize: "0.95rem",
                      }}
                    >
                      We have sent a confirmation link to
                      <br />
                      <strong>{authEmail}</strong>
                    </p>
                    <button
                      className="btn btn-primary"
                      style={{ width: "100%", marginBottom: "1rem" }}
                      onClick={() => (window.location.href = "mailto:")}
                    >
                      Open Email App
                    </button>
                    <button
                      className="btn-link"
                      onClick={() => {
                        setAuthMode("LOGIN");
                        setAuthError(null);
                        setAuthMessage(null);
                      }}
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "0.9rem",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      Back to Login
                    </button>
                    <div
                      style={{
                        marginTop: "2rem",
                        fontSize: "0.85rem",
                        color: "var(--text-secondary)",
                        borderTop: "1px solid var(--border)",
                        paddingTop: "1rem",
                      }}
                    >
                      Did not receive the email? <br />
                      Check your <strong>Spam folder</strong> or{" "}
                      <span
                        style={{
                          color: "var(--primary)",
                          cursor: "pointer",
                          fontWeight: "bold",
                        }}
                        onClick={() => setAuthMessage(null)}
                      >
                        try again
                      </span>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleForgotPassword}>
                    <p
                      style={{
                        marginBottom: "1rem",
                        color: "var(--text-secondary)",
                      }}
                    >
                      Enter your email address and we'll send you a confirmation
                      link to reset your password.
                    </p>
                    <div
                      className="form-group"
                      style={{ marginBottom: "1rem" }}
                    >
                      <label
                        style={{
                          display: "block",
                          marginBottom: "0.5rem",
                          fontWeight: 500,
                        }}
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="form-input"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        required
                        placeholder="e.g. juan@example.com"
                        style={{
                          width: "100%",
                          padding: "0.75rem",
                          borderRadius: "6px",
                          border: "1px solid var(--border)",
                        }}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ width: "100%" }}
                    >
                      Send Confirmation Link
                    </button>
                    <button
                      type="button"
                      className="btn-link"
                      onClick={() => {
                        setAuthMode("LOGIN");
                        setAuthError(null);
                        setAuthMessage(null);
                      }}
                      style={{
                        display: "block",
                        width: "100%",
                        textAlign: "center",
                        marginTop: "1rem",
                        background: "none",
                        border: "none",
                        color: "var(--primary)",
                        cursor: "pointer",
                      }}
                    >
                      Back to Login
                    </button>
                  </form>
                )
              ) : (
                <form
                  onSubmit={
                    authMode === "LOGIN" ? handleEmailLogin : handleSignUp
                  }
                >
                  {authMode === "SIGNUP" && (
                    <div
                      className="form-group"
                      style={{ marginBottom: "1rem" }}
                    >
                      <label
                        style={{
                          display: "block",
                          marginBottom: "0.5rem",
                          fontWeight: 500,
                        }}
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        value={authFullName}
                        onChange={(e) => setAuthFullName(e.target.value)}
                        required
                        placeholder="e.g. Juan Dela Cruz"
                        style={{
                          width: "100%",
                          padding: "0.75rem",
                          borderRadius: "6px",
                          border: "1px solid var(--border)",
                        }}
                      />
                    </div>
                  )}

                  <div className="form-group" style={{ marginBottom: "1rem" }}>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: 500,
                      }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-input"
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      required
                      style={{
                        width: "100%",
                        padding: "0.75rem",
                        borderRadius: "6px",
                        border: "1px solid var(--border)",
                      }}
                    />
                  </div>
                  <div
                    className="form-group"
                    style={{ marginBottom: "1.5rem" }}
                  >
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: 500,
                      }}
                    >
                      Password
                    </label>
                    <div style={{ position: "relative" }}>
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-input"
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        required
                        minLength={6}
                        style={{
                          width: "100%",
                          padding: "0.75rem",
                          paddingRight: "2.5rem",
                          borderRadius: "6px",
                          border: "1px solid var(--border)",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: "absolute",
                          right: "0.75rem",
                          top: "50%",
                          transform: "translateY(-50%)",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "#94a3b8",
                          display: "flex",
                          alignItems: "center",
                          padding: 0,
                        }}
                      >
                        {showPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                    {authMode === "LOGIN" && (
                      <div style={{ textAlign: "right", marginTop: "0.5rem" }}>
                        <span
                          onClick={() => {
                            setAuthMode("FORGOT");
                            setAuthError(null);
                            setAuthMessage(null);
                          }}
                          style={{
                            fontSize: "0.85rem",
                            color: "var(--primary)",
                            cursor: "pointer",
                          }}
                        >
                          Forgot Password?
                        </span>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: "100%" }}
                  >
                    {authMode === "LOGIN" ? "Sign In" : "Create Account"}
                  </button>

                  <div
                    style={{
                      marginTop: "1.5rem",
                      textAlign: "center",
                      fontSize: "0.9rem",
                    }}
                  >
                    {authMode === "LOGIN"
                      ? "Don't have an account? "
                      : "Already have an account? "}
                    <span
                      onClick={() => {
                        setAuthMode(authMode === "LOGIN" ? "SIGNUP" : "LOGIN");
                        setAuthError(null);
                      }}
                      style={{
                        color: "var(--primary)",
                        fontWeight: "bold",
                        cursor: "pointer",
                      }}
                    >
                      {authMode === "LOGIN" ? "Sign Up" : "Log In"}
                    </span>
                  </div>

                  <div
                    style={{
                      marginTop: "1.5rem",

                      textAlign: "center",
                      fontSize: "0.75rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    By continuing, you agree to our
                    <span
                      onClick={() => setLegalModal("TERMS")}
                      style={{
                        color: "var(--primary)",
                        cursor: "pointer",
                        margin: "0 4px",
                      }}
                    >
                      Terms
                    </span>
                    and
                    <span
                      onClick={() => setLegalModal("PRIVACY")}
                      style={{
                        color: "var(--primary)",
                        cursor: "pointer",
                        margin: "0 4px",
                      }}
                    >
                      Privacy Policy
                    </span>
                    .
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Payment QR Modal */}
      {showPaymentQR && (
        <div className="modal-overlay" onClick={() => setShowPaymentQR(false)}>
          <div
            className="modal-content qr-modal-content animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="qr-modal-header">
              <button
                className="qr-icon-btn"
                onClick={() => setShowPaymentQR(false)}
              >
                <ArrowLeft size={20} />
              </button>
              <div className="qr-modal-title">My QR</div>
              <button className="qr-icon-btn">
                <Info size={20} />
              </button>
            </div>
            <div className="qr-modal-card">
              <div className="qr-image-wrap">
                <img src="/instapay-qr.png" alt="InstaPay QR" />
              </div>
              <div className="qr-plan-pill">
                {selectedPlanLabel} • {selectedPlanAmount}
              </div>
              <div className="qr-name">MI******O J* M.</div>
              <div className="qr-meta">Mobile No.: +63 966 251 ****</div>
              <div className="qr-meta">User ID: ************WDYMFQ</div>
              <div className="qr-divider" />
            </div>
            <div className="qr-next-steps">
              Pagkatapos magbayad via GCash, i-message ang Admin Support at
              ilagay ang reference number o screenshot. Verification: 1–2 oras.
            </div>
          </div>
        </div>
      )}

      {/* INFO MODAL */}
      {infoModal && (
        <div className="modal-overlay" onClick={() => setInfoModal(null)}>
          <div
            className="modal-content animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3 className="modal-title flex items-center gap-2">
                {infoModal.type === "ALERT" ? (
                  <Info size={20} className="text-blue-500" />
                ) : (
                  <AlertCircle size={20} className="text-amber-500" />
                )}
                {infoModal.title}
              </h3>
            </div>
            <div className="modal-body text-slate-600 leading-relaxed">
              {infoModal.message}
            </div>
            <div className="modal-actions">
              {infoModal.type !== "ALERT" && (
                <button
                  className="btn btn-outline"
                  onClick={() => setInfoModal(null)}
                >
                  Cancel
                </button>
              )}
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (infoModal.onAction) infoModal.onAction();
                  setInfoModal(null);
                }}
              >
                {infoModal.actionLabel || "OK"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEGAL MODAL */}
      {legalModal && (
        <div className="modal-overlay" onClick={() => setLegalModal(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "700px",
              maxHeight: "80vh",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div className="modal-header">
              <h3 className="modal-title">
                {legalModal === "TERMS"
                  ? "Terms of Service"
                  : "Data Privacy Policy"}
              </h3>
            </div>
            <div
              className="modal-body"
              style={{ overflowY: "auto", flex: 1, paddingRight: "0.5rem" }}
            >
              {legalModal === "TERMS" ? (
                <div
                  style={{ lineHeight: "1.6", color: "var(--text-secondary)" }}
                >
                  <p>
                    <strong>1. Introduction</strong>
                    <br />
                    Welcome to CSE PROFESSIONAL Reviewer. By creating an account
                    or using this application, you agree to comply with and be
                    bound by these Terms of Service. If you do not agree, please
                    do not use our services.
                  </p>

                  <p>
                    <strong>2. Disclaimer</strong>
                    <br />
                    This application is an educational tool designed to assist
                    in Civil Service Exam preparation. We are{" "}
                    <strong>NOT</strong> affiliated with the Civil Service
                    Commission (CSC) of the Philippines. Passing the actual exam
                    depends on your personal effort and knowledge.
                  </p>

                  <p>
                    <strong>3. Use of Service</strong>
                    <br />
                    You agree to use this application for personal study
                    purposes only. You are responsible for maintaining the
                    confidentiality of your account credentials.
                  </p>

                  <p>
                    <strong>4. Prohibited Activities</strong>
                    <br />
                    You may not:
                    <ul style={{ marginLeft: "1.5rem", marginTop: "0.5rem" }}>
                      <li>
                        Reproduce, duplicate, copy, sell, or exploit any portion
                        of the Service.
                      </li>
                      <li>
                        Use the service for any illegal or unauthorized purpose.
                      </li>
                      <li>
                        Attempt to gain unauthorized access to our systems or
                        user accounts.
                      </li>
                    </ul>
                  </p>

                  <p>
                    <strong>5. Intellectual Property</strong>
                    <br />
                    All content, questions, and materials provided in this
                    application are the property of CSE PROFESSIONAL Reviewer or
                    its content suppliers and are protected by copyright laws.
                  </p>

                  <p>
                    <strong>6. Premium Subscription</strong>
                    <br />
                    Premium features are available via purchase. Payments are
                    processed securely. We reserve the right to modify pricing
                    with prior notice.
                  </p>

                  <p>
                    <strong>7. "As Is" Basis</strong>
                    <br />
                    The service is provided "as is" without warranties of any
                    kind. We do not guarantee that the questions herein will
                    appear in the actual examination.
                  </p>

                  <p>
                    <strong>8. Limitation of Liability</strong>
                    <br />
                    In no event shall CSE PROFESSIONAL Reviewer be liable for
                    any indirect, incidental, special, consequential or punitive
                    damages arising out of your use of the service.
                  </p>

                  <p>
                    <strong>9. Changes to Terms</strong>
                    <br />
                    We reserve the right to modify these terms at any time.
                    Continued use of the service constitutes acceptance of the
                    new terms.
                  </p>
                </div>
              ) : (
                <div
                  style={{ lineHeight: "1.6", color: "var(--text-secondary)" }}
                >
                  <p>
                    <strong>
                      Compliance with RA 10173 (Data Privacy Act of 2012)
                    </strong>
                  </p>

                  <div>
                    <strong>1. Information We Collect</strong>
                    <br />
                    We collect minimal information to provide you with a
                    personalized experience:
                    <ul style={{ marginLeft: "1.5rem", marginTop: "0.5rem" }}>
                      <li>
                        <strong>Personal Information:</strong> Email Address and
                        Name (via Google Login or Sign Up).
                      </li>
                      <li>
                        <strong>Usage Data:</strong> Exam scores, progress
                        history, and study patterns.
                      </li>
                      <li>
                        <strong>Device Information:</strong> Browser type and
                        device model for optimization.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <strong>2. How We Use Your Data</strong>
                    <br />
                    Your data is used solely for:
                    <ul style={{ marginLeft: "1.5rem", marginTop: "0.5rem" }}>
                      <li>
                        Tracking your review progress and identifying weak
                        areas.
                      </li>
                      <li>Syncing your data across devices (if online).</li>
                      <li>
                        Providing personalized daily reminders and study tips.
                      </li>
                      <li>
                        Improving the quality of our questions and service.
                      </li>
                    </ul>
                  </div>

                  <p>
                    <strong>3. Data Protection</strong>
                    <br />
                    We implement industry-standard security measures
                    (encryption, secure servers) to protect your personal
                    information. We do not sell, trade, or share your data with
                    third parties for marketing purposes.
                  </p>

                  <p>
                    <strong>4. Third-Party Services</strong>
                    <br />
                    We use trusted third-party services like Google Firebase
                    (for authentication and hosting) and PayMongo (for
                    payments). These services adhere to strict data privacy
                    standards.
                  </p>

                  <p>
                    <strong>5. Cookies and Local Storage</strong>
                    <br />
                    We use local storage to save your progress offline. By using
                    the app, you consent to the use of these technologies for
                    essential functionality.
                  </p>

                  <p>
                    <strong>6. Data Retention</strong>
                    <br />
                    We retain your data only as long as your account is active.
                    You may request account deletion at any time.
                  </p>

                  <p>
                    <strong>7. User Rights</strong>
                    <br />
                    Under the Data Privacy Act, you have the right to access,
                    correct, object to processing, or request the deletion of
                    your data. You can manage your data via the Settings page or
                    contact support.
                  </p>

                  <p>
                    <strong>8. Contact Us</strong>
                    <br />
                    For privacy-related concerns, please contact us at
                    privacy@cseprofessional.com.
                  </p>
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button
                className="btn btn-primary"
                onClick={() => setLegalModal(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {user && <ChatBox user={user} />}
    </div>
  );
};

export default App;
