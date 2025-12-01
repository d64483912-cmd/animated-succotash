import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ChatHistory {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

interface ChatState {
  currentChatId: string | null;
  chats: ChatHistory[];
  isStreaming: boolean;
  
  // Actions
  createNewChat: () => string;
  setCurrentChat: (chatId: string) => void;
  addMessage: (chatId: string, message: Omit<Message, 'id' | 'timestamp'>) => void;
  updateChatTitle: (chatId: string, title: string) => void;
  deleteChat: (chatId: string) => void;
  setStreaming: (isStreaming: boolean) => void;
  clearAllChats: () => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      currentChatId: null,
      chats: [],
      isStreaming: false,
      
      createNewChat: () => {
        const newChatId = `chat_${Date.now()}`;
        const newChat: ChatHistory = {
          id: newChatId,
          title: 'New Chat',
          messages: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        
        set((state) => ({
          chats: [newChat, ...state.chats],
          currentChatId: newChatId,
        }));
        
        return newChatId;
      },
      
      setCurrentChat: (chatId: string) => {
        set({ currentChatId: chatId });
      },
      
      addMessage: (chatId: string, message: Omit<Message, 'id' | 'timestamp'>) => {
        const newMessage: Message = {
          id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          timestamp: Date.now(),
          ...message,
        };
        
        set((state) => ({
          chats: state.chats.map((chat) => {
            if (chat.id === chatId) {
              // Generate title from first user message
              const title = chat.messages.length === 0 && message.role === 'user'
                ? message.content.slice(0, 50) + (message.content.length > 50 ? '...' : '')
                : chat.title;
              
              return {
                ...chat,
                title,
                messages: [...chat.messages, newMessage],
                updatedAt: Date.now(),
              };
            }
            return chat;
          }),
        }));
      },
      
      updateChatTitle: (chatId: string, title: string) => {
        set((state) => ({
          chats: state.chats.map((chat) =>
            chat.id === chatId ? { ...chat, title, updatedAt: Date.now() } : chat
          ),
        }));
      },
      
      deleteChat: (chatId: string) => {
        set((state) => {
          const newChats = state.chats.filter((chat) => chat.id !== chatId);
          const newCurrentChatId =
            state.currentChatId === chatId
              ? newChats[0]?.id || null
              : state.currentChatId;
          
          return {
            chats: newChats,
            currentChatId: newCurrentChatId,
          };
        });
      },
      
      setStreaming: (isStreaming: boolean) => {
        set({ isStreaming });
      },
      
      clearAllChats: () => {
        set({ chats: [], currentChatId: null });
      },
    }),
    {
      name: 'pediatric-chat-storage',
      version: 1,
    }
  )
);
