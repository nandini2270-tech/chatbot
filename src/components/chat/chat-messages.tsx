'use client';

import { Message } from "@/lib/types";
import { ChatMessage } from "./chat-message";
import { LoadingIndicator } from "./loading-indicator";
import { ScrollArea } from "@/components/ui/scroll-area";
import React, { useRef, useEffect, useState } from "react";

type ChatMessagesProps = {
  messages: Message[];
  isLoading: boolean;
};

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [userScrolledUp, setUserScrolledUp] = useState(false);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!userScrolledUp) {
      scrollToBottom();
    }
  }, [messages, isLoading, userScrolledUp]);

  const handleScroll = () => {
    const scrollContainer = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
    if (scrollContainer) {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
      // Consider user scrolled up if they are not near the bottom
      const isScrolledUp = scrollHeight - scrollTop > clientHeight + 50;
      setUserScrolledUp(isScrolledUp);
    }
  };

  return (
    <ScrollArea className="h-full" ref={scrollAreaRef} onScrollCapture={handleScroll}>
      <div className="p-4 sm:p-6 md:p-8 space-y-6">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && <LoadingIndicator />}
        <div ref={messagesEndRef} />
      </div>
    </ScrollArea>
  );
}
