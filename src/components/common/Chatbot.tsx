'use client';

import Image from 'next/image';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type FAQItem = {
  id?: string | number;
  text: string;
  children?: FAQItem[];
};

type Message = {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  options?: FAQItem[];
  timestamp: string;
  status?: 'sent' | 'delivered' | 'read';
};

const ChatBot: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'messages'>('home');
  const [isShowChat, setIsShowChat] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false); // Prevent unmount during animation
  const [messages, setMessages] = useState<Message[]>([]);
  const [faqData, setFaqData] = useState<FAQItem[]>([]);
  const [historyStack, setHistoryStack] = useState<FAQItem[][]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const chatBodyRef = useRef<HTMLDivElement | null>(null);
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const cacheRef = useRef<FAQItem[] | null>(null);

  const getTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  /** Scroll chat to bottom */
  const scrollToBottom = useCallback(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, []);

  useEffect(() => scrollToBottom(), [messages, isTyping, scrollToBottom]);

  /** Fetch FAQ data */
  const getChatData = useCallback(async () => {
    if (cacheRef.current) return cacheRef.current;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_PROD}/api/faqs/1`, {
        cache: 'no-cache',
      });
      if (!res.ok) throw new Error('Failed to fetch FAQs');
      const data = (await res.json()) as FAQItem[];
      const normalized = data.map((r) => ({ ...r, children: r.children ?? [] }));
      cacheRef.current = normalized;
      setFaqData(normalized);
      return normalized;
    } catch (err) {
      console.error(err);
      return [];
    }
  }, []);

  /** Initialize chat messages */
  const initializeChat = useCallback(async () => {
    const faqs = await getChatData();
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: 'Hello 👋 I’m UniBot, your AI Assistant. How can I help you today?',
        options: faqs,
        timestamp: getTime(),
      },
    ]);
    setHistoryStack([]);
  }, [getChatData]);

  /** Handle user option click */
  const handleOptionClick = (option: FAQItem) => {
    const userMsg: Message = {
      id: String(Date.now()),
      sender: 'user',
      text: option.text,
      timestamp: getTime(),
      status: 'sent',
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    if (option.children?.length) {
      setHistoryStack((prev) => [...prev, option.children ?? []]);
    }

    setTimeout(() => {
      setIsTyping(false);
      if (option.children?.length) {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: 'Here are some options:',
            options: option.children,
            timestamp: getTime(),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: 'Thanks! I’ll get back to you soon.',
            timestamp: getTime(),
          },
        ]);
      }
    }, 1000);
  };

  /** Back button */
  const handleGoBack = () => {
    setHistoryStack((prev) => {
      const newStack = [...prev];
      newStack.pop();
      const lastOptions = newStack[newStack.length - 1] ?? faqData;

      setMessages((prev) => {
        const filtered = prev.filter((msg) => msg.sender === 'user' || !msg.options);
        return [
          ...filtered,
          {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: 'Here are your options:',
            options: lastOptions,
            timestamp: getTime(),
          },
        ];
      });
      return newStack;
    });
  };

  /** Open/Close Chat with GSAP */
  const toggleChat = () => {
    if (isShowChat) {
      if (chatContainerRef.current) {
        setIsAnimating(true);
        gsap.to(chatContainerRef.current, {
          opacity: 0,
          y: 50,
          scale: 0.9,
          duration: 0.3,
          ease: 'power3.in',
          onComplete: () => {
            setIsShowChat(false);
            setIsAnimating(false);
          },
        });
      }
    } else {
      setIsShowChat(true);
    }
  };

  /** Animate opening */
  useEffect(() => {
    if (isShowChat && chatContainerRef.current) {
      gsap.fromTo(
        chatContainerRef.current,
        { opacity: 0, y: 50, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power3.out' },
      );
    }
  }, [isShowChat]);

  return (
    <div className="fixed right-5 bottom-5 z-[100] flex flex-col items-end gap-4 sm:right-6 md:right-8 lg:right-10">
      {isShowChat && !isAnimating && (
        <div
          ref={chatContainerRef}
          className="flex h-[60vh] max-h-[600px] w-[90vw] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl sm:w-[80vw] md:h-[450px] md:w-96"
        >
          {/* Header */}
          {activeTab === 'messages' ? (
            <div className="relative flex h-16 w-full items-center gap-3 bg-gradient-to-b from-purple-700 to-blue-700 px-4 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-bold text-blue-700">
                UB
              </div>
              <div className="flex-col">
                <h6>UniBot</h6>
                <p className="opacity-80">AI Assistant</p>
              </div>
              <button
                onClick={toggleChat}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-white hover:text-gray-200"
              >
                ✕
              </button>
            </div>
          ) : (
            <div className="relative flex h-full w-full items-start gap-3 bg-gradient-to-b from-purple-700 via-blue-600 to-white px-4 pt-5 text-white">
              <div className="flex w-full flex-col gap-10">
                <div className="flex flex-row items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-bold text-blue-600">
                    UB
                  </div>
                  <div className="flex-col">
                    <h6>UniBot</h6>
                    <p className="opacity-80">AI Assistant</p>
                  </div>
                </div>
                <div className="flex w-full flex-col gap-2">
                  <h3>Hello there!</h3>
                  <span>How can we help you today?</span>
                  <button
                    onClick={() => {
                      setActiveTab('messages');
                      initializeChat();
                    }}
                    className="mt-10 w-full rounded-lg bg-white px-4 py-3 text-center text-blue-600 shadow transition-colors duration-300 hover:bg-blue-600 hover:text-white"
                  >
                    Start Messaging
                  </button>
                </div>
              </div>
              <button
                onClick={toggleChat}
                className="absolute top-3 right-3 text-white hover:text-gray-200"
              >
                ✕
              </button>
            </div>
          )}

          {/* Chat Body */}
          {activeTab === 'messages' && (
            <div
              ref={chatBodyRef}
              className="chat-body flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl p-3 text-sm shadow ${
                      msg.sender === 'user'
                        ? 'rounded-br-none bg-blue-500 text-white'
                        : 'rounded-bl-none bg-white text-gray-800'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div className="mt-1 flex items-center gap-1 text-[10px] opacity-70">
                      {msg.timestamp}
                      {msg.sender === 'user' && <span>{msg.status === 'sent' ? '✓' : '✓✓'}</span>}
                    </div>
                    {msg.options && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {msg.options.map((opt) => (
                          <button
                            key={opt.id ?? opt.text}
                            onClick={() => handleOptionClick(opt)}
                            className="rounded-full border border-blue-500 px-3 py-1 text-xs text-blue-500 hover:bg-blue-500 hover:text-white"
                          >
                            {opt.text}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex space-x-1 rounded-2xl bg-white p-3 text-sm shadow">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400"></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 delay-150"></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 delay-300"></span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Back Button */}
          {historyStack.length > 0 && activeTab === 'messages' && (
            <button
              onClick={handleGoBack}
              className="m-2 self-start rounded bg-gray-200 px-4 py-1 text-gray-700 hover:bg-gray-300"
            >
              Back
            </button>
          )}

          {/* Bottom Tabs */}
          <div className="flex border-t border-gray-200">
            <button
              className={`flex-1 ${activeTab === 'home' ? 'font-semibold text-blue-700' : 'text-gray-900'}`}
              onClick={() => setActiveTab('home')}
            >
              <div className="flex flex-col items-center justify-center gap-1 p-2">
                <div className="h-6 w-6">
                  <Image
                    src={'/icons/homebot.png'}
                    className="opacity-90"
                    alt="home"
                    width={100}
                    height={100}
                  />
                </div>
                <p className="medium">Home</p>
              </div>
            </button>
            <button
              className={`flex-1 ${activeTab === 'messages' ? 'text-blue-700' : 'text-gray-900'}`}
              onClick={() => {
                setActiveTab('messages');
                initializeChat();
              }}
            >
              <div className="flex flex-col items-center justify-center gap-1 p-2">
                <div className="h-6 w-6">
                  <Image
                    src={'/icons/messagebot.png'}
                    className="opacity-90"
                    alt="messages"
                    width={100}
                    height={100}
                  />
                </div>
                <p className="medium">Messages</p>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={toggleChat}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-purple-700 to-blue-700 p-1 shadow sm:h-14 sm:w-14"
      >
        <Image
          src={'/icons/chatbot.png'}
          className="rounded-full border border-white bg-white p-2"
          alt="messages"
          width={100}
          height={100}
        />
      </button>
    </div>
  );
};

export default ChatBot;
