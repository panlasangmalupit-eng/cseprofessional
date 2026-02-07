import React, { useEffect, useRef, useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, getDocs, serverTimestamp, doc, setDoc, limit } from 'firebase/firestore/lite';
import { UserProfile } from '../types';
import { SendIcon, CloseIcon, ChatIcon } from './Icons';
import { chatWithAI } from '../aiService';

interface ChatMessage {
  id: string;
  text: string;
  from: 'USER' | 'SYSTEM' | 'ADMIN' | 'AI';
  createdAt: number;
}

interface ChatBoxProps {
    user: UserProfile | null;
}

const STORAGE_KEY_NOTES = 'cse_chat_messages';
const STORAGE_KEY_AI = 'cse_ai_chat_messages';

type ChatMode = 'ADMIN' | 'AI' | 'NOTES';

const ChatBox: React.FC<ChatBoxProps> = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const listRef = useRef<HTMLDivElement | null>(null);
  
  const [chatMode, setChatMode] = useState<ChatMode>('ADMIN');
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Load Messages based on Mode
  useEffect(() => {
    if (!isOpen) return;

    if (chatMode === 'ADMIN') {
        loadFirestoreMessages();
    } else if (chatMode === 'AI') {
        loadAIMessages();
    } else {
        loadLocalMessages();
    }
  }, [chatMode, user, isOpen]);

  // Polling for Admin messages
  useEffect(() => {
    let interval: any;
    if (chatMode === 'ADMIN' && user && db && isOpen) {
        interval = setInterval(loadFirestoreMessages, 5000);
    }
    return () => clearInterval(interval);
  }, [chatMode, user, isOpen]);

  const loadLocalMessages = () => {
    const saved = localStorage.getItem(STORAGE_KEY_NOTES);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setMessages(parsed);
      } catch {
        localStorage.removeItem(STORAGE_KEY_NOTES);
      }
    } else {
      const welcome: ChatMessage = {
        id: 'welcome',
        text: 'Personal Notes: Pwede ka magtala ng notes dito. Ito ay naka-save sa iyong device.',
        from: 'SYSTEM',
        createdAt: Date.now()
      };
      setMessages([welcome]);
      localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify([welcome]));
    }
  };

  const loadAIMessages = () => {
      const saved = localStorage.getItem(STORAGE_KEY_AI);
      if (saved) {
          try {
              const parsed = JSON.parse(saved);
              if (Array.isArray(parsed)) setMessages(parsed);
          } catch {
              localStorage.removeItem(STORAGE_KEY_AI);
          }
      } else {
          const welcome: ChatMessage = {
              id: 'welcome-ai',
              text: 'Hello! I am your AI Study Assistant. Ask me anything about the Civil Service Exam, Math, or General Info!',
              from: 'AI',
              createdAt: Date.now()
          };
          setMessages([welcome]);
          localStorage.setItem(STORAGE_KEY_AI, JSON.stringify([welcome]));
      }
  };

  const loadFirestoreMessages = async () => {
    if (!user || !db) return;
    try {
        const q = query(
            collection(db, 'support_chats', user.uid, 'messages'), 
            orderBy('createdAt', 'asc'),
            limit(50)
        );
        const snapshot = await getDocs(q);
        const fetched: ChatMessage[] = snapshot.docs.map(d => ({
            id: d.id,
            text: d.data().text,
            from: d.data().sender === 'admin' ? 'ADMIN' : 'USER',
            createdAt: d.data().createdAt?.toMillis() || Date.now()
        }));

        if (fetched.length === 0) {
             setMessages([{
                id: 'welcome-online',
                text: 'Connected to Admin Support. How can we help you?',
                from: 'SYSTEM',
                createdAt: Date.now()
            }]);
        } else {
            setMessages(fetched);
        }
    } catch (e) {
        console.error("Error fetching messages", e);
    }
  };

  useEffect(() => {
    // Persist local/AI messages
    if (chatMode === 'NOTES' && messages.length > 0) {
        localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(messages));
    } else if (chatMode === 'AI' && messages.length > 0) {
        localStorage.setItem(STORAGE_KEY_AI, JSON.stringify(messages));
    }
    
    // Auto-scroll
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, chatMode]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    // Create User Message
    const userMsg: ChatMessage = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2),
        text: trimmed,
        from: 'USER',
        createdAt: Date.now()
    };

    if (chatMode === 'ADMIN') {
        if (user && db) {
            try {
                // Optimistic update
                setMessages(prev => [...prev, { ...userMsg, id: 'temp-' + Date.now() }]);
                setInput('');

                const msgData = {
                    text: trimmed,
                    sender: 'user',
                    createdAt: serverTimestamp()
                };
                
                await addDoc(collection(db, 'support_chats', user.uid, 'messages'), msgData);
                
                await setDoc(doc(db, 'support_chats', user.uid), {
                    userEmail: user.email,
                    userName: user.displayName,
                    lastMessage: trimmed,
                    lastUpdated: serverTimestamp(),
                    unreadCount: 1
                }, { merge: true });

                loadFirestoreMessages();
            } catch (e) {
                alert("Failed to send message. Check internet.");
            }
        }
    } else if (chatMode === 'AI') {
        // Update State & LocalStorage
        const newMessages = [...messages, userMsg];
        setMessages(newMessages);
        localStorage.setItem(STORAGE_KEY_AI, JSON.stringify(newMessages));
        setInput('');
        setIsAiTyping(true);

        // Prepare History for AI
        const history = newMessages
            .filter(m => m.from === 'USER' || m.from === 'AI')
            .slice(-10) // Limit context
            .map(m => ({
                role: (m.from === 'USER' ? 'user' : 'model') as 'user' | 'model',
                text: m.text
            }));

        try {
            const responseText = await chatWithAI(trimmed, history);
            const aiMsg: ChatMessage = {
                id: 'ai-' + Date.now(),
                text: responseText,
                from: 'AI',
                createdAt: Date.now()
            };
            
            setMessages(prev => {
                const updated = [...prev, aiMsg];
                localStorage.setItem(STORAGE_KEY_AI, JSON.stringify(updated));
                return updated;
            });
        } catch (e) {
            // Error handling usually inside chatWithAI, but just in case
        } finally {
            setIsAiTyping(false);
        }

    } else {
        // NOTES Mode
        setMessages(prev => [...prev, userMsg]);
        setInput('');
    }
  };

  const handleClear = () => {
    if (chatMode === 'ADMIN') {
        alert("Cannot clear Admin chat history.");
        return;
    }
    if (!window.confirm("Clear chat history?")) return;
    
    localStorage.removeItem(chatMode === 'AI' ? STORAGE_KEY_AI : STORAGE_KEY_NOTES);
    setMessages([]);
    
    // Re-initialize with welcome message
    setTimeout(() => {
        if (chatMode === 'AI') loadAIMessages();
        else loadLocalMessages();
    }, 100);
  };

  const toggleOpen = () => {
    setIsOpen(prev => !prev);
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Helper to switch modes
  const switchMode = (mode: ChatMode) => {
      setChatMode(mode);
  };

  return (
    <div className={`chat-widget ${isOpen ? 'open' : ''}`}>
      <button
        className="chat-toggle"
        onClick={toggleOpen}
        aria-label={isOpen ? 'Isara ang chat' : 'Buksan ang chat'}
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
      </button>

      {isOpen && (
        <div className="chat-panel">
          <div className="chat-header">
            <div className="chat-mode-selector">
                {user && (
                    <button 
                        className={`chat-mode-btn ${chatMode === 'ADMIN' ? 'active' : ''}`}
                        onClick={() => switchMode('ADMIN')}
                        title="Chat with Support"
                    >
                        👨‍💼
                    </button>
                )}
                <button 
                    className={`chat-mode-btn ${chatMode === 'AI' ? 'active' : ''}`}
                    onClick={() => switchMode('AI')}
                    title="Ask AI Assistant"
                >
                    🤖
                </button>
                <button 
                    className={`chat-mode-btn ${chatMode === 'NOTES' ? 'active' : ''}`}
                    onClick={() => switchMode('NOTES')}
                    title="Personal Notes"
                >
                    📝
                </button>
            </div>
            <div style={{flex: 1, marginLeft: '0.5rem', fontWeight: 'bold'}}>
                {chatMode === 'ADMIN' ? 'Admin Support' : chatMode === 'AI' ? 'AI Assistant' : 'My Notes'}
            </div>
            {chatMode !== 'ADMIN' && (
                <button 
                    onClick={handleClear}
                    className="p-1 hover:bg-white/20 rounded mr-2"
                    title="Clear History"
                >
                    🗑️
                </button>
            )}
            <button onClick={toggleOpen} className="chat-close-btn">
              <CloseIcon />
            </button>
          </div>
          
          <div className="chat-messages" ref={listRef}>
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`chat-message ${msg.from === 'USER' ? 'user' : 'system'}`}
              >
                {(msg.from === 'ADMIN' || msg.from === 'AI') && (
                    <div className="chat-sender-name">
                        {msg.from === 'ADMIN' ? 'Admin' : 'AI Assistant'}
                    </div>
                )}
                <div className={`chat-bubble ${msg.from === 'ADMIN' ? 'admin-bubble' : msg.from === 'AI' ? 'ai-bubble' : ''}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isAiTyping && (
                <div className="chat-message system">
                    <div className="chat-bubble ai-bubble typing-indicator">
                        <span></span><span></span><span></span>
                    </div>
                </div>
            )}
          </div>
          
          <div className="chat-input-area">
            <input
              type="text"
              placeholder={
                  chatMode === 'ADMIN' ? "Message Admin..." : 
                  chatMode === 'AI' ? "Ask AI anything..." : 
                  "Write a note..."
              }
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button onClick={handleSend} disabled={!input.trim() || isAiTyping}>
              <SendIcon />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBox;

