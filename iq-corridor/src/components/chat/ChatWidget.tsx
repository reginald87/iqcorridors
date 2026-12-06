'use client';

import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User, WifiOff } from 'lucide-react';

interface ChatMessage {
  id: number;
  sender_type: 'user' | 'agent' | 'bot';
  message: string;
  is_read: boolean;
  created_at: string;
}

// Generate or retrieve guest session ID
const getGuestSessionId = () => {
  if (typeof window === 'undefined') return null;
  let sessionId = localStorage.getItem('chat_session_id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem('chat_session_id', sessionId);
  }
  return sessionId;
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [connectionError, setConnectionError] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const justSentRef = useRef(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  // Initialize session ID on mount
  useEffect(() => {
    if (!token) {
      const guestSession = getGuestSessionId();
      setSessionId(guestSession);
    }
  }, [token]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchMessages = async (explicitSessionId?: string) => {
    try {
      setConnectionError(false);
      const effectiveSessionId = explicitSessionId || sessionId;
      // Don't fetch if guest and no sessionId yet
      if (!token && !effectiveSessionId) {
        console.log('Skipping fetch: no token or sessionId');
        return;
      }
      
      const url = token 
        ? 'http://127.0.0.1:8000/api/chat/messages'
        : `http://127.0.0.1:8000/api/chat/messages?session_id=${effectiveSessionId}`;
      
      console.log('Fetching messages from:', url);
      
      const headers: Record<string, string> = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(url, {
        headers,
        credentials: 'include',
      });

      if (response.ok) {
        const data: ChatMessage[] = await response.json();
        // Merge with existing messages to preserve local user messages and add bot responses
        setMessages(prev => {
          const existingIds = new Set(prev.map(m => m.id));
          const newMessages = data.filter(m => !existingIds.has(m.id));
          const combined = [...prev, ...newMessages].sort((a, b) => 
            new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
          );
          return combined;
        });
      } else {
        console.error('Fetch failed with status:', response.status);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
      setConnectionError(true);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setLoading(true);
    
    // Get current session ID (use state or generate new)
    let currentSessionId = sessionId;
    if (!token && !currentSessionId) {
      currentSessionId = getGuestSessionId();
      setSessionId(currentSessionId);
    }
    
    try {
      const body: Record<string, string> = { message: newMessage };
      if (!token && currentSessionId) {
        body.session_id = currentSessionId;
      }

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch('http://127.0.0.1:8000/api/chat/send', {
        method: 'POST',
        headers,
        credentials: 'include',
        body: JSON.stringify(body),
      });

      if (response.ok) {
        const data = await response.json();
        
        // Save session ID if returned (for new guests)
        if (data.session_id && !token) {
          localStorage.setItem('chat_session_id', data.session_id);
          setSessionId(data.session_id);
          currentSessionId = data.session_id;
        }
        
        // Just clear input and fetch - the message will appear from the fetch
        setNewMessage('');
        
        // Mark that we just sent to prevent immediate fetch from overwriting
        justSentRef.current = true;
        
        // Fetch after a short delay to get both user message and bot response
        setTimeout(() => {
          fetchMessages(currentSessionId || undefined);
        }, 500);
      } else {
        const errorText = await response.text();
        console.error('Send failed:', response.status, errorText);
      }
    } catch (error: any) {
      console.error('Error sending message:', error);
      setConnectionError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      // Skip fetch if we just sent a message (to avoid overwriting local state)
      if (justSentRef.current) {
        justSentRef.current = false;
        return;
      }
      const timer = setTimeout(() => {
        fetchMessages();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, sessionId]);

  // Polling for real-time updates - fetch every 3 seconds when chat is open
  useEffect(() => {
    if (!isOpen) return;
    
    const interval = setInterval(() => {
      fetchMessages();
    }, 3000);
    
    return () => clearInterval(interval);
  }, [isOpen, sessionId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-lg transition-all hover:scale-110 ${
          isOpen ? 'bg-green-700 rotate-90' : 'bg-green-600 hover:bg-green-700'
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-green-600 p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Support Chat</h3>
              <p className="text-sm text-primary-100">
                {token ? 'We typically reply instantly' : 'Guest mode - Ask us anything!'}
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="h-64 sm:h-80 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                <Bot className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>Hi! How can I help you today?</p>
                <p className="text-sm mt-2">Try asking about:</p>
                <div className="flex flex-wrap gap-2 justify-center mt-2">
                  {['Pricing', 'Documents', 'Processing Time'].map((topic) => (
                    <button
                      key={topic}
                      onClick={() => setNewMessage(`Tell me about ${topic.toLowerCase()}`)}
                      className="px-3 py-1 bg-white text-xs text-primary-600 rounded-full border border-primary-200 hover:bg-primary-50"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
                {!token && (
                  <p className="text-xs text-gray-400 mt-4">
                    Guest chats are temporary. Sign in to save your history.
                  </p>
                )}
              </div>
            ) : (
              <>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2 ${
                      msg.sender_type === 'user' ? 'flex-row-reverse' : ''
                    }`}
                  >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.sender_type === 'user'
                        ? 'bg-primary-600'
                        : msg.sender_type === 'bot'
                        ? 'bg-gray-200'
                        : 'bg-green-500'
                    }`}
                  >
                    {msg.sender_type === 'user' ? (
                      <User className="w-4 h-4 text-white" />
                    ) : msg.sender_type === 'bot' ? (
                      <Bot className="w-4 h-4 text-gray-600" />
                    ) : (
                      <span className="text-xs text-white">AG</span>
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-md ${
                      msg.sender_type === 'user'
                        ? 'bg-green-600 text-white rounded-br-none'
                        : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                    }`}
                  >
                    {msg.message}
                  </div>
                </div>
              ))}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="p-3 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <button
                type="submit"
                disabled={!newMessage.trim() || loading}
                className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
