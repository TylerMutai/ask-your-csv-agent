"use client";

import {useEffect, useRef, useState} from "react";
import MessageList from "./message-list";
import ChatInput from "./chat-input";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatInterfaceProps {
  csvData: string;
  fileName: string;
  onReset: () => void;
}

export default function ChatInterface({csvData, fileName, onReset}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({behavior: "smooth"});
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (userMessage: string) => {
    if (!userMessage.trim()) {
      return;
    }

    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: userMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          csvData,
          messages: [...messages, newUserMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur px-4 sm:px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">Analyzing</p>
            <h2 className="text-lg font-semibold truncate">{fileName}</h2>
          </div>
          <button
            onClick={onReset}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-border hover:bg-muted transition-colors duration-200"
          >
            Upload New
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-4">
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full text-center py-12">
              <div className="space-y-3">
                <div className="text-4xl">📊</div>
                <h3 className="text-lg font-semibold">Start asking questions</h3>
                <p className="text-muted-foreground text-sm max-w-xs">
                  Ask me anything about your CSV data. I can help you analyze, summarize, and explore your data.
                </p>
              </div>
            </div>
          )}
          <MessageList messages={messages} isLoading={isLoading}/>
          <div ref={messagesEndRef}/>
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card/50 backdrop-blur px-4 sm:px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading}/>
        </div>
      </div>
    </div>
  );
}
