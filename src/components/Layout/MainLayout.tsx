import { Menu } from 'lucide-react';
import { Sidebar } from '../Sidebar/Sidebar';
import { ChatArea } from '../Chat/ChatArea';
import { ChatInput } from '../Chat/ChatInput';
import { DosingCalculator } from '../Medical/DosingCalculator';
import { GrowthCharts } from '../Medical/GrowthCharts';
import { DifferentialDx } from '../Medical/DifferentialDx';
import { Guidelines } from '../Medical/Guidelines';
import { useUIStore } from '../../stores/uiStore';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { useChatStore } from '../../stores/chatStore';
import { Button } from '../ui/button';

export function MainLayout() {
  const { toggleSidebar, sidebarOpen } = useUIStore();
  const { createNewChat } = useChatStore();

  // Keyboard shortcuts
  useKeyboardShortcuts([
    {
      key: 'k',
      ctrlOrCmd: true,
      callback: createNewChat,
    },
    {
      key: 's',
      ctrlOrCmd: true,
      shift: true,
      callback: toggleSidebar,
    },
  ]);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between h-16 px-4 border-b border-border bg-background">
          <div className="flex items-center gap-2">
            {!sidebarOpen && (
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="lg:hidden"
                aria-label="Open sidebar"
              >
                <Menu className="w-5 h-5" />
              </Button>
            )}
            <h2 className="font-semibold text-lg hidden sm:block">
              Pediatric Medical Chat
            </h2>
          </div>

          <div className="text-xs text-muted-foreground hidden md:flex items-center gap-4">
            <kbd className="px-2 py-1 rounded bg-muted border border-border">
              Ctrl+K
            </kbd>
            <span>New Chat</span>
          </div>
        </header>

        {/* Chat Area */}
        <ChatArea />

        {/* Input Area */}
        <ChatInput />
      </div>

      {/* Medical Tool Modals */}
      <DosingCalculator />
      <GrowthCharts />
      <DifferentialDx />
      <Guidelines />
    </div>
  );
}
