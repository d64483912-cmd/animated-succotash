import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { useChatStore } from '../../stores/chatStore';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { cn } from '../../lib/utils';

// Simulated AI responses for demonstration
const SAMPLE_RESPONSES: Record<string, string> = {
  default: `I'm PedioChat, your pediatric medical education assistant. I can help you with:

- **Medication dosing calculations** - Use the Dosing Calculator in the sidebar for precise calculations
- **Growth chart interpretations** - Access Growth Charts to plot percentiles
- **Differential diagnoses** - Get DDx assistance for common pediatric presentations
- **Clinical guidelines** - Quick reference for AAP guidelines, PALS algorithms, and more

What would you like to learn about today?`,
  
  dose: `For pediatric dosing calculations, I recommend using the **Dosing Calculator** tool in the sidebar for the most accurate results.

**Common Pediatric Medications:**

**Acetaminophen (Tylenol)**
- Dose: 10-15 mg/kg every 4-6 hours
- Max: 75 mg/kg/day (not to exceed 4g/day)

**Ibuprofen (Motrin/Advil)**
- Dose: 5-10 mg/kg every 6-8 hours
- Max: 40 mg/kg/day
- Age restriction: ≥6 months

**Amoxicillin**
- Dose: 20-40 mg/kg/day divided q8h
- Higher dose (80-90 mg/kg/day) for resistant strep or otitis media

Would you like me to calculate a specific dose? Please provide:
- Medication name
- Child's weight (kg or lbs)
- Clinical indication`,

  growth: `**Growth Chart Percentiles**

Growth charts help assess a child's physical growth compared to peers. Here's what you need to know:

**Key Percentiles:**
- 3rd, 5th, 10th, 25th, 50th (median), 75th, 90th, 95th, 97th

**Interpretation:**
- **50th percentile**: Child is at the median (half of children same age/sex are larger, half smaller)
- **Below 5th percentile**: May warrant evaluation for growth delay
- **Above 95th percentile**: May warrant evaluation for obesity (if weight/BMI)
- **Trend matters more than single point** - consistent growth along a percentile curve is reassuring

**What to Plot:**
- 0-36 months: Weight, length, head circumference
- 2-20 years: Weight, height, BMI

Use the **Growth Charts** tool in the sidebar to calculate specific percentiles!`,

  fever: `**Approach to Fever in Children**

**Important Considerations:**

**By Age:**
- **<3 months**: Any fever ≥38°C (100.4°F) requires immediate evaluation (risk of serious bacterial infection)
- **3-36 months**: Focus on source identification, assess for occult bacteremia
- **>36 months**: Usually viral, focus on clinical appearance

**Common Differential Diagnosis:**

**Fever + Rash:**
- Viral exanthem (most common)
- Scarlet fever
- Kawasaki disease
- Meningococcemia (petechial rash - emergent!)

**Fever + Respiratory symptoms:**
- Viral URI (most common)
- Pneumonia
- Bronchiolitis (infants)

**Fever + Ear pain:**
- Acute otitis media

**Red Flags:**
- Ill-appearing, lethargic
- Poor feeding/hydration
- Petechial rash
- Stiff neck
- Age <3 months

Would you like to use the **Differential Diagnosis** tool for a specific presentation?`,
};

function getAIResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('dose') || lowerMessage.includes('dosing') || 
      lowerMessage.includes('medication') || lowerMessage.includes('mg/kg') ||
      lowerMessage.includes('acetaminophen') || lowerMessage.includes('ibuprofen')) {
    return SAMPLE_RESPONSES.dose;
  }
  
  if (lowerMessage.includes('growth') || lowerMessage.includes('percentile') || 
      lowerMessage.includes('chart')) {
    return SAMPLE_RESPONSES.growth;
  }
  
  if (lowerMessage.includes('fever') || lowerMessage.includes('rash') || 
      lowerMessage.includes('differential')) {
    return SAMPLE_RESPONSES.fever;
  }
  
  return SAMPLE_RESPONSES.default;
}

export function ChatInput() {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { currentChatId, createNewChat, addMessage, setStreaming } = useChatStore();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [input]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;

    // Get or create chat
    const chatId = currentChatId || createNewChat();

    // Add user message
    addMessage(chatId, {
      role: 'user',
      content: input.trim(),
    });

    const userInput = input.trim();
    setInput('');

    // Simulate streaming response
    setStreaming(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const response = getAIResponse(userInput);
    
    // Add AI response
    addMessage(chatId, {
      role: 'assistant',
      content: response,
    });
    
    setStreaming(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="border-t border-border bg-background">
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto p-4">
        <div className="relative flex items-end gap-2">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Send a message..."
            className={cn(
              'min-h-[52px] max-h-[200px] resize-none pr-12',
              'focus-visible:ring-2 focus-visible:ring-ring'
            )}
            rows={1}
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim()}
            className={cn(
              'absolute right-2 bottom-2 h-8 w-8',
              'transition-all duration-150',
              input.trim() ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            )}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">
          Press Enter to send, Shift+Enter for new line
        </p>
      </form>
    </div>
  );
}
