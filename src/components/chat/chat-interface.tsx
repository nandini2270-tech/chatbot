'use client';

import { useState } from "react";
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

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (userMessage: string) => {
    setIsLoading(true);
    const newUserMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: userMessage,
    };
    setMessages((prev) => [...prev, newUserMessage]);

    const botResponse = await getResponse(userMessage);
    
    setMessages((prev) => [...prev, botResponse]);
    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1">
        <ChatMessages messages={messages} isLoading={isLoading} />
      </div>
      <div className="p-4 bg-card border-t">
        <MessageForm onSubmit={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}
