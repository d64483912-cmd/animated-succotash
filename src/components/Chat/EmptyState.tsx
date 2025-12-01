import { Sparkles, Pill, LineChart, Stethoscope } from 'lucide-react';
import { useChatStore } from '../../stores/chatStore';
import { useUIStore } from '../../stores/uiStore';

export function EmptyState() {
  const { currentChatId, createNewChat } = useChatStore();
  const { openModal } = useUIStore();

  const handleSuggestion = (text: string) => {
    const chatId = currentChatId || createNewChat();
    // Add the suggestion as a user message
    useChatStore.getState().addMessage(chatId, {
      role: 'user',
      content: text,
    });
  };

  const suggestions = [
    {
      icon: Pill,
      text: 'Calculate acetaminophen dose for a 15kg child',
      action: () => handleSuggestion('Calculate acetaminophen dose for a 15kg child'),
    },
    {
      icon: LineChart,
      text: 'Explain growth chart percentiles',
      action: () => handleSuggestion('Explain growth chart percentiles'),
    },
    {
      icon: Stethoscope,
      text: 'Differential for 3yo with fever and rash',
      action: () => handleSuggestion('Differential diagnosis for 3 year old with fever and rash'),
    },
  ];

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="p-4 rounded-full bg-primary/10">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold">PedioChat</h1>
          <p className="text-muted-foreground">
            Your AI assistant for pediatric medical education
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {suggestions.map((suggestion, index) => {
            const Icon = suggestion.icon;
            return (
              <button
                key={index}
                onClick={suggestion.action}
                className="p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-accent transition-all group text-left"
              >
                <Icon className="w-5 h-5 text-primary mb-2" />
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {suggestion.text}
                </p>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground">
          Access medical tools from the sidebar or start a conversation
        </p>
      </div>
    </div>
  );
}
