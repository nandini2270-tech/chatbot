'use client';

import { useState, useEffect } from "react";
import { Message } from "@/lib/types";
import { getResponse } from "@/app/actions";
import { ChatMessages } from "./chat-messages";
import { MessageForm } from "./message-form";

const initialMessages: Message[] = [
  {
    id: 'init',
    role: 'assistant',
    content: "Hello! I'm EduChat Pro. How can I help you with your studies today?",
  },
];

const LOCAL_STORAGE_KEY = 'chat-history';

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      const storedMessages = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      } else {
        setMessages(initialMessages);
      }
    } catch (error) {
      console.error("Failed to read from local storage", error);
      setMessages(initialMessages);
    }
  }, []);

  useEffect(() => {
    if (messages.length > initialMessages.length) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(messages));
      } catch (error) {
        console.error("Failed to save to local storage", error);
      }
    }
  }, [messages]);

  const handleSendMessage = async (userMessage: string) => {
    setIsLoading(true);
    const newUserMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: userMessage,
    };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);

    const botResponse = await getResponse(userMessage);
    
    setMessages((prev) => [...prev, botResponse]);
    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <ChatMessages messages={messages} isLoading={isLoading} />
      </div>
      <div className="p-4 bg-card border-t">
        <MessageForm onSubmit={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}
