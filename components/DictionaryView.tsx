import { ArrowLeft, BookOpen, Search, Volume2, X, Calendar, History } from "lucide-react";
import React, { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore/lite";
import { db } from "../firebase";
import { DictionaryResult } from "../types";
import "./DictionaryView.css";
import { CSE_VOCABULARY, OFFLINE_DICTIONARY } from "./dictionaryData";
import { EXTENDED_VOCABULARY } from "./vocabularyBank";

interface DictionaryViewProps {
  onBack: () => void;
}

const DictionaryView: React.FC<DictionaryViewProps> = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [result, setResult] = useState<DictionaryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [firestoreVocabulary, setFirestoreVocabulary] = useState<any[]>([]);
  const [wordOfTheDay, setWordOfTheDay] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // V1.1 Update Indicator
  useEffect(() => {
     console.log("DictionaryView v1.1 Loaded (Online First)");
  }, []);

  // Load Recent Searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('dictionary_recent_searches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse recent searches");
      }
    }
  }, []);

  // Calculate Word of the Day
  useEffect(() => {
    if (EXTENDED_VOCABULARY.length > 0) {
      const today = new Date();
      const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
      const index = seed % EXTENDED_VOCABULARY.length;
      const word = EXTENDED_VOCABULARY[index];
      setWordOfTheDay(typeof word === 'string' ? word : word.word);
    }
  }, []);

  const addToRecent = (word: string) => {
    setRecentSearches(prev => {
      const filtered = prev.filter(w => w.toLowerCase() !== word.toLowerCase());
      const updated = [word, ...filtered].slice(0, 5);
      localStorage.setItem('dictionary_recent_searches', JSON.stringify(updated));
      return updated;
    });
  };

  const clearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem('dictionary_recent_searches');
  };

  // Fetch vocabulary from Firestore
  useEffect(() => {
    const fetchVocabulary = async () => {
      try {
        if (!db) return;
        const q = query(collection(db, "vocabulary"), orderBy("word"));
        const snapshot = await getDocs(q);
        const words = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setFirestoreVocabulary(words);
      } catch (err: any) {
        const msg = err?.message || String(err);
        if (msg.includes("ERR_ABORTED") || msg.includes("Abort")) return;
        console.error("Error fetching vocabulary:", err);
      }
    };
    fetchVocabulary();
  }, []);

  // Initialize suggestions and handle filter
  useEffect(() => {
    // Combine local and firestore vocabulary for suggestions
    const combinedVocabulary = [
      ...firestoreVocabulary,
      ...CSE_VOCABULARY,
      ...EXTENDED_VOCABULARY
    ];

    // Remove duplicates based on word string
    const uniqueWordsMap = new Map();
    combinedVocabulary.forEach(item => {
      const word = typeof item === "string" ? item : item.word;
      if (word) uniqueWordsMap.set(word.toLowerCase(), item);
    });
    
    const uniqueItems = Array.from(uniqueWordsMap.values());

    if (selectedLetter) {
      // Filter by letter
      const filtered = uniqueItems.filter((item) => {
        const word = typeof item === "string" ? item : item.word;
        return word && word.toUpperCase().startsWith(selectedLetter);
      })
        .map((item) => (typeof item === "string" ? item : item.word))
        .sort((a, b) => a.localeCompare(b));
      setSuggestions(filtered);
    } else {
      // Show random words initially
      const shuffled = [...uniqueItems]
        .sort(() => 0.5 - Math.random())
        .slice(0, 12)
        .map((item) => (typeof item === "string" ? item : item.word));
      setSuggestions(shuffled);
    }
  }, [selectedLetter, firestoreVocabulary]);

  const handleLetterClick = (letter: string) => {
    if (selectedLetter === letter) {
      setSelectedLetter(null); // Toggle off
    } else {
      setSelectedLetter(letter);
      setSearchTerm(""); // Clear search when browsing
      setResult(null); // Clear result to show list
      setError(null);
    }
  };

  const handleSearch = async (term: string) => {
    if (!term.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const cleanTerm = term.toLowerCase().trim();

    let onlineErrorMsg: string | null = null;

    try {
      // 1. Try Online API First (Primary Source)
      if (navigator.onLine) {
        try {
          const response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${cleanTerm}`
          );
          
          if (response.ok) {
            const data = await response.json();
            if (Array.isArray(data) && data.length > 0) {
              setResult(data[0]);
              setLoading(false);
              addToRecent(cleanTerm);
              return;
            }
          }
        } catch (e: any) {
          // Continue to fallback if online fetch fails
          onlineErrorMsg = e.message;
          console.warn("Online dictionary fetch failed, falling back to local.");
        }
      }

      // 2. Check Offline Data (Fallback)
      if (OFFLINE_DICTIONARY[cleanTerm]) {
        setResult(OFFLINE_DICTIONARY[cleanTerm]);
        setLoading(false);
        addToRecent(cleanTerm);
        return;
      }

      // 3. Check Firestore Vocabulary (Fallback)
      const firestoreMatch = firestoreVocabulary.find(
        v => v.word.toLowerCase() === cleanTerm
      );

      if (firestoreMatch) {
        // Convert Firestore data to DictionaryResult format
        const formattedResult: DictionaryResult = {
          word: firestoreMatch.word,
          phonetic: "", // Optional in Firestore
          phonetics: [],
          meanings: [
            {
              partOfSpeech: firestoreMatch.partOfSpeech || "noun",
              definitions: [
                {
                  definition: firestoreMatch.definition,
                  example: firestoreMatch.example
                }
              ],
              synonyms: firestoreMatch.synonyms ? firestoreMatch.synonyms.split(",").map((s: string) => s.trim()) : [],
              antonyms: firestoreMatch.antonyms ? firestoreMatch.antonyms.split(",").map((a: string) => a.trim()) : []
            }
          ]
        };
        setResult(formattedResult);
        setLoading(false);
        addToRecent(cleanTerm);
        return;
      }

      // If we reach here, no definition was found
      if (onlineErrorMsg) {
         throw new Error(`Online search failed (${onlineErrorMsg}) and word not found locally.`);
      }
      throw new Error("Word not found");
    } catch (err: any) {
      const isExtended = EXTENDED_VOCABULARY.some(w => 
        (typeof w === 'string' ? w : w.word).toLowerCase() === cleanTerm
      );

      if (!navigator.onLine && isExtended) {
        setError(
          "You are offline. This word requires an internet connection to fetch its definition. Only core CSE words are available offline."
        );
      } else {
        setError(
          err.message || "Sorry, we couldn't find that word. It might be misspelled or not in our database yet."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const playAudio = (audioUrl?: string) => {
    if (audioUrl) {
      new Audio(audioUrl).play();
    }
  };

  const handleSuggestionClick = (word: string) => {
    setSearchTerm(word);
    handleSearch(word);
  };

  return (
    <div className="dictionary-view">
      <div style={{ marginBottom: "1rem" }}>
        <button
          onClick={onBack}
          className="btn-back"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "var(--text-secondary)",
            fontWeight: 500,
          }}
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>
      </div>

      <div className="dictionary-header">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.75rem",
            marginBottom: "0.5rem",
          }}
        >
          <BookOpen size={32} className="text-brand-600" />
          <h2>CSE Dictionary</h2>
        </div>
        <p>Expand your vocabulary for Verbal Analogy & Reading Comprehension</p>
      </div>

      <div className="search-container">
        <div className="search-input-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            className="search-input"
            placeholder="Search for a word..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              if (e.target.value) setSelectedLetter(null); // Clear filter on search
            }}
            onKeyDown={(e) => e.key === "Enter" && handleSearch(searchTerm)}
          />
          {searchTerm && (
            <button
              className="search-clear-btn"
              onClick={() => {
                setSearchTerm("");
                setResult(null);
                setError(null);
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="alphabet-filter">
        {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
          <button
            key={letter}
            className={`alphabet-btn ${selectedLetter === letter ? "active" : ""}`}
            onClick={() => handleLetterClick(letter)}
          >
            {letter}
          </button>
        ))}
        {selectedLetter && (
          <button
            className="alphabet-reset-btn"
            onClick={() => setSelectedLetter(null)}
          >
            Reset
          </button>
        )}
      </div>

      <div className="dictionary-content">
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-slate-500">Searching definitions...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <div className="bg-red-50 text-red-600 p-4 rounded-xl inline-block max-w-md">
              <p className="font-medium">😕 {error}</p>
            </div>
          </div>
        )}

        {!loading && !result && !error && (
          <div className="empty-state">
            {!selectedLetter && !searchTerm && wordOfTheDay && (
              <div 
                className="word-of-the-day-card"
                onClick={() => handleSuggestionClick(wordOfTheDay)}
              >
                <div className="flex items-center gap-2 mb-2 text-brand-600">
                  <Calendar size={18} />
                  <span className="text-sm font-semibold">Daily Vocabulary</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1 capitalize">{wordOfTheDay}</h3>
                <p className="text-gray-500 text-sm">Tap to see definition, synonyms, and examples</p>
                <div className="mt-2 text-xs text-brand-500 font-mono opacity-50">v1.1 (Online First)</div>
              </div>
            )}

            <p className="mb-4">
              {selectedLetter
                ? `Words starting with "${selectedLetter}":`
                : "Try searching for these common CSE words:"}
            </p>
            <div className="suggestion-grid">
              {suggestions.map((word) => (
                <div
                  key={word}
                  className="suggestion-card"
                  onClick={() => handleSuggestionClick(word)}
                >
                  {word}
                </div>
              ))}
            </div>

            {!selectedLetter && recentSearches.length > 0 && (
              <div className="recent-searches">
                <div className="recent-header">
                  <h3>
                    <History size={16} style={{ display: 'inline', marginRight: '6px' }} />
                    Recent Searches
                  </h3>
                  <button className="clear-recent-btn" onClick={clearRecent}>Clear</button>
                </div>
                <div className="recent-tags">
                  {recentSearches.map(word => (
                    <span 
                      key={word} 
                      className="recent-tag"
                      onClick={() => handleSuggestionClick(word)}
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {result && (
          <div className="word-card animate-fade-in">
            <div className="word-header">
              <div className="word-title">
                <h1>{result.word}</h1>
                {result.phonetic && (
                  <div className="phonetic">{result.phonetic}</div>
                )}
              </div>
              {result.phonetics && result.phonetics.find((p) => p.audio) && (
                <button
                  className="audio-btn"
                  onClick={() =>
                    playAudio(result.phonetics?.find((p) => p.audio)?.audio)
                  }
                  title="Listen to pronunciation"
                >
                  <Volume2 size={24} />
                </button>
              )}
            </div>

            {result.meanings.map((meaning, idx) => (
              <div key={idx} className="meaning-group">
                <span className="part-of-speech">{meaning.partOfSpeech}</span>
                <ul className="definition-list">
                  {meaning.definitions.slice(0, 3).map((def, dIdx) => (
                    <li key={dIdx} className="definition-item">
                      <div className="definition-text">{def.definition}</div>
                      {def.example && (
                        <div className="example-text">"{def.example}"</div>
                      )}
                    </li>
                  ))}
                </ul>

                {meaning.synonyms && meaning.synonyms.length > 0 && (
                  <div className="synonyms-list">
                    <span className="synonym-label">Synonyms:</span>
                    {meaning.synonyms.slice(0, 5).map((syn) => (
                      <span
                        key={syn}
                        className="synonym-tag"
                        onClick={() => handleSuggestionClick(syn)}
                      >
                        {syn}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DictionaryView;
