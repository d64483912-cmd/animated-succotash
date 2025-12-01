import { Plus, MessageSquare, Pill, LineChart, Stethoscope, BookOpen, Moon, Sun, Menu } from 'lucide-react';
import { useChatStore } from '../../stores/chatStore';
import { useUIStore } from '../../stores/uiStore';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '../../lib/utils';
import { ChatHistory } from './ChatHistory';

export function Sidebar() {
  const { createNewChat } = useChatStore();
  const { sidebarOpen, toggleSidebar, theme, toggleTheme, openModal } = useUIStore();

  const handleNewChat = () => {
    createNewChat();
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:relative inset-y-0 left-0 z-50 flex flex-col w-[260px] transition-transform duration-200 ease-in-out',
          'bg-[hsl(var(--sidebar-background))] text-[hsl(var(--sidebar-foreground))]',
          !sidebarOpen && '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-3 border-b border-white/10">
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 hover:bg-white/5 rounded-md transition-colors"
            aria-label="Close sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-sm font-semibold">PedioChat</h1>
        </div>

        {/* New Chat Button */}
        <div className="p-2">
          <Button
            onClick={handleNewChat}
            className="w-full justify-start gap-2 bg-transparent hover:bg-white/5 border border-white/10 text-sidebar-foreground"
            variant="outline"
          >
            <Plus className="w-4 h-4" />
            New Chat
          </Button>
        </div>

        {/* Chat History */}
        <ScrollArea className="flex-1 px-2">
          <ChatHistory />
        </ScrollArea>

        {/* Medical Shortcuts */}
        <div className="p-2 border-t border-white/10">
          <p className="text-xs font-semibold text-sidebar-foreground/60 mb-2 px-2">
            Medical Tools
          </p>
          <div className="space-y-1">
            <Button
              onClick={() => openModal('dosing')}
              variant="ghost"
              className="w-full justify-start gap-2 text-sm text-sidebar-foreground hover:bg-white/5"
            >
              <Pill className="w-4 h-4" />
              Dosing Calculator
            </Button>
            <Button
              onClick={() => openModal('growth')}
              variant="ghost"
              className="w-full justify-start gap-2 text-sm text-sidebar-foreground hover:bg-white/5"
            >
              <LineChart className="w-4 h-4" />
              Growth Charts
            </Button>
            <Button
              onClick={() => openModal('differential')}
              variant="ghost"
              className="w-full justify-start gap-2 text-sm text-sidebar-foreground hover:bg-white/5"
            >
              <Stethoscope className="w-4 h-4" />
              Differential Dx
            </Button>
            <Button
              onClick={() => openModal('guidelines')}
              variant="ghost"
              className="w-full justify-start gap-2 text-sm text-sidebar-foreground hover:bg-white/5"
            >
              <BookOpen className="w-4 h-4" />
              Guidelines
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-2 border-t border-white/10">
          <Button
            onClick={toggleTheme}
            variant="ghost"
            className="w-full justify-start gap-2 text-sm text-sidebar-foreground hover:bg-white/5"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-4 h-4" />
                Dark Mode
              </>
            ) : (
              <>
                <Sun className="w-4 h-4" />
                Light Mode
              </>
            )}
          </Button>
        </div>
      </aside>
    </>
  );
}
