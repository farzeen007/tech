'use client';

import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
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
  const [isAnimating, setIsAnimating] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [faqData, setFaqData] = useState<FAQItem[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const chatBodyRef = useRef<HTMLDivElement | null>(null);
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const [historyStack, setHistoryStack] = useState<FAQItem[][]>([]);

  const getTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const scrollToBottom = () => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({ top: chatBodyRef.current.scrollHeight, behavior: 'smooth' });
    }
  };

  useEffect(() => scrollToBottom(), [messages, isTyping]);

  /** Fetch all FAQs once */
  const fetchFaqs = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_PROD}/api/faqs`);
      if (!res.ok) throw new Error(`Failed to fetch FAQs: ${res.status}`);
      const data: FAQItem[] = await res.json();
      setFaqData(data);
    } catch (err) {
      console.error('Error fetching FAQs:', err);
      setFaqData([]);
    }
  };
  console.log(fetchFaqs, 'hsafdughasfdajhfde');

  /** Initialize chat */
  const initializeChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: 'Hello, I’m UniBot.  How can I help you today?',
        options: faqData,
        timestamp: getTime(),
      },
    ]);
  };

  /** Handle option click (no dynamic fetching) */
  const handleOptionClick = (option: FAQItem) => {
    if (option.id === 'back') {
      handleBackClick();
      return;
    }

    const userMsg: Message = {
      id: String(Date.now()),
      sender: 'user',
      text: option.text,
      timestamp: getTime(),
      status: 'sent',
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);

      const childrenOptions = option.children ?? [];

      if (childrenOptions.length) {
        // Push current level options to history
        setHistoryStack((prev) => [...prev, childrenOptions]);

        // Inject Back button
        const optionsWithBack = [{ id: 'back', text: '⬅ Back' }, ...childrenOptions];

        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: '',
            options: optionsWithBack,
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
    }, 800);
  };

  // Handle Back option click
  const handleBackClick = () => {
    setHistoryStack((prevStack) => {
      if (prevStack.length === 0) return prevStack;

      const newStack = [...prevStack];
      newStack.pop();

      const lastLevel = newStack[newStack.length - 1];

      const optionsToShow = lastLevel ? [{ id: 'back', text: '⬅ Back' }, ...lastLevel] : faqData;

      // Append parent options as a new message
      setMessages((prevMessages) => {
        // Prevent duplicate parent messages
        const lastBot = prevMessages[prevMessages.length - 1];
        if (
          lastBot?.options &&
          lastBot.options.every((opt) => optionsToShow.some((o) => o.id === opt.id))
        ) {
          // Already showing this parent options, do nothing
          return prevMessages;
        }

        return [
          ...prevMessages,
          {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: 'Here are your options:',
            options: optionsToShow,
            timestamp: getTime(),
          },
        ];
      });

      return newStack;
    });
  };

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
    } else setIsShowChat(true);
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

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
          className="flex h-[70vh] max-h-[80vh] w-[90vw] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl sm:w-[80vw] md:h-[450px] md:w-96"
        >
          {/* Header & Home/Message Tabs */}
          {activeTab === 'messages' ? (
            <div className="relative flex h-16 w-full items-center gap-3 bg-blue-600 px-4 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-bold text-blue-600">
                UB
              </div>
              <div className="flex-col">
                <h6>UniBot</h6>
                <p className="opacity-80">AI Assistant</p>
              </div>
              <button
                onClick={toggleChat}
                className="absolute top-1/2 right-5 -translate-y-1/2 text-white hover:text-gray-200"
              >
                ✕
              </button>
            </div>
          ) : (
            <div className="relative flex h-full w-full items-start gap-3 bg-gradient-to-b from-blue-700 via-blue-600 to-white px-4 pt-3 text-white">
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
                  <span>
                    {' '}
                    How can we help you today? <br />
                    <br />
                    Feel free to ask any questions about our services, processes, or support
                    options, and we will guide you step by step.
                  </span>
                  <button
                    onClick={() => {
                      setActiveTab('messages');
                      initializeChat();
                    }}
                    className="mt-10 w-fit rounded-md bg-white px-4 py-3 text-center text-blue-600 shadow transition-colors duration-300 hover:bg-blue-600 hover:text-white"
                  >
                    <span>Start Messaging</span>
                  </button>
                </div>
              </div>
              <button
                onClick={toggleChat}
                className="absolute top-5 right-5 text-white hover:text-gray-200"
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
                    className={`max-w-[75%] rounded-2xl p-3 text-sm shadow ${msg.sender === 'user' ? 'rounded-br-none bg-blue-500 text-white' : 'rounded-bl-none bg-white text-gray-800'}`}
                  >
                    <p>{msg.text}</p>
                    <div className="mt-1 flex items-center gap-1 text-[10px] opacity-70">
                      {msg.timestamp}
                      {msg.sender === 'user' && <span>{msg.status === 'sent' ? '✓' : '✓✓'}</span>}
                    </div>
                    {msg.options && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {msg.options.map((opt) =>
                          // If it's the Back button
                          opt.id === 'back' ? (
                            <button
                              key={opt.id}
                              onClick={handleBackClick}
                              className="rounded-full border border-blue-500 px-3 py-1 text-xs text-blue-500 hover:bg-blue-500 hover:text-white"
                            >
                              {opt.text}
                            </button>
                          ) : opt.children && opt.children.length > 0 ? (
                            // Options with children are clickable
                            <button
                              key={opt.id ?? opt.text}
                              onClick={() => handleOptionClick(opt)}
                              className="rounded-full border border-blue-500 px-3 py-1 text-xs text-blue-500 hover:bg-blue-500 hover:text-white"
                            >
                              {opt.text}
                            </button>
                          ) : (
                            // No children → render as plain text
                            <p
                              key={opt.id ?? opt.text}
                              className="rounded-full border-none px-3 py-1 text-xs text-gray-500"
                            >
                              {opt.text}
                            </p>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex space-x-1 rounded-md bg-white p-3 text-sm shadow">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400"></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 delay-150"></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 delay-300"></span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Bottom Tabs */}
          <div className="flex border-t border-gray-200">
            <button
              className={`flex-1 ${activeTab === 'home' ? 'font-semibold text-blue-700' : 'text-gray-900'}`}
              onClick={() => setActiveTab('home')}
            >
              <div className="flex flex-col items-center justify-center gap-1 p-2">
                <div className="h-6 w-6">
                  <Image src={'/icons/homebot.png'} alt="home" width={100} height={100} />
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
                  <Image src={'/icons/messagebot.png'} alt="messages" width={100} height={100} />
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
