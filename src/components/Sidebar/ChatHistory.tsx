import { useState } from 'react';
import { MessageSquare, Trash2, Edit2, Check, X } from 'lucide-react';
import { useChatStore } from '../../stores/chatStore';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

export function ChatHistory() {
  const { chats, currentChatId, setCurrentChat, deleteChat, updateChatTitle } = useChatStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const handleStartEdit = (chatId: string, currentTitle: string) => {
    setEditingId(chatId);
    setEditTitle(currentTitle);
  };

  const handleSaveEdit = (chatId: string) => {
    if (editTitle.trim()) {
      updateChatTitle(chatId, editTitle.trim());
    }
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const handleDelete = (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Delete this chat?')) {
      deleteChat(chatId);
    }
  };

  return (
    <div className="space-y-1 py-2">
      {chats.length === 0 ? (
        <p className="text-xs text-sidebar-foreground/50 text-center py-4">
          No chat history
        </p>
      ) : (
        chats.map((chat) => (
          <div
            key={chat.id}
            className={cn(
              'group relative rounded-md transition-colors',
              currentChatId === chat.id
                ? 'bg-white/10'
                : 'hover:bg-white/5'
            )}
          >
            {editingId === chat.id ? (
              <div className="flex items-center gap-1 px-2 py-2">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="flex-1 bg-white/10 border border-white/20 rounded px-2 py-1 text-xs text-sidebar-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveEdit(chat.id);
                    if (e.key === 'Escape') handleCancelEdit();
                  }}
                />
                <button
                  onClick={() => handleSaveEdit(chat.id)}
                  className="p-1 hover:bg-white/10 rounded"
                >
                  <Check className="w-3 h-3" />
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="p-1 hover:bg-white/10 rounded"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCurrentChat(chat.id)}
                className="w-full flex items-start gap-2 px-2 py-2 text-left"
              >
                <MessageSquare className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="flex-1 text-sm truncate text-sidebar-foreground">
                  {chat.title}
                </span>
                <div className="hidden group-hover:flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStartEdit(chat.id, chat.title);
                    }}
                    className="p-1 hover:bg-white/10 rounded"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => handleDelete(chat.id, e)}
                    className="p-1 hover:bg-white/10 rounded text-destructive"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
