import { useEffect, useRef } from 'react';
import { useChatStore } from '../../stores/chatStore';
import { Message } from './Message';
import { EmptyState } from './EmptyState';
import { ScrollArea } from '../ui/scroll-area';

export function ChatArea() {
  const { chats, currentChatId } = useChatStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const shouldAutoScrollRef = useRef(true);

  const currentChat = chats.find(chat => chat.id === currentChatId);
  const messages = currentChat?.messages || [];

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (shouldAutoScrollRef.current && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Detect if user scrolled up
  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      shouldAutoScrollRef.current = scrollHeight - scrollTop - clientHeight < 100;
    }
  };

  if (!currentChatId || messages.length === 0) {
    return <EmptyState />;
  }

  return (
    <ScrollArea className="flex-1">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="max-w-3xl mx-auto px-4 py-8 space-y-6"
      >
        {messages.map((message, index) => (
          <Message
            key={message.id}
            message={message}
            isLatest={index === messages.length - 1}
          />
        ))}
      </div>
    </ScrollArea>
  );
}
