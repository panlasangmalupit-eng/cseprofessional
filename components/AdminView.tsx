import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore/lite";
import {
  ArrowLeft,
  Book,
  Bot,
  Calendar,
  CheckCircle,
  Clock,
  CreditCard,
  DollarSign,
  Download,
  Edit,
  FileQuestion,
  Hash,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Mail,
  Megaphone,
  MessageSquare,
  PlusCircle,
  Save,
  Search,
  Send,
  Shield,
  Sparkles,
  Trash2,
  TrendingUp,
  User,
  UserMinus,
  UserPlus,
  Users,
  X,
  XCircle,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { generateQuestions } from "../aiService";
import { CSE_QUESTIONS, STUDY_MATERIALS } from "../constants";
import { db } from "../firebase";
import { Question } from "../types";

interface AdminViewProps {
  onBack: () => void;
  dbQuestions: Question[];
  onRefresh?: () => void;
}

const AdminView: React.FC<AdminViewProps> = ({
  onBack,
  dbQuestions,
  onRefresh,
}) => {
  const [activeTab, setActiveTab] = useState<
    | "DASHBOARD"
    | "QUESTIONS"
    | "USERS"
    | "AI_GENERATOR"
    | "TRANSACTIONS"
    | "ANNOUNCEMENTS"
    | "MESSAGES"
    | "DICTIONARY"
  >("DASHBOARD");

  // Dictionary Management State
  const [dictionaryItems, setDictionaryItems] = useState<any[]>([]);
  const [isDictionaryModalOpen, setIsDictionaryModalOpen] = useState(false);
  const [editingDictionaryItem, setEditingDictionaryItem] = useState<
    any | null
  >(null);
  const [dictionaryForm, setDictionaryForm] = useState({
    word: "",
    definition: "",
    partOfSpeech: "noun",
    example: "",
    synonyms: "",
    antonyms: "",
  });

  // Message System State
  const [chatThreads, setChatThreads] = useState<any[]>([]);
  const [selectedChatUser, setSelectedChatUser] = useState<string | null>(null);
  const [adminChatMessages, setAdminChatMessages] = useState<any[]>([]);
  const [adminReply, setAdminReply] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("All");

  // Question Management State
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [questionForm, setQuestionForm] = useState<Partial<Question>>({
    question: "",
    imageUrl: "",
    category: "General Info",
    level: "Both",
    options: ["", "", "", ""],
    correctAnswer: 0,
    explanation: "",
  });
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 20;

  // Combine Local and Cloud Questions
  // Map by ID to allow Cloud to override Local
  const allQuestions = React.useMemo(() => {
    const map = new Map<string, Question>();
    // 1. Add Local
    CSE_QUESTIONS.forEach((q) => map.set(q.id, q));
    // 2. Add Cloud (Override)
    dbQuestions.forEach((q) => map.set(q.id, q));
    return Array.from(map.values());
  }, [dbQuestions]);

  // Data States
  const [users, setUsers] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);

  // Announcement Form
  const [announcementForm, setAnnouncementForm] = useState({
    title: "",
    message: "",
    type: "info",
  });

  const handleToggleAdmin = async (userId: string, currentStatus: boolean) => {
    if (!db) return;
    if (
      !window.confirm(
        `Are you sure you want to ${currentStatus ? "remove" : "grant"} Admin privileges?`,
      )
    )
      return;

    try {
      const userRef = doc(db, "users", userId);
      await setDoc(userRef, { isAdmin: !currentStatus }, { merge: true });

      // Update local state
      setUsers(
        users.map((u) =>
          u.id === userId ? { ...u, isAdmin: !currentStatus } : u,
        ),
      );
    } catch (e: any) {
      console.error("Error updating user role:", e);
      const errorCode = e.code || "unknown";
      const errorMessage = e.message || String(e);
      alert(
        `Failed to update user role.\nCode: ${errorCode}\nError: ${errorMessage}`,
      );
    }
  };

  const handleTogglePremium = async (
    userId: string,
    currentStatus: boolean,
  ) => {
    if (!db) return;
    if (
      !window.confirm(
        `Are you sure you want to ${currentStatus ? "remove" : "grant"} Premium status?`,
      )
    )
      return;

    const updates: any = { isPremium: !currentStatus };

    if (!currentStatus) {
      // Granting Premium - Set expiry to 1 year from now
      const oneYearLater = new Date();
      oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);
      updates.premiumExpiry = oneYearLater.getTime();
      updates.plan = "premium";
    } else {
      // Revoking Premium
      updates.premiumExpiry = null;
      updates.plan = "free";
    }

    try {
      const userRef = doc(db, "users", userId);
      await setDoc(userRef, updates, { merge: true });

      // Update local state
      setUsers(users.map((u) => (u.id === userId ? { ...u, ...updates } : u)));
      alert(
        `User Premium status ${!currentStatus ? "granted" : "revoked"} successfully.`,
      );
    } catch (e: any) {
      console.error("Error updating user premium status:", e);
      const errorCode = e.code || "unknown";
      const errorMessage = e.message || String(e);

      if (errorCode === "permission-denied") {
        alert(
          `PERMISSION DENIED.\n\nYou cannot perform this action.\nReason: Your account may missing the 'isAdmin: true' flag in the Cloud Database, or your session is invalid.\n\nTechnical: ${errorMessage}`,
        );
      } else if (errorCode === "resource-exhausted") {
        const confirmLocal = window.confirm(
          `CLOUD QUOTA EXCEEDED.\n\nThe database has reached its daily limit (Google Free Tier).\n\nDo you want to FORCE enable Premium LOCALLY?\n\nNOTE: This will only update the UI on THIS device. It may not persist if you clear cache or use another device until the quota resets.`,
        );
        if (confirmLocal) {
          setUsers(
            users.map((u) => (u.id === userId ? { ...u, ...updates } : u)),
          );
          alert(
            "Local Override Applied. You may need to refresh the page to see changes.",
          );
        }
      } else {
        alert(
          `Failed to update user premium status.\nCode: ${errorCode}\nError: ${errorMessage}`,
        );
      }
    }
  };

  const handleApprovePayment = async (transaction: any) => {
    if (!db) return;
    const planLabel =
      transaction.plan === "WEEKLY" ? "Weekly Access" : "Lifetime Access";
    if (
      !window.confirm(
        `Approve payment for ${transaction.userName}? Plan: ${planLabel}. This will grant Premium access.`,
      )
    )
      return;

    try {
      // 1. Update Transaction Status
      const transactionRef = doc(db, "transactions", transaction.id);
      await setDoc(transactionRef, { status: "paid" }, { merge: true });

      // 2. Grant Premium to User
      const userRef = doc(db, "users", transaction.userId);

      let expiryTime = null;
      let planType = "premium";

      if (transaction.plan === "WEEKLY") {
        const oneWeekLater = new Date();
        oneWeekLater.setDate(oneWeekLater.getDate() + 7);
        expiryTime = oneWeekLater.getTime();
        planType = "weekly";
      } else {
        // Lifetime (or default fallback)
        const ninetyNineYearsLater = new Date();
        ninetyNineYearsLater.setFullYear(
          ninetyNineYearsLater.getFullYear() + 99,
        );
        expiryTime = ninetyNineYearsLater.getTime();
        planType = "lifetime";
      }

      await setDoc(
        userRef,
        {
          isPremium: true,
          plan: planType,
          premiumExpiry: expiryTime,
        },
        { merge: true },
      );

      // 3. Update Local State
      setTransactions(
        transactions.map((t) =>
          t.id === transaction.id ? { ...t, status: "paid" } : t,
        ),
      );

      alert(
        `Payment Approved! User upgraded to ${planType === "weekly" ? "Weekly" : "Lifetime"} plan.`,
      );
    } catch (e: any) {
      console.error("Error approving payment:", e);
      alert(`Failed to approve payment: ${e.message}`);
    }
  };

  const handleRejectPayment = async (transaction: any) => {
    if (!db) return;
    if (
      !window.confirm(
        `Reject payment for ${transaction.userName}? This cannot be undone.`,
      )
    )
      return;

    try {
      const transactionRef = doc(db, "transactions", transaction.id);
      await setDoc(transactionRef, { status: "rejected" }, { merge: true });

      setTransactions(
        transactions.map((t) =>
          t.id === transaction.id ? { ...t, status: "rejected" } : t,
        ),
      );

      alert("Payment Rejected.");
    } catch (e: any) {
      console.error("Error rejecting payment:", e);
      alert(`Failed to reject payment: ${e.message}`);
    }
  };

  // Fetch Data on Tab Change
  useEffect(() => {
    const fetchData = async () => {
      if (!db) return;
      setIsLoadingData(true);
      try {
        if (activeTab === "USERS") {
          const q = query(
            collection(db, "users"),
            orderBy("lastLogin", "desc"),
          );
          const snapshot = await getDocs(q);
          setUsers(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
        } else if (activeTab === "TRANSACTIONS") {
          const q = query(
            collection(db, "transactions"),
            orderBy("timestamp", "desc"),
          );
          const snapshot = await getDocs(q);
          setTransactions(
            snapshot.docs.map((d) => ({ id: d.id, ...d.data() })),
          );
        } else if (activeTab === "ANNOUNCEMENTS") {
          const q = query(
            collection(db, "announcements"),
            orderBy("createdAt", "desc"),
          );
          const snapshot = await getDocs(q);
          setAnnouncements(
            snapshot.docs.map((d) => ({ id: d.id, ...d.data() })),
          );
        } else if (activeTab === "MESSAGES") {
          const q = query(
            collection(db, "support_chats"),
            orderBy("lastUpdated", "desc"),
          );
          const snapshot = await getDocs(q);
          setChatThreads(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
        } else if (activeTab === "DICTIONARY") {
          const q = query(collection(db, "vocabulary"), orderBy("word", "asc"));
          const snapshot = await getDocs(q);
          setDictionaryItems(
            snapshot.docs.map((d) => ({ id: d.id, ...d.data() })),
          );
        }
      } catch (e: any) {
        const msg = e?.message || String(e);
        if (msg.includes("ERR_ABORTED") || msg.includes("Abort")) return;
        console.error("Error fetching admin data:", e);
      } finally {
        setIsLoadingData(false);
      }
    };

    if (
      [
        "USERS",
        "TRANSACTIONS",
        "ANNOUNCEMENTS",
        "MESSAGES",
        "DICTIONARY",
      ].includes(activeTab)
    ) {
      fetchData();
    }
  }, [activeTab]);

  // Fetch Messages for Selected User
  useEffect(() => {
    const fetchMessages = async () => {
      if (!db || !selectedChatUser) return;
      try {
        const q = query(
          collection(db, "support_chats", selectedChatUser, "messages"),
          orderBy("createdAt", "asc"),
        );
        const snapshot = await getDocs(q);
        setAdminChatMessages(
          snapshot.docs.map((d) => ({
            id: d.id,
            ...d.data(),
            createdAt: d.data().createdAt?.toMillis() || Date.now(),
          })),
        );
      } catch (e: any) {
        const msg = e?.message || String(e);
        if (msg.includes("ERR_ABORTED") || msg.includes("Abort")) return;
        console.error("Error fetching chat messages:", e);
      }
    };

    if (selectedChatUser) {
      fetchMessages();
      // Poll for new messages every 30s (Optimized to save quota)
      const interval = setInterval(fetchMessages, 30000);
      return () => clearInterval(interval);
    }
  }, [selectedChatUser]);

  const handleSaveDictionaryItem = async () => {
    if (!db) return;
    if (!dictionaryForm.word || !dictionaryForm.definition) {
      alert("Word and Definition are required.");
      return;
    }

    try {
      const id = editingDictionaryItem
        ? editingDictionaryItem.id
        : `word_${Date.now()}`;
      const docRef = doc(db, "vocabulary", id);

      const itemData = {
        ...dictionaryForm,
        id,
        updatedAt: serverTimestamp(),
      };

      await setDoc(docRef, itemData, { merge: true });

      alert(editingDictionaryItem ? "Word updated!" : "Word added!");

      // Update local state
      if (editingDictionaryItem) {
        setDictionaryItems(
          dictionaryItems.map((item) =>
            item.id === id ? { ...item, ...itemData } : item,
          ),
        );
      } else {
        setDictionaryItems([...dictionaryItems, itemData]);
      }

      setIsDictionaryModalOpen(false);
      setEditingDictionaryItem(null);
      setDictionaryForm({
        word: "",
        definition: "",
        partOfSpeech: "noun",
        example: "",
        synonyms: "",
        antonyms: "",
      });
    } catch (e: any) {
      console.error("Error saving dictionary item:", e);
      alert("Failed to save: " + e.message);
    }
  };

  const handleDeleteDictionaryItem = async (id: string) => {
    if (!db || !window.confirm("Are you sure you want to delete this word?"))
      return;

    try {
      await deleteDoc(doc(db, "vocabulary", id));
      setDictionaryItems(dictionaryItems.filter((item) => item.id !== id));
      alert("Word deleted.");
    } catch (e: any) {
      alert("Failed to delete: " + e.message);
    }
  };

  const openDictionaryEditModal = (item: any) => {
    setEditingDictionaryItem(item);
    setDictionaryForm({
      word: item.word || "",
      definition: item.definition || "",
      partOfSpeech: item.partOfSpeech || "noun",
      example: item.example || "",
      synonyms: item.synonyms || "",
      antonyms: item.antonyms || "",
    });
    setIsDictionaryModalOpen(true);
  };

  const handleSendReply = async () => {
    if (!db || !selectedChatUser || !adminReply.trim()) return;

    try {
      const replyText = adminReply.trim();

      // 1. Add message to subcollection
      await addDoc(
        collection(db, "support_chats", selectedChatUser, "messages"),
        {
          text: replyText,
          sender: "admin",
          createdAt: serverTimestamp(),
          read: false,
        },
      );

      // 2. Update thread metadata
      await setDoc(
        doc(db, "support_chats", selectedChatUser),
        {
          lastMessage: `You: ${replyText}`,
          lastUpdated: serverTimestamp(),
          unreadCount: 0, // Mark as read by admin
        },
        { merge: true },
      );

      setAdminReply("");
      // Optimistic update
      setAdminChatMessages((prev) => [
        ...prev,
        {
          id: "temp-" + Date.now(),
          text: replyText,
          sender: "admin",
          createdAt: Date.now(),
        },
      ]);
    } catch (e) {
      alert("Failed to send reply");
    }
  };

  const handleCreateAnnouncement = async () => {
    if (!db || !announcementForm.title || !announcementForm.message) return;
    try {
      await addDoc(collection(db, "announcements"), {
        ...announcementForm,
        createdAt: new Date().toISOString(),
      });
      setAnnouncementForm({ title: "", message: "", type: "info" });
      // Refresh
      const q = query(
        collection(db, "announcements"),
        orderBy("createdAt", "desc"),
      );
      const snapshot = await getDocs(q);
      setAnnouncements(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      alert("Announcement posted!");
    } catch (e) {
      alert("Failed to post announcement");
    }
  };

  const handleDeleteAnnouncement = async (id: string) => {
    if (!db || !window.confirm("Delete this announcement?")) return;
    try {
      await deleteDoc(doc(db, "announcements", id));
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    } catch (e) {
      alert("Failed to delete announcement");
    }
  };

  // CSV Export Helper
  const downloadCSV = (data: any[], filename: string) => {
    if (!data.length) {
      alert("No data to export.");
      return;
    }

    // Get headers from first object
    const headers = Object.keys(data[0]);

    // Convert data to CSV string
    const csvContent = [
      headers.join(","),
      ...data.map((row) =>
        headers
          .map((header) => {
            const value = row[header];
            // Handle strings with commas, dates, etc.
            if (typeof value === "string") {
              return `"${value.replace(/"/g, '""')}"`;
            }
            if (value instanceof Date) {
              return `"${value.toLocaleString()}"`;
            }
            return value;
          })
          .join(","),
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // AI Generator State
  const [aiTopic, setAiTopic] = useState("");
  const [aiCategory, setAiCategory] = useState<string>("General Info");
  const [aiLevel, setAiLevel] = useState<
    "Professional" | "Sub-Professional" | "Both"
  >("Both");
  const [aiCount, setAiCount] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[]>([]);
  const [activeDropdown, setActiveDropdown] = useState<
    "category" | "level" | null
  >(null);
  const [generationError, setGenerationError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGenerationError(null);

    try {
      const results = await generateQuestions(
        aiTopic || "General Practice",
        aiCategory,
        aiLevel,
        aiCount,
      );

      const newQuestions: Question[] = results.map((q, i) => ({
        id: `ai_gen_${Date.now()}_${i}`,
        category: aiCategory as any,
        level: aiLevel,
        question: q.question || "Error generating question text",
        options: q.options || ["A", "B", "C", "D"],
        correctAnswer: q.correctAnswer || 0,
        explanation: q.explanation || "No explanation provided.",
      }));

      setGeneratedQuestions(newQuestions);
    } catch (error: any) {
      console.error("Failed to generate questions:", error);
      setGenerationError(
        error.message || "An unknown error occurred while contacting the AI.",
      );
      // Fallback to mock if API fails (optional, but good for demo resilience)
      // For now, we just show the error.
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToBank = async () => {
    if (!db) {
      alert("Database connection not available. (Check firebase.ts)");
      return;
    }

    const confirmSave = window.confirm(
      `Are you sure you want to save ${generatedQuestions.length} questions to the database?`,
    );
    if (!confirmSave) return;

    try {
      const questionsCollection = collection(db, "questions");
      let savedCount = 0;

      for (const q of generatedQuestions) {
        const { id, ...questionData } = q;
        await addDoc(questionsCollection, {
          ...questionData,
          createdAt: new Date().toISOString(),
          source: "AI_GENERATOR",
          isVerified: false, // Flag for review
        });
        savedCount++;
      }

      alert(
        `Successfully saved ${savedCount} questions to the Cloud Database!`,
      );
      setGeneratedQuestions([]); // Clear after save
      if (onRefresh) onRefresh();
    } catch (error: any) {
      console.error("Error saving questions:", error);
      alert(`Failed to save questions: ${error.message}`);
    }
  };

  const handleUploadLocalQuestions = async () => {
    if (!db) {
      alert("Database connection not available.");
      return;
    }

    const confirmUpload = window.confirm(
      `Are you sure you want to upload all ${CSE_QUESTIONS.length} local questions to the Cloud Database? Existing questions with the same ID will be updated.`,
    );
    if (!confirmUpload) return;

    try {
      let uploadedCount = 0;

      for (const q of CSE_QUESTIONS) {
        // Use setDoc with q.id to preserve ID and prevent duplicates
        const docRef = doc(db, "questions", q.id);
        // Remove id from data payload since it's the doc ID
        const { id, ...data } = q;
        await setDoc(
          docRef,
          {
            ...data,
            uploadedAt: new Date().toISOString(),
            source: "LOCAL_UPLOAD",
            isVerified: true, // Assume local questions are verified
          },
          { merge: true },
        );
        uploadedCount++;
      }

      alert(`Successfully uploaded ${uploadedCount} questions to Firestore!`);
      if (onRefresh) onRefresh();
    } catch (error: any) {
      console.error("Error uploading questions:", error);
      alert(`Failed to upload questions: ${error.message}`);
    }
  };

  // Filter questions
  const filteredQuestions = allQuestions.filter((q) => {
    const matchesSearch = q.question
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "All" || q.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const paginatedQuestions = filteredQuestions.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );
  const totalPages = Math.ceil(filteredQuestions.length / ITEMS_PER_PAGE);

  const handleSaveQuestion = async () => {
    if (!db) return;
    if (
      !questionForm.question ||
      !questionForm.options?.every((o) => o.trim())
    ) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const id = editingQuestion ? editingQuestion.id : `manual_${Date.now()}`;
      const docRef = doc(db, "questions", id);

      const questionData = {
        ...questionForm,
        id,
        source: "MANUAL_ADMIN",
        updatedAt: new Date().toISOString(),
        isVerified: true,
      };

      await setDoc(docRef, questionData, { merge: true });

      alert(editingQuestion ? "Question updated!" : "Question created!");
      if (onRefresh) onRefresh();

      setIsQuestionModalOpen(false);
      setEditingQuestion(null);
      setQuestionForm({
        question: "",
        imageUrl: "",
        category: "General Info",
        level: "Both",
        options: ["", "", "", ""],
        correctAnswer: 0,
        explanation: "",
      });
    } catch (e: any) {
      console.error("Error saving question:", e);
      alert("Failed to save: " + e.message);
    }
  };

  const handleDeleteQuestion = async (id: string) => {
    if (
      !db ||
      !window.confirm(
        "Are you sure you want to delete this question? If it's a local question, it might reappear if not permanently removed from code.",
      )
    )
      return;

    try {
      await deleteDoc(doc(db, "questions", id));
      alert("Question deleted from Cloud.");
      if (onRefresh) onRefresh();
      // Note: If it exists in local CSE_QUESTIONS, it will reappear unless we handle exclusion.
      // For now, we assume Admin mainly manages Cloud questions or Overrides.
    } catch (e: any) {
      alert("Failed to delete: " + e.message);
    }
  };

  const openEditModal = (q: Question) => {
    setEditingQuestion(q);
    setQuestionForm({ ...q });
    setIsQuestionModalOpen(true);
  };

  return (
    <div className="animate-fade-in pb-10">
      {/* Modern Header */}
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            Admin Portal
          </h1>
          <p className="text-slate-500 mt-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            System Overview & Content Management
          </p>
        </div>
        <button
          className="btn btn-outline flex items-center gap-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all group"
          onClick={onBack}
        >
          <span className="group-hover:-translate-x-1 transition-transform">
            ←
          </span>
          Exit to App
        </button>
      </header>

      {/* Modern Tabs */}
      <div className="flex overflow-x-auto pb-4 mb-6 gap-3 no-scrollbar border-b border-slate-200 mask-linear-fade">
        {[
          {
            id: "DASHBOARD",
            label: "Dashboard",
            icon: <LayoutDashboard size={18} />,
          },
          {
            id: "QUESTIONS",
            label: `Questions`,
            icon: <FileQuestion size={18} />,
          },
          { id: "USERS", label: "Users", icon: <Users size={18} /> },
          {
            id: "TRANSACTIONS",
            label: "Sales",
            icon: <DollarSign size={18} />,
          },
          {
            id: "ANNOUNCEMENTS",
            label: "Announcements",
            icon: <Megaphone size={18} />,
          },
          {
            id: "MESSAGES",
            label: "Messages",
            icon: <MessageSquare size={18} />,
          },
          {
            id: "AI_GENERATOR",
            label: "AI Generator",
            icon: <Sparkles size={18} />,
            special: true,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            className={`
                            whitespace-nowrap px-4 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2.5 border
                            ${
                              activeTab === tab.id
                                ? tab.special
                                  ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-lg shadow-indigo-200 scale-105"
                                  : "bg-slate-800 text-white border-slate-800 shadow-lg shadow-slate-200 scale-105"
                                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900"
                            }
                        `}
            onClick={() => setActiveTab(tab.id as any)}
          >
            <span>{tab.icon}</span>
            {tab.label}
            {tab.id === "QUESTIONS" && (
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${activeTab === tab.id ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"}`}
              >
                {allQuestions.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* DASHBOARD TAB */}
      {activeTab === "DASHBOARD" && (
        <div className="animate-fade-in space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Questions Stats */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-100 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <div className="text-2xl">📚</div>
                  </div>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full border border-blue-100">
                    CONTENT
                  </span>
                </div>
                <div className="stat-value text-4xl font-bold text-slate-800 mb-1 tracking-tight">
                  {CSE_QUESTIONS.length}
                </div>
                <span className="text-sm text-slate-500 font-medium">
                  Total Questions
                </span>
                <div className="mt-4 flex items-center gap-2 text-xs text-blue-600 bg-blue-50 w-fit px-3 py-1.5 rounded-full font-bold border border-blue-100">
                  <span>All Categories</span>
                </div>
              </div>
            </div>

            {/* Materials Stats */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-emerald-100 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <div className="text-2xl">💡</div>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
                    RESOURCES
                  </span>
                </div>
                <div className="stat-value text-4xl font-bold text-slate-800 mb-1 tracking-tight">
                  {STUDY_MATERIALS.length}
                </div>
                <span className="text-sm text-slate-500 font-medium">
                  Study Materials
                </span>
                <div className="mt-4 flex items-center gap-2 text-xs text-emerald-600 bg-emerald-50 w-fit px-3 py-1.5 rounded-full font-bold border border-emerald-100">
                  <span>Reviewer Topics</span>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-purple-100 rounded-xl text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <div className="text-2xl">⚡</div>
                  </div>
                  <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded-full border border-purple-100">
                    SYSTEM
                  </span>
                </div>

                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center p-2 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                    <span className="text-slate-600 text-sm flex items-center gap-2 font-medium">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                      Database
                    </span>
                    <span className="text-emerald-700 font-bold text-xs bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100">
                      Online
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                    <span className="text-slate-600 text-sm flex items-center gap-2 font-medium">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      Version
                    </span>
                    <span className="text-slate-700 font-mono text-xs bg-slate-100 px-2 py-1 rounded-md border border-slate-200">
                      v2.6.0
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                    <span className="text-slate-600 text-sm flex items-center gap-2 font-medium">
                      <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                      Environment
                    </span>
                    <span className="text-purple-700 font-bold text-xs bg-purple-50 px-2 py-1 rounded-md border border-purple-100">
                      Production
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QUESTIONS TAB */}
      {activeTab === "QUESTIONS" && (
        <div className="animate-fade-in space-y-8">
          {/* Header & Actions */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <div className="p-2 bg-linear-to-br from-blue-500 to-indigo-600 rounded-lg text-white shadow-lg shadow-blue-200">
                  <Edit size={24} />
                </div>
                Question Bank
              </h3>
              <p className="text-slate-500 mt-1 ml-12">
                Manage, edit, and organize exam questions.
              </p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <button
                className="btn bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800 shadow-sm flex items-center gap-2 flex-1 md:flex-none justify-center px-4 py-2.5 rounded-xl font-semibold transition-all"
                onClick={handleUploadLocalQuestions}
                title="Sync Local Questions"
              >
                <span className="text-lg">☁️</span>
                Sync Local
              </button>
              <button
                className="btn bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-200 flex items-center gap-2 flex-1 md:flex-none justify-center px-6 py-2.5 rounded-xl font-bold transition-all transform hover:-translate-y-0.5"
                onClick={() => {
                  setEditingQuestion(null);
                  setQuestionForm({
                    question: "",
                    category: "General Info",
                    level: "Both",
                    options: ["", "", "", ""],
                    correctAnswer: 0,
                    explanation: "",
                  });
                  setIsQuestionModalOpen(true);
                }}
              >
                <span className="text-lg">+</span>
                Add Question
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Layers size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">
                  {allQuestions.length}
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Total Questions
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <CheckCircle size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">
                  {allQuestions.filter((q) => q.isVerified).length}
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Verified
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                <Sparkles size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">
                  {
                    allQuestions.filter((q) => q.source === "AI_GENERATOR")
                      .length
                  }
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  AI Generated
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                <Edit size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">
                  {
                    allQuestions.filter((q) => q.source === "MANUAL_ADMIN")
                      .length
                  }
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Manually Added
                </div>
              </div>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-2">
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Search size={18} />
              </span>
              <input
                type="text"
                placeholder="Search by question text..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border-none bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 text-slate-700 transition-all placeholder:text-slate-400"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <div className="h-full w-px bg-slate-100 hidden md:block my-2"></div>
            <select
              className="w-full md:w-64 px-4 py-3 rounded-xl border-none bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 text-slate-700 font-medium cursor-pointer transition-all appearance-none"
              value={filterCategory}
              onChange={(e) => {
                setFilterCategory(e.target.value);
                setPage(1);
              }}
              style={{ backgroundImage: "none" }}
            >
              <option value="All">All Categories</option>
              <option value="Numerical">Numerical Reasoning</option>
              <option value="Verbal">Verbal Reasoning</option>
              <option value="Analytical">Analytical Ability</option>
              <option value="General Info">General Information</option>
              <option value="Clerical Ability">Clerical Ability</option>
            </select>
          </div>

          {/* Questions Table */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead className="bg-slate-50/80 border-b border-slate-200 backdrop-blur-sm">
                  <tr>
                    <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider w-16">
                      #
                    </th>
                    <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider w-40">
                      Category
                    </th>
                    <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Question & Answer
                    </th>
                    <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider w-32">
                      Details
                    </th>
                    <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider text-right w-32">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedQuestions.map((q, idx) => (
                    <tr
                      key={q.id}
                      className="hover:bg-slate-50/80 transition-colors group"
                    >
                      <td className="p-5 text-sm font-medium text-slate-400">
                        {(page - 1) * ITEMS_PER_PAGE + idx + 1}
                      </td>
                      <td className="p-5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border ${
                            q.category === "Numerical"
                              ? "bg-blue-50 text-blue-700 border-blue-100"
                              : q.category === "Verbal"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                                : q.category === "Analytical"
                                  ? "bg-purple-50 text-purple-700 border-purple-100"
                                  : q.category === "General Info"
                                    ? "bg-orange-50 text-orange-700 border-orange-100"
                                    : "bg-slate-100 text-slate-700 border-slate-200"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              q.category === "Numerical"
                                ? "bg-blue-500"
                                : q.category === "Verbal"
                                  ? "bg-emerald-500"
                                  : q.category === "Analytical"
                                    ? "bg-purple-500"
                                    : q.category === "General Info"
                                      ? "bg-orange-500"
                                      : "bg-slate-500"
                            }`}
                          ></span>
                          {q.category}
                        </span>
                      </td>
                      <td className="p-5 max-w-md">
                        <div
                          className="text-sm font-semibold text-slate-800 mb-2 line-clamp-2 leading-relaxed"
                          title={q.question}
                        >
                          {q.question}
                        </div>
                        <div className="flex items-start gap-2 text-xs text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-100">
                          <span className="font-bold text-emerald-600 shrink-0 flex items-center gap-1">
                            <CheckCircle size={12} />
                            Answer:
                          </span>
                          <span className="text-slate-700 font-medium">
                            {q.options[q.correctAnswer]}
                          </span>
                        </div>
                      </td>
                      <td className="p-5">
                        <div className="flex flex-col gap-2">
                          <span
                            className={`text-xs font-bold px-2 py-1 rounded-md w-fit border ${
                              q.level === "Professional"
                                ? "bg-indigo-50 text-indigo-700 border-indigo-100"
                                : q.level === "Sub-Professional"
                                  ? "bg-pink-50 text-pink-700 border-pink-100"
                                  : "bg-slate-100 text-slate-600 border-slate-200"
                            }`}
                          >
                            {q.level}
                          </span>
                          {q.source === "AI_GENERATOR" && (
                            <span className="text-[10px] flex items-center gap-1 text-purple-600 font-medium bg-purple-50 px-2 py-0.5 rounded-full w-fit">
                              <Sparkles size={10} /> AI Gen
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-5 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            className="p-2 text-blue-600 hover:bg-blue-50 hover:scale-110 rounded-lg transition-all border border-transparent hover:border-blue-100 shadow-sm"
                            onClick={() => openEditModal(q)}
                            title="Edit Question"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            className="p-2 text-red-600 hover:bg-red-50 hover:scale-110 rounded-lg transition-all border border-transparent hover:border-red-100 shadow-sm"
                            onClick={() => handleDeleteQuestion(q.id)}
                            title="Delete Question"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {paginatedQuestions.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-12 text-center">
                        <div className="flex flex-col items-center justify-center gap-4">
                          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center shadow-inner">
                            <Search size={32} className="text-slate-300" />
                          </div>
                          <div>
                            <h5 className="font-semibold text-slate-600">
                              No questions found
                            </h5>
                            <p className="text-sm text-slate-400 mt-1">
                              Try adjusting your search or filters.
                            </p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-bold text-slate-800">
                  {(page - 1) * ITEMS_PER_PAGE + 1}
                </span>{" "}
                to{" "}
                <span className="font-bold text-slate-800">
                  {Math.min(page * ITEMS_PER_PAGE, filteredQuestions.length)}
                </span>{" "}
                of{" "}
                <span className="font-bold text-slate-800">
                  {filteredQuestions.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 transition-colors"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ArrowLeft size={16} />
                </button>
                <span className="text-sm font-bold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  {page} / {totalPages}
                </span>
                <button
                  className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 transition-colors"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  <ArrowLeft size={16} className="rotate-180" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* USERS TAB */}
      {activeTab === "USERS" && (
        <div className="animate-fade-in space-y-8">
          {/* Header & Actions */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <div className="p-2 bg-linear-to-br from-purple-500 to-fuchsia-600 rounded-lg text-white shadow-lg shadow-purple-200">
                  <Users size={24} />
                </div>
                User Management
              </h3>
              <p className="text-slate-500 mt-1 ml-12">
                Monitor user growth and manage access privileges.
              </p>
            </div>
            <button
              className="btn bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800 shadow-sm flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all"
              onClick={() => {
                const exportData = users.map((u) => ({
                  Name: u.displayName || "Anonymous",
                  Email: u.email,
                  LastLogin: u.lastLogin
                    ? new Date(u.lastLogin).toLocaleString()
                    : "N/A",
                  Role: u.isAdmin ? "Admin" : u.isPremium ? "Premium" : "Free",
                }));
                downloadCSV(
                  exportData,
                  `users_export_${new Date().toISOString().slice(0, 10)}.csv`,
                );
              }}
            >
              <Download size={18} />
              Export CSV
            </button>
          </div>

          {/* User Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                <Users size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">
                  {users.length}
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Total Registered
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <CheckCircle size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">
                  {users.filter((u) => u.isPremium).length}
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Premium Members
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Shield size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">
                  {users.filter((u) => u.isAdmin).length}
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Administrators
                </div>
              </div>
            </div>
          </div>

          {isLoadingData ? (
            <div className="flex justify-center items-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <div className="flex flex-col items-center gap-3">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600"></div>
                <span className="text-slate-500 font-medium animate-pulse">
                  Loading user database...
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[900px]">
                  <thead className="bg-slate-50/80 border-b border-slate-200 backdrop-blur-sm">
                    <tr>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        User Profile
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Contact Info
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Last Active
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Account Status
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                        Access Control
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users.map((u, i) => (
                      <tr
                        key={u.id || i}
                        className="hover:bg-slate-50/80 transition-colors group"
                      >
                        <td className="p-5">
                          <div className="flex items-center gap-4">
                            {u.photoURL ? (
                              <img
                                src={u.photoURL}
                                alt=""
                                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-full bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-500 font-bold border-2 border-white shadow-sm">
                                {(u.displayName?.[0] || "U").toUpperCase()}
                              </div>
                            )}
                            <div>
                              <div className="text-sm font-bold text-slate-800">
                                {u.displayName || "Anonymous User"}
                              </div>
                              <div className="text-xs text-slate-400 font-mono">
                                ID: {u.id?.slice(0, 8)}...
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-5">
                          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                            <div className="p-1.5 bg-slate-100 rounded-full text-slate-400">
                              <Mail size={12} />
                            </div>
                            {u.email}
                          </div>
                        </td>
                        <td className="p-5">
                          <div className="text-sm text-slate-700 font-medium">
                            {u.lastLogin
                              ? new Date(u.lastLogin).toLocaleDateString()
                              : "N/A"}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            {u.lastLogin
                              ? new Date(u.lastLogin).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })
                              : "Never"}
                          </div>
                        </td>
                        <td className="p-5">
                          {u.isAdmin ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-100 shadow-sm">
                              <Shield size={12} /> Admin
                            </span>
                          ) : u.isPremium ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm">
                              <CheckCircle size={12} /> Premium
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                              Free Plan
                            </span>
                          )}
                        </td>
                        <td className="p-5 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-sm ${
                                u.isPremium
                                  ? "bg-white text-orange-600 border-orange-100 hover:bg-orange-50 hover:border-orange-200"
                                  : "bg-white text-emerald-600 border-emerald-100 hover:bg-emerald-50 hover:border-emerald-200"
                              }`}
                              onClick={() =>
                                handleTogglePremium(u.id, u.isPremium || false)
                              }
                            >
                              {u.isPremium ? "Revoke Premium" : "Grant Premium"}
                            </button>
                            <button
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-sm ${
                                u.isAdmin
                                  ? "bg-white text-red-600 border-red-100 hover:bg-red-50 hover:border-red-200"
                                  : "bg-white text-purple-600 border-purple-100 hover:bg-purple-50 hover:border-purple-200"
                              }`}
                              onClick={() =>
                                handleToggleAdmin(u.id, u.isAdmin || false)
                              }
                            >
                              {u.isAdmin ? "Revoke Admin" : "Grant Admin"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TRANSACTIONS TAB */}
      {activeTab === "TRANSACTIONS" && (
        <div className="animate-fade-in space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <div className="p-2 bg-linear-to-br from-blue-500 to-indigo-600 rounded-lg text-white shadow-lg shadow-blue-200">
                  <TrendingUp size={24} />
                </div>
                Sales & Revenue
              </h3>
              <p className="text-slate-500 mt-1 ml-12">
                Monitor real-time revenue and transaction history.
              </p>
            </div>
            <button
              className="btn btn-outline flex items-center gap-2 hover:bg-slate-50 transition-colors group"
              onClick={() => {
                const exportData = transactions.map((t) => ({
                  Date: new Date(t.timestamp).toLocaleString(),
                  User: t.userName || "Unknown",
                  Email: t.userEmail || "N/A",
                  Plan: t.plan,
                  Amount: t.amount / 100,
                  Method: "PayMongo",
                }));
                downloadCSV(
                  exportData,
                  `sales_export_${new Date().toISOString().slice(0, 10)}.csv`,
                );
              }}
            >
              <Download
                size={18}
                className="group-hover:translate-y-0.5 transition-transform"
              />
              Export Report
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
              <div className="absolute right-0 top-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-100 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <DollarSign size={24} />
                  </div>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full border border-blue-100">
                    TODAY
                  </span>
                </div>
                <div className="stat-value text-4xl font-bold text-slate-800 mb-1 tracking-tight">
                  ₱
                  {(
                    transactions
                      .filter(
                        (t) =>
                          new Date(t.timestamp).toDateString() ===
                          new Date().toDateString(),
                      )
                      .reduce((acc, t) => acc + (t.amount || 0), 0) / 100
                  ).toLocaleString()}
                </div>
                <span className="text-sm text-slate-500 font-medium flex items-center gap-1">
                  Daily Revenue
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
              <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-indigo-100 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Calendar size={24} />
                  </div>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full border border-indigo-100">
                    THIS MONTH
                  </span>
                </div>
                <div className="stat-value text-4xl font-bold text-slate-800 mb-1 tracking-tight">
                  ₱
                  {(
                    transactions
                      .filter(
                        (t) =>
                          new Date(t.timestamp).getMonth() ===
                          new Date().getMonth(),
                      )
                      .reduce((acc, t) => acc + (t.amount || 0), 0) / 100
                  ).toLocaleString()}
                </div>
                <span className="text-sm text-slate-500 font-medium flex items-center gap-1">
                  Monthly Revenue
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
              <div className="absolute right-0 top-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-emerald-100 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <CreditCard size={24} />
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
                    ALL TIME
                  </span>
                </div>
                <div className="stat-value text-4xl font-bold text-slate-800 mb-1 tracking-tight">
                  ₱
                  {(
                    transactions.reduce((acc, t) => acc + (t.amount || 0), 0) /
                    100
                  ).toLocaleString()}
                </div>
                <span className="text-sm text-slate-500 font-medium flex items-center gap-1">
                  Total Revenue
                </span>
              </div>
            </div>
          </div>

          {isLoadingData ? (
            <div className="flex flex-col justify-center items-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4"></div>
              <span className="text-slate-500 font-medium">
                Loading sales data...
              </span>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h4 className="font-bold text-slate-800">
                  Recent Transactions
                </h4>
                <div className="text-xs text-slate-500 font-medium bg-white px-3 py-1 rounded-full border border-slate-200">
                  {transactions.length} records found
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead className="bg-slate-50/80 border-b border-slate-200">
                    <tr>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Date & Time
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Plan Details
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {transactions.map((t, i) => (
                      <tr
                        key={t.id || i}
                        className="hover:bg-slate-50/80 transition-colors group"
                      >
                        <td className="p-5">
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold text-slate-700">
                              {new Date(t.timestamp).toLocaleDateString(
                                undefined,
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                },
                              )}
                            </span>
                            <span className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                              <Clock size={10} />
                              {new Date(t.timestamp).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </td>
                        <td className="p-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-100 to-indigo-100 text-blue-600 flex items-center justify-center font-bold text-sm border border-white shadow-sm">
                              {(t.userName?.[0] || "U").toUpperCase()}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-slate-800 whitespace-nowrap">
                                {t.userName || "Unknown User"}
                              </div>
                              <div className="text-xs text-slate-500 flex items-center gap-1">
                                <Mail size={10} />
                                {t.userEmail}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                              t.plan === "LIFETIME"
                                ? "bg-purple-50 text-purple-700 border-purple-100"
                                : "bg-blue-50 text-blue-700 border-blue-100"
                            }`}
                          >
                            {t.plan === "LIFETIME" ? (
                              <CreditCard size={12} />
                            ) : (
                              <Calendar size={12} />
                            )}
                            {t.plan === "LIFETIME"
                              ? "Lifetime Access"
                              : "Weekly Plan"}
                          </span>
                        </td>
                        <td className="p-5">
                          <span className="text-sm font-bold text-slate-800 bg-slate-100 px-2 py-1 rounded-md">
                            ₱{(t.amount / 100).toFixed(2)}
                          </span>
                        </td>
                        <td className="p-5">
                          {t.status === "pending" ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
                              <Clock size={12} />
                              Pending
                            </span>
                          ) : t.status === "rejected" ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-100">
                              <XCircle size={12} />
                              Rejected
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                              <CheckCircle size={12} />
                              Paid
                            </span>
                          )}
                          <div className="text-[10px] text-slate-400 mt-1 pl-2">
                            {t.method || "via PayMongo"}
                          </div>
                          {t.referenceNumber && (
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5 pl-2">
                              Ref: {t.referenceNumber}
                            </div>
                          )}
                        </td>
                        <td className="p-5 text-right">
                          {t.status === "pending" && (
                            <div className="flex justify-end gap-2">
                              <button
                                className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 border border-emerald-200 transition-colors"
                                title="Approve Payment"
                                onClick={() => handleApprovePayment(t)}
                              >
                                <CheckCircle size={16} />
                              </button>
                              <button
                                className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 border border-red-200 transition-colors"
                                title="Reject Payment"
                                onClick={() => handleRejectPayment(t)}
                              >
                                <XCircle size={16} />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                    {transactions.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="p-12 text-center text-slate-400"
                        >
                          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                            <DollarSign size={24} className="opacity-50" />
                          </div>
                          <p>No transaction history found.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* USERS TAB */}
      {activeTab === "USERS" && (
        <div className="animate-fade-in space-y-8">
          {/* User Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-linear-to-br from-indigo-500 to-indigo-600 p-6 rounded-2xl text-white shadow-lg shadow-indigo-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 opacity-90">
                  <Users size={20} />
                  <span className="font-medium text-sm">Total Users</span>
                </div>
                <div className="text-4xl font-bold tracking-tight">
                  {users.length}
                </div>
                <div className="mt-2 text-xs font-medium bg-white/20 w-fit px-2 py-1 rounded-lg backdrop-blur-sm">
                  Registered Accounts
                </div>
              </div>
            </div>

            <div className="bg-linear-to-br from-purple-500 to-pink-600 p-6 rounded-2xl text-white shadow-lg shadow-purple-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 opacity-90">
                  <Shield size={20} />
                  <span className="font-medium text-sm">Administrators</span>
                </div>
                <div className="text-4xl font-bold tracking-tight">
                  {users.filter((u) => u.isAdmin).length}
                </div>
                <div className="mt-2 text-xs font-medium bg-white/20 w-fit px-2 py-1 rounded-lg backdrop-blur-sm">
                  System Access
                </div>
              </div>
            </div>

            <div className="bg-linear-to-br from-emerald-500 to-teal-600 p-6 rounded-2xl text-white shadow-lg shadow-emerald-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 opacity-90">
                  <Clock size={20} />
                  <span className="font-medium text-sm">Active Today</span>
                </div>
                <div className="text-4xl font-bold tracking-tight">
                  {
                    users.filter(
                      (u) =>
                        u.lastLogin &&
                        new Date(u.lastLogin).toDateString() ===
                          new Date().toDateString(),
                    ).length
                  }
                </div>
                <div className="mt-2 text-xs font-medium bg-white/20 w-fit px-2 py-1 rounded-lg backdrop-blur-sm">
                  Daily Engagement
                </div>
              </div>
            </div>
          </div>

          {/* Users List */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50/50">
              <div>
                <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">
                  <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                    <Users size={20} />
                  </div>
                  User Directory
                </h3>
                <p className="text-slate-500 text-sm mt-1 ml-11">
                  Manage user accounts and permissions
                </p>
              </div>
              <div className="relative w-full md:w-72 group">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  className="pl-10 pr-4 py-2.5 w-full rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all bg-white"
                />
              </div>
            </div>

            {isLoadingData ? (
              <div className="p-20 text-center">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                <p className="text-slate-500 font-medium">
                  Loading directory...
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead className="bg-slate-50/80 border-b border-slate-200 backdrop-blur-sm">
                    <tr>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider pl-8">
                        User Profile
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Role & Access
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Last Activity
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider text-right pr-8">
                        Management
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users.map((u) => (
                      <tr
                        key={u.id}
                        className="hover:bg-slate-50/80 transition-colors group"
                      >
                        <td className="p-5 pl-8">
                          <div className="flex items-center gap-4">
                            <div className="relative">
                              <div className="w-12 h-12 rounded-full bg-linear-to-br from-indigo-100 to-purple-100 text-indigo-600 flex items-center justify-center font-bold text-lg border-2 border-white shadow-sm group-hover:scale-110 transition-transform duration-300">
                                {(
                                  u.displayName?.[0] ||
                                  u.email?.[0] ||
                                  "U"
                                ).toUpperCase()}
                              </div>
                              {u.isAdmin && (
                                <div
                                  className="absolute -bottom-1 -right-1 bg-purple-500 text-white p-1 rounded-full border-2 border-white"
                                  title="Admin"
                                >
                                  <Shield size={10} fill="currentColor" />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="font-bold text-slate-800 text-sm mb-0.5">
                                {u.displayName || "Unknown User"}
                              </div>
                              <div className="text-xs text-slate-500 flex items-center gap-1.5 bg-slate-100 w-fit px-2 py-0.5 rounded-full">
                                <Mail size={10} />
                                {u.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-5">
                          {u.isAdmin ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-100 shadow-sm shadow-purple-100">
                              <Shield size={12} />
                              Administrator
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                              <User size={12} />
                              Standard User
                            </span>
                          )}
                        </td>
                        <td className="p-5">
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold text-slate-700">
                              {u.lastLogin
                                ? new Date(u.lastLogin).toLocaleDateString(
                                    undefined,
                                    {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    },
                                  )
                                : "Never"}
                            </span>
                            <span className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                              <Clock size={10} />
                              {u.lastLogin
                                ? new Date(u.lastLogin).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })
                                : "-"}
                            </span>
                          </div>
                        </td>
                        <td className="p-5 pr-8 text-right">
                          <button
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all transform active:scale-95 border shadow-sm ${
                              u.isAdmin
                                ? "bg-white text-red-600 border-red-100 hover:bg-red-50 hover:border-red-200 hover:shadow-red-100"
                                : "bg-white text-indigo-600 border-indigo-100 hover:bg-indigo-50 hover:border-indigo-200 hover:shadow-indigo-100"
                            }`}
                            onClick={() =>
                              handleToggleAdmin(u.id, u.isAdmin || false)
                            }
                          >
                            {u.isAdmin ? (
                              <>
                                <UserMinus size={14} />
                                Revoke Admin
                              </>
                            ) : (
                              <>
                                <UserPlus size={14} />
                                Grant Admin
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    ))}
                    {users.length === 0 && (
                      <tr>
                        <td colSpan={4} className="p-12 text-center">
                          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100 shadow-inner">
                            <Users size={32} className="text-slate-300" />
                          </div>
                          <h5 className="text-slate-600 font-bold mb-1">
                            No Users Found
                          </h5>
                          <p className="text-slate-400 text-sm">
                            The user directory is currently empty.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TRANSACTIONS TAB */}
      {activeTab === "TRANSACTIONS" && (
        <div className="animate-fade-in space-y-6">
          {/* Revenue Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-linear-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white shadow-lg shadow-blue-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 opacity-90">
                  <DollarSign size={20} />
                  <span className="font-medium text-sm">Today's Revenue</span>
                </div>
                <div className="text-4xl font-bold tracking-tight">
                  ₱
                  {(
                    transactions
                      .filter(
                        (t) =>
                          new Date(t.timestamp).toDateString() ===
                          new Date().toDateString(),
                      )
                      .reduce((acc, t) => acc + (t.amount || 0), 0) / 100
                  ).toLocaleString()}
                </div>
                <div className="mt-2 text-xs font-medium bg-white/20 w-fit px-2 py-1 rounded-lg backdrop-blur-sm">
                  {
                    transactions.filter(
                      (t) =>
                        new Date(t.timestamp).toDateString() ===
                        new Date().toDateString(),
                    ).length
                  }{" "}
                  transactions
                </div>
              </div>
            </div>
            <div className="bg-linear-to-br from-indigo-500 to-indigo-600 p-6 rounded-2xl text-white shadow-lg shadow-indigo-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 opacity-90">
                  <Calendar size={20} />
                  <span className="font-medium text-sm">Monthly Revenue</span>
                </div>
                <div className="text-4xl font-bold tracking-tight">
                  ₱
                  {(
                    transactions
                      .filter(
                        (t) =>
                          new Date(t.timestamp).getMonth() ===
                          new Date().getMonth(),
                      )
                      .reduce((acc, t) => acc + (t.amount || 0), 0) / 100
                  ).toLocaleString()}
                </div>
                <div className="mt-2 text-xs font-medium bg-white/20 w-fit px-2 py-1 rounded-lg backdrop-blur-sm">
                  Current Month
                </div>
              </div>
            </div>
            <div className="bg-linear-to-br from-emerald-500 to-emerald-600 p-6 rounded-2xl text-white shadow-lg shadow-emerald-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 opacity-90">
                  <CreditCard size={20} />
                  <span className="font-medium text-sm">Total Revenue</span>
                </div>
                <div className="text-4xl font-bold tracking-tight">
                  ₱
                  {(
                    transactions.reduce((acc, t) => acc + (t.amount || 0), 0) /
                    100
                  ).toLocaleString()}
                </div>
                <div className="mt-2 text-xs font-medium bg-white/20 w-fit px-2 py-1 rounded-lg backdrop-blur-sm">
                  Lifetime Earnings
                </div>
              </div>
            </div>
          </div>

          {/* Transactions Table */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50/50">
              <div>
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <div className="p-2 bg-linear-to-br from-emerald-500 to-teal-500 rounded-lg text-white shadow-md shadow-emerald-200">
                    <CreditCard size={20} />
                  </div>
                  Transaction History
                </h3>
                <p className="text-sm text-slate-500 mt-1 ml-11">
                  Real-time payment records from PayMongo
                </p>
              </div>
              <button
                className="btn bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800 shadow-sm flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all text-sm"
                onClick={() =>
                  downloadCSV(
                    transactions,
                    `transactions_${new Date().toISOString().split("T")[0]}.csv`,
                  )
                }
              >
                <Download size={16} />
                Export CSV
              </button>
            </div>
            {isLoadingData ? (
              <div className="p-20 text-center">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-slate-200 border-t-emerald-600 mx-auto mb-4"></div>
                <p className="text-slate-500 font-medium">
                  Loading transactions...
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead className="bg-slate-50/80 border-b border-slate-200">
                    <tr>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Date & Time
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Plan
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {transactions.map((t, i) => (
                      <tr
                        key={t.id || i}
                        className="hover:bg-slate-50/50 transition-colors group"
                      >
                        <td className="p-5">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-700 text-sm">
                              {new Date(t.timestamp).toLocaleDateString(
                                undefined,
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                },
                              )}
                            </span>
                            <span className="text-xs text-slate-400 flex items-center gap-1.5 mt-1 font-medium">
                              <Clock size={11} />
                              {new Date(t.timestamp).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </td>
                        <td className="p-5">
                          <div className="flex items-center gap-3.5">
                            <div className="w-9 h-9 rounded-full bg-linear-to-br from-blue-100 to-indigo-100 text-blue-600 flex items-center justify-center text-xs font-bold border-2 border-white shadow-sm group-hover:scale-110 transition-transform">
                              {(t.userName?.[0] || "U").toUpperCase()}
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-800">
                                {t.userName || "Unknown"}
                              </div>
                              <div className="text-xs text-slate-500 font-medium">
                                {t.userEmail}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-sm ${
                              t.plan === "LIFETIME"
                                ? "bg-purple-50 text-purple-700 border-purple-100 ring-1 ring-purple-500/10"
                                : "bg-blue-50 text-blue-700 border-blue-100 ring-1 ring-blue-500/10"
                            }`}
                          >
                            {t.plan === "LIFETIME" ? (
                              <Sparkles size={11} />
                            ) : (
                              <Calendar size={11} />
                            )}
                            {t.plan === "LIFETIME" ? "Lifetime" : "Weekly"}
                          </span>
                        </td>
                        <td className="p-5">
                          <span className="font-mono text-sm font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded-md border border-slate-200">
                            ₱{(t.amount / 100).toFixed(2)}
                          </span>
                        </td>
                        <td className="p-5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 ring-1 ring-emerald-500/10">
                            <CheckCircle size={11} /> Paid
                          </span>
                        </td>
                      </tr>
                    ))}
                    {transactions.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-12 text-center">
                          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100 shadow-inner">
                            <CreditCard size={32} className="text-slate-300" />
                          </div>
                          <h5 className="text-slate-600 font-bold mb-1">
                            No Transactions Yet
                          </h5>
                          <p className="text-slate-400 text-sm">
                            Sales records will appear here once processed.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ANNOUNCEMENTS TAB */}
      {activeTab === "ANNOUNCEMENTS" && (
        <div className="animate-fade-in space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <div className="p-2 bg-linear-to-br from-orange-500 to-red-500 rounded-lg text-white shadow-lg shadow-orange-200">
                  <Megaphone size={24} />
                </div>
                System Broadcasts
              </h3>
              <p className="text-slate-500 mt-1 ml-12">
                Manage and broadcast important updates to all users.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Create Announcement Form */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-fit relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 pointer-events-none"></div>

              <h4 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2 relative z-10">
                <span className="bg-blue-50 p-1.5 rounded-lg text-blue-600">
                  <Edit size={18} />
                </span>
                Compose Announcement
              </h4>

              <div className="space-y-5 relative z-10">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Headline
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-slate-50 focus:bg-white"
                    placeholder="e.g., Scheduled Maintenance Update"
                    value={announcementForm.title}
                    onChange={(e) =>
                      setAnnouncementForm({
                        ...announcementForm,
                        title: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Message Content
                  </label>
                  <textarea
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-slate-50 focus:bg-white min-h-[140px] resize-none"
                    placeholder="Type your announcement details here..."
                    value={announcementForm.message}
                    onChange={(e) =>
                      setAnnouncementForm({
                        ...announcementForm,
                        message: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Alert Level
                    </label>
                    <div className="relative">
                      <select
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-slate-50 focus:bg-white appearance-none cursor-pointer"
                        value={announcementForm.type}
                        onChange={(e) =>
                          setAnnouncementForm({
                            ...announcementForm,
                            type: e.target.value,
                          })
                        }
                      >
                        <option value="info">🔵 Information</option>
                        <option value="success">
                          🟢 Success / New Feature
                        </option>
                        <option value="warning">🟡 Warning / Alert</option>
                        <option value="danger">🔴 Critical / Outage</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-end">
                    <button
                      className="btn w-full py-3 font-bold bg-linear-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg shadow-orange-200 transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2 rounded-xl"
                      onClick={handleCreateAnnouncement}
                    >
                      <Megaphone size={18} />
                      Publish Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Announcements List */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-fit">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <span className="bg-emerald-50 p-1.5 rounded-lg text-emerald-600">
                    <CheckCircle size={18} />
                  </span>
                  Active Feed
                </h4>
                <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-full border border-slate-200">
                  {announcements.length} Live
                </span>
              </div>

              {isLoadingData ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                </div>
              ) : (
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {announcements.map((ann) => (
                    <div
                      key={ann.id}
                      className={`p-5 rounded-xl border relative group transition-all hover:shadow-lg hover:-translate-y-1 ${
                        ann.type === "info"
                          ? "bg-blue-50/50 border-blue-200 shadow-blue-100"
                          : ann.type === "success"
                            ? "bg-emerald-50/50 border-emerald-200 shadow-emerald-100"
                            : ann.type === "warning"
                              ? "bg-amber-50/50 border-amber-200 shadow-amber-100"
                              : "bg-red-50/50 border-red-200 shadow-red-100"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span
                              className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 ${
                                ann.type === "info"
                                  ? "bg-blue-100 text-blue-700"
                                  : ann.type === "success"
                                    ? "bg-emerald-100 text-emerald-700"
                                    : ann.type === "warning"
                                      ? "bg-amber-100 text-amber-700"
                                      : "bg-red-100 text-red-700"
                              }`}
                            >
                              {ann.type === "info" && <Megaphone size={10} />}
                              {ann.type === "success" && (
                                <CheckCircle size={10} />
                              )}
                              {ann.type === "warning" && (
                                <Lightbulb size={10} />
                              )}
                              {ann.type === "danger" && <XCircle size={10} />}
                              {ann.type}
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1 bg-white/50 px-2 py-1 rounded-full border border-slate-100">
                              <Clock size={10} />
                              {new Date(ann.createdAt).toLocaleDateString()}
                            </span>
                          </div>

                          <h5
                            className={`font-bold mb-1.5 text-base ${
                              ann.type === "info"
                                ? "text-blue-900"
                                : ann.type === "success"
                                  ? "text-emerald-900"
                                  : ann.type === "warning"
                                    ? "text-amber-900"
                                    : "text-red-900"
                            }`}
                          >
                            {ann.title}
                          </h5>
                          <p className="text-sm text-slate-600 leading-relaxed bg-white/40 p-3 rounded-lg border border-white/50">
                            {ann.message}
                          </p>
                        </div>
                        <button
                          className="p-2 rounded-xl bg-white shadow-sm border border-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all opacity-0 group-hover:opacity-100"
                          onClick={() => handleDeleteAnnouncement(ann.id)}
                          title="Delete Announcement"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {announcements.length === 0 && (
                    <div className="text-center py-12 px-6 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-slate-100">
                        <Megaphone size={32} className="text-slate-300" />
                      </div>
                      <h5 className="font-semibold text-slate-600 mb-1">
                        No Announcements
                      </h5>
                      <p className="text-sm text-slate-400">
                        The broadcast feed is currently empty.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MESSAGES TAB */}
      {activeTab === "MESSAGES" && (
        <div className="animate-fade-in h-[calc(100vh-220px)] bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row relative">
          {/* Sidebar: Thread List */}
          <div
            className={`w-full md:w-80 border-r border-slate-200 flex flex-col bg-slate-50 ${selectedChatUser ? "hidden md:flex" : "flex"}`}
          >
            <div className="p-4 border-b border-slate-200 bg-white">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <div className="p-1.5 bg-blue-100 text-blue-600 rounded-lg">
                  <MessageSquare size={18} />
                </div>
                Support Inbox
              </h3>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2">
              {chatThreads.length === 0 ? (
                <div className="p-8 text-center text-slate-400 flex flex-col items-center justify-center h-full">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm border border-slate-100">
                    <MessageSquare size={24} className="opacity-50" />
                  </div>
                  <p className="text-sm font-medium">No messages yet</p>
                  <p className="text-xs opacity-70 mt-1">
                    New support requests will appear here
                  </p>
                </div>
              ) : (
                chatThreads.map((thread) => (
                  <div
                    key={thread.id}
                    onClick={() => setSelectedChatUser(thread.id)}
                    className={`p-4 cursor-pointer rounded-xl transition-all border ${
                      selectedChatUser === thread.id
                        ? "bg-white border-blue-200 shadow-md shadow-blue-50 relative z-10"
                        : "bg-transparent border-transparent hover:bg-white hover:border-slate-200 hover:shadow-sm"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1.5">
                      <span
                        className={`font-bold text-sm truncate flex items-center gap-1.5 ${selectedChatUser === thread.id ? "text-blue-700" : "text-slate-700"}`}
                      >
                        {thread.unreadCount > 0 && (
                          <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        )}
                        {thread.userName || thread.userEmail || "Anonymous"}
                      </span>
                      {thread.lastUpdated && (
                        <span className="text-[10px] text-slate-400 whitespace-nowrap bg-slate-100 px-1.5 py-0.5 rounded-md">
                          {new Date(
                            thread.lastUpdated.toMillis(),
                          ).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      )}
                    </div>
                    <div
                      className={`text-xs truncate mb-2 ${selectedChatUser === thread.id ? "text-slate-600" : "text-slate-500"}`}
                    >
                      {thread.lastMessage || "No message"}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-full">
                        <Mail size={10} />
                        {thread.userEmail?.split("@")[0]}
                      </span>
                      {thread.unreadCount > 0 && (
                        <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm shadow-red-200">
                          {thread.unreadCount} new
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Main: Chat Window */}
          <div
            className={`flex-1 flex flex-col bg-slate-50/50 relative overflow-hidden ${!selectedChatUser ? "hidden md:flex" : "flex"}`}
          >
            {selectedChatUser ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-slate-200 bg-white/80 backdrop-blur-md flex items-center gap-3 shadow-sm z-10 sticky top-0">
                  <button
                    className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors"
                    onClick={() => setSelectedChatUser(null)}
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-blue-600 font-bold border border-white shadow-sm">
                    {(
                      chatThreads.find((t) => t.id === selectedChatUser)
                        ?.userName?.[0] || "U"
                    ).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm">
                      {chatThreads.find((t) => t.id === selectedChatUser)
                        ?.userName || "User"}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <Mail size={10} />
                      {
                        chatThreads.find((t) => t.id === selectedChatUser)
                          ?.userEmail
                      }
                    </p>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-slate-50/50">
                  {adminChatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "admin" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl shadow-sm relative group transition-all ${
                          msg.sender === "admin"
                            ? "bg-linear-to-br from-blue-600 to-indigo-600 text-white rounded-br-none shadow-blue-100"
                            : "bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-slate-100"
                        }`}
                      >
                        <div className="text-sm leading-relaxed">
                          {msg.text}
                        </div>
                        <div
                          className={`text-[10px] mt-1.5 flex items-center gap-1 opacity-70 ${
                            msg.sender === "admin"
                              ? "justify-end text-blue-100"
                              : "text-slate-400"
                          }`}
                        >
                          <Clock size={10} />
                          {new Date(msg.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                          {msg.sender === "admin" && <CheckCircle size={10} />}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div
                    ref={(el) => el?.scrollIntoView({ behavior: "smooth" })}
                  />
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-white border-t border-slate-200">
                  <div className="flex gap-2 items-center bg-slate-50 p-2 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
                    <input
                      type="text"
                      className="flex-1 px-4 py-2 bg-transparent border-none focus:outline-none text-sm text-slate-700 placeholder:text-slate-400"
                      placeholder="Type a reply..."
                      value={adminReply}
                      onChange={(e) => setAdminReply(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendReply()}
                    />
                    <button
                      className="p-2.5 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-200 hover:bg-blue-700 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                      onClick={handleSendReply}
                      disabled={!adminReply.trim()}
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-slate-200/[0.04] bg-position-[bottom_1px_center]"></div>
                <div className="w-24 h-24 bg-linear-to-br from-blue-50 to-indigo-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-white relative z-10">
                  <MessageSquare size={40} className="text-blue-200" />
                </div>
                <h3 className="text-lg font-bold text-slate-700 relative z-10">
                  Select a conversation
                </h3>
                <p className="text-sm max-w-xs text-center mt-2 text-slate-500 relative z-10">
                  Choose a user from the sidebar to view their messages and
                  reply.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* DICTIONARY TAB */}
      {activeTab === "DICTIONARY" && (
        <div className="animate-fade-in space-y-8">
          {/* Header & Actions */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <div className="p-2 bg-linear-to-br from-orange-500 to-amber-600 rounded-lg text-white shadow-lg shadow-orange-200">
                  <Book size={24} />
                </div>
                Dictionary Management
              </h3>
              <p className="text-slate-500 mt-1 ml-12">
                Manage vocabulary words for the dictionary feature.
              </p>
            </div>
            <button
              className="btn btn-primary flex items-center gap-2 shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-0.5 transition-all"
              onClick={() => {
                setEditingDictionaryItem(null);
                setDictionaryForm({
                  word: "",
                  definition: "",
                  partOfSpeech: "noun",
                  example: "",
                  synonyms: "",
                  antonyms: "",
                });
                setIsDictionaryModalOpen(true);
              }}
            >
              <PlusCircle size={20} />
              Add New Word
            </button>
          </div>

          {/* Dictionary Table */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="bg-slate-50/80 border-b border-slate-200 backdrop-blur-sm">
                  <tr>
                    <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Word
                    </th>
                    <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Definition
                    </th>
                    <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Part of Speech
                    </th>
                    <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dictionaryItems.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-12 text-center">
                        <div className="flex flex-col items-center justify-center gap-4">
                          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center shadow-inner">
                            <Book size={32} className="text-slate-300" />
                          </div>
                          <div>
                            <h5 className="font-semibold text-slate-600">
                              No words found
                            </h5>
                            <p className="text-sm text-slate-400 mt-1">
                              Start by adding a new word to the dictionary.
                            </p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    dictionaryItems.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/80 transition-colors group"
                      >
                        <td className="p-5">
                          <div className="font-bold text-slate-800 text-lg">
                            {item.word}
                          </div>
                        </td>
                        <td className="p-5">
                          <div className="text-sm text-slate-600 max-w-md line-clamp-2">
                            {item.definition}
                          </div>
                        </td>
                        <td className="p-5">
                          <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-bold uppercase">
                            {item.partOfSpeech}
                          </span>
                        </td>
                        <td className="p-5 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              className="p-2 text-blue-600 hover:bg-blue-50 hover:scale-110 rounded-lg transition-all border border-transparent hover:border-blue-100 shadow-sm"
                              onClick={() => openDictionaryEditModal(item)}
                              title="Edit Word"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              className="p-2 text-red-600 hover:bg-red-50 hover:scale-110 rounded-lg transition-all border border-transparent hover:border-red-100 shadow-sm"
                              onClick={() =>
                                handleDeleteDictionaryItem(item.id)
                              }
                              title="Delete Word"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* AI GENERATOR TAB */}
      {activeTab === "AI_GENERATOR" && (
        <div className="animate-fade-in space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden relative">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50 -mr-32 -mt-32 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-50 rounded-full blur-3xl opacity-50 -ml-32 -mb-32 pointer-events-none"></div>

            <div className="p-6 md:p-8 relative z-10">
              <div className="mb-8 text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center justify-center md:justify-start gap-3 mb-2">
                  <span className="p-2 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200">
                    <Sparkles size={24} />
                  </span>
                  AI Question Generator
                </h3>
                <p className="text-slate-500 max-w-2xl">
                  Harness the power of Artificial Intelligence to expand your
                  question bank instantly. Simply provide a topic and let the AI
                  craft high-quality questions for you.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Topic / Subject
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                        <Lightbulb size={18} />
                      </div>
                      <input
                        type="text"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-slate-50 focus:bg-white"
                        placeholder="e.g., PhilSys Law, Algebra, Philippine History"
                        value={aiTopic}
                        onChange={(e) => setAiTopic(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Category
                      </label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                          <Layers size={18} />
                        </div>
                        <select
                          className="w-full pl-10 pr-8 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-slate-50 focus:bg-white appearance-none cursor-pointer"
                          value={aiCategory}
                          onChange={(e) => setAiCategory(e.target.value)}
                        >
                          <option value="General Info">General Info</option>
                          <option value="Numerical">Numerical</option>
                          <option value="Verbal">Verbal</option>
                          <option value="Analytical">Analytical</option>
                          <option value="Clerical Ability">
                            Clerical Ability
                          </option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Level
                      </label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                          <Hash size={18} />
                        </div>
                        <select
                          className="w-full pl-10 pr-8 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-slate-50 focus:bg-white appearance-none cursor-pointer"
                          value={aiLevel}
                          onChange={(e) => setAiLevel(e.target.value as any)}
                        >
                          <option value="Both">Both Levels</option>
                          <option value="Professional">Professional</option>
                          <option value="Sub-Professional">
                            Sub-Professional
                          </option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Item Count
                    </label>
                    <div className="flex bg-slate-100 p-1 rounded-xl">
                      {[5, 10, 20].map((num) => (
                        <button
                          key={num}
                          onClick={() => setAiCount(num)}
                          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                            aiCount === num
                              ? "bg-white text-indigo-600 shadow-sm"
                              : "text-slate-500 hover:text-slate-700"
                          }`}
                        >
                          {num} Items
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-end">
                  <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-6 mb-6">
                    <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
                      <Bot size={18} className="text-indigo-600" />
                      AI Assistant Tips
                    </h4>
                    <ul className="text-sm text-indigo-800/80 space-y-2 list-disc pl-5">
                      <li>
                        Be specific with your topic (e.g., "Ratio and
                        Proportion" instead of just "Math").
                      </li>
                      <li>
                        Review generated questions for accuracy before saving.
                      </li>
                      <li>
                        The AI will automatically provide explanations for each
                        answer.
                      </li>
                    </ul>
                  </div>

                  <button
                    className="btn w-full py-4 text-lg font-bold bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-200 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-1 transition-all flex items-center justify-center gap-3 rounded-xl"
                    onClick={handleGenerate}
                    disabled={isGenerating || !aiTopic}
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                        <span>Generating Magic...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={20} />
                        <span>Generate Questions</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {generationError && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-center gap-3 animate-fade-in">
                  <XCircle size={20} />
                  <span>
                    <strong>Error:</strong> {generationError}
                  </span>
                </div>
              )}
            </div>
          </div>

          {generatedQuestions.length > 0 && !isGenerating && (
            <div className="animate-fade-in space-y-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <CheckCircle size={20} className="text-emerald-500" />
                  Generated Preview ({generatedQuestions.length})
                </h3>
                <div className="flex gap-3 w-full md:w-auto">
                  <button
                    className="flex-1 md:flex-none btn btn-outline text-red-600 border-red-200 hover:bg-red-50 gap-2"
                    onClick={() => setGeneratedQuestions([])}
                  >
                    <Trash2 size={18} />
                    Discard
                  </button>
                  <button
                    className="flex-1 md:flex-none btn bg-emerald-600 hover:bg-emerald-700 text-white border-none shadow-md shadow-emerald-200 gap-2"
                    onClick={handleSaveToBank}
                  >
                    <Save size={18} />
                    Save to Bank
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {generatedQuestions.map((q, i) => (
                  <div
                    key={q.id}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex justify-between items-center">
                      <span className="font-bold text-slate-700">
                        Question #{i + 1}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                          q.category === "Numerical"
                            ? "bg-blue-50 text-blue-700 border-blue-100"
                            : q.category === "Verbal"
                              ? "bg-green-50 text-green-700 border-green-100"
                              : q.category === "Analytical"
                                ? "bg-purple-50 text-purple-700 border-purple-100"
                                : q.category === "General Info"
                                  ? "bg-orange-50 text-orange-700 border-orange-100"
                                  : "bg-slate-100 text-slate-700 border-slate-200"
                        }`}
                      >
                        {q.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <h4 className="text-lg font-medium text-slate-800 mb-6 leading-relaxed">
                        {q.question}
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        {q.options.map((opt, oi) => (
                          <div
                            key={oi}
                            className={`p-3 rounded-lg border flex items-start gap-3 ${
                              oi === q.correctAnswer
                                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                                : "bg-white border-slate-200 text-slate-600"
                            }`}
                          >
                            <span
                              className={`font-bold ${oi === q.correctAnswer ? "text-emerald-600" : "text-slate-400"}`}
                            >
                              {String.fromCharCode(65 + oi)}.
                            </span>
                            <span className="flex-1">{opt}</span>
                            {oi === q.correctAnswer && (
                              <CheckCircle
                                size={16}
                                className="text-emerald-500 mt-1"
                              />
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="bg-blue-50/50 rounded-lg p-4 border border-blue-100">
                        <strong className="text-blue-700 flex items-center gap-2 mb-2 text-sm uppercase tracking-wide">
                          <Lightbulb size={14} />
                          Explanation
                        </strong>
                        <p className="text-slate-700 text-sm leading-relaxed">
                          {q.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {/* Question Modal */}
      {isQuestionModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-scale-up">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                {editingQuestion ? (
                  <>
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                      <Edit size={20} />
                    </div>
                    Edit Question
                  </>
                ) : (
                  <>
                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                      <PlusCircle size={20} />
                    </div>
                    Add New Question
                  </>
                )}
              </h2>
              <button
                onClick={() => setIsQuestionModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Question Text
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50 focus:bg-white resize-none"
                  rows={3}
                  value={questionForm.question}
                  onChange={(e) =>
                    setQuestionForm({
                      ...questionForm,
                      question: e.target.value,
                    })
                  }
                  placeholder="Type your question here..."
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-2">
                  <span className="text-lg">🖼️</span>
                  Image URL{" "}
                  <span className="text-slate-400 font-normal text-xs">
                    (Optional)
                  </span>
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50 focus:bg-white"
                  value={questionForm.imageUrl || ""}
                  onChange={(e) =>
                    setQuestionForm({
                      ...questionForm,
                      imageUrl: e.target.value,
                    })
                  }
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Category
                  </label>
                  <div className="relative">
                    <select
                      className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50 focus:bg-white appearance-none cursor-pointer"
                      value={questionForm.category}
                      onChange={(e) =>
                        setQuestionForm({
                          ...questionForm,
                          category: e.target.value as any,
                        })
                      }
                    >
                      <option value="Numerical">Numerical</option>
                      <option value="Verbal">Verbal</option>
                      <option value="Analytical">Analytical</option>
                      <option value="General Info">General Info</option>
                      <option value="Clerical Ability">Clerical Ability</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Level
                  </label>
                  <div className="relative">
                    <select
                      className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50 focus:bg-white appearance-none cursor-pointer"
                      value={questionForm.level}
                      onChange={(e) =>
                        setQuestionForm({
                          ...questionForm,
                          level: e.target.value as any,
                        })
                      }
                    >
                      <option value="Both">Both Levels</option>
                      <option value="Professional">Professional</option>
                      <option value="Sub-Professional">Sub-Professional</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Options{" "}
                  <span className="text-slate-400 font-normal text-xs ml-1">
                    (Select the correct answer)
                  </span>
                </label>
                <div className="space-y-3">
                  {questionForm.options?.map((opt, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 p-2 rounded-xl border transition-all ${
                        questionForm.correctAnswer === idx
                          ? "bg-emerald-50 border-emerald-200 shadow-sm"
                          : "bg-white border-transparent hover:border-slate-200"
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                          questionForm.correctAnswer === idx
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <input
                        type="text"
                        className={`flex-1 px-3 py-2 bg-transparent border-none focus:outline-none text-sm ${
                          questionForm.correctAnswer === idx
                            ? "text-emerald-900 font-medium"
                            : "text-slate-700"
                        }`}
                        value={opt}
                        onChange={(e) => {
                          const newOpts = [...(questionForm.options || [])];
                          newOpts[idx] = e.target.value;
                          setQuestionForm({
                            ...questionForm,
                            options: newOpts,
                          });
                        }}
                        placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                      />
                      <div className="relative">
                        <input
                          type="radio"
                          name="correctAnswer"
                          checked={questionForm.correctAnswer === idx}
                          onChange={() =>
                            setQuestionForm({
                              ...questionForm,
                              correctAnswer: idx,
                            })
                          }
                          className="peer sr-only"
                          title="Mark as correct answer"
                        />
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300 peer-checked:border-emerald-500 peer-checked:bg-emerald-500 transition-all cursor-pointer flex items-center justify-center text-white">
                          {questionForm.correctAnswer === idx && (
                            <CheckCircle size={12} />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-2">
                  <Lightbulb size={16} className="text-amber-500" />
                  Explanation
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all bg-slate-50 focus:bg-white resize-none"
                  rows={3}
                  value={questionForm.explanation}
                  onChange={(e) =>
                    setQuestionForm({
                      ...questionForm,
                      explanation: e.target.value,
                    })
                  }
                  placeholder="Explain why the answer is correct..."
                />
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3">
              <button
                className="px-5 py-2.5 rounded-xl text-slate-600 font-medium hover:bg-slate-200/50 border border-transparent hover:border-slate-200 transition-all"
                onClick={() => setIsQuestionModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-5 py-2.5 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:scale-105 transition-all flex items-center gap-2"
                onClick={handleSaveQuestion}
              >
                <Save size={18} />
                Save Question
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Dictionary Modal */}
      {isDictionaryModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden animate-scale-up">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                  <Book size={20} />
                </div>
                {editingDictionaryItem ? "Edit Word" : "Add New Word"}
              </h3>
              <button
                onClick={() => setIsDictionaryModalOpen(false)}
                className="p-2 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Word
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-slate-50 focus:bg-white"
                  value={dictionaryForm.word}
                  onChange={(e) =>
                    setDictionaryForm({
                      ...dictionaryForm,
                      word: e.target.value,
                    })
                  }
                  placeholder="e.g. Ephemeral"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Part of Speech
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-slate-50 focus:bg-white cursor-pointer"
                  value={dictionaryForm.partOfSpeech}
                  onChange={(e) =>
                    setDictionaryForm({
                      ...dictionaryForm,
                      partOfSpeech: e.target.value,
                    })
                  }
                >
                  <option value="noun">Noun</option>
                  <option value="verb">Verb</option>
                  <option value="adjective">Adjective</option>
                  <option value="adverb">Adverb</option>
                  <option value="preposition">Preposition</option>
                  <option value="conjunction">Conjunction</option>
                  <option value="pronoun">Pronoun</option>
                  <option value="interjection">Interjection</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Definition
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-slate-50 focus:bg-white resize-none"
                  rows={3}
                  value={dictionaryForm.definition}
                  onChange={(e) =>
                    setDictionaryForm({
                      ...dictionaryForm,
                      definition: e.target.value,
                    })
                  }
                  placeholder="Enter the definition..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Example Sentence
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-slate-50 focus:bg-white resize-none"
                  rows={2}
                  value={dictionaryForm.example}
                  onChange={(e) =>
                    setDictionaryForm({
                      ...dictionaryForm,
                      example: e.target.value,
                    })
                  }
                  placeholder="Use the word in a sentence..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Synonyms
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-slate-50 focus:bg-white"
                    value={dictionaryForm.synonyms}
                    onChange={(e) =>
                      setDictionaryForm({
                        ...dictionaryForm,
                        synonyms: e.target.value,
                      })
                    }
                    placeholder="Comma separated"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    Antonyms
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-slate-50 focus:bg-white"
                    value={dictionaryForm.antonyms}
                    onChange={(e) =>
                      setDictionaryForm({
                        ...dictionaryForm,
                        antonyms: e.target.value,
                      })
                    }
                    placeholder="Comma separated"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3">
              <button
                className="px-5 py-2.5 rounded-xl text-slate-600 font-medium hover:bg-slate-200/50 border border-transparent hover:border-slate-200 transition-all"
                onClick={() => setIsDictionaryModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-5 py-2.5 rounded-xl bg-linear-to-r from-orange-500 to-amber-600 text-white font-bold shadow-lg shadow-orange-200 hover:shadow-orange-300 hover:scale-105 transition-all flex items-center gap-2"
                onClick={handleSaveDictionaryItem}
              >
                <Save size={18} />
                Save Word
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminView;
