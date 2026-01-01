

"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BotMessageSquare, Loader2, Send, X } from 'lucide-react';
import { nyayaBot } from '@/ai/flows/nyaya-bot-flow';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';

type Message = {
  role: 'user' | 'model';
  content: string;
};

export default function NyayaBot() {
  const t = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const historyForApi = messages.map(msg => ({
        role: msg.role as 'user' | 'model',
        content: [{text: msg.content}]
      }));

      const response = await nyayaBot({ history: historyForApi, message: input });
      const botMessage: Message = { role: 'model', content: response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: t.nyayaBot.errorTitle,
        description: t.nyayaBot.errorDescription,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg transition-transform duration-300 hover:scale-110"
          size="icon"
        >
          <BotMessageSquare className="h-8 w-8" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        className="w-80 rounded-lg border-none bg-transparent p-0 shadow-none sm:w-96"
        sideOffset={10}
      >
        <Card className="shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <div className="space-y-1">
              <CardTitle className="font-headline text-primary">{t.nyayaBot.popoverTitle}</CardTitle>
              <CardDescription>{t.nyayaBot.popoverDescription}</CardDescription>
            </div>
             <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
             </Button>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-80 w-full p-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                <div className="flex gap-3 text-sm">
                  <div className="flex-shrink-0">
                     <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <BotMessageSquare className="h-5 w-5" />
                     </div>
                  </div>
                  <div className="rounded-lg bg-muted p-3">
                    <p>{t.nyayaBot.welcomeMessage}</p>
                  </div>
                </div>
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex gap-3 text-sm",
                      message.role === 'user' ? 'justify-end' : ''
                    )}
                  >
                    {message.role === 'model' && (
                       <div className="flex-shrink-0">
                         <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <BotMessageSquare className="h-5 w-5" />
                         </div>
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[80%] rounded-lg p-3",
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      )}
                    >
                      <p>{message.content}</p>
                    </div>
                  </div>
                ))}
                 {loading && (
                    <div className="flex gap-3 text-sm">
                        <div className="flex-shrink-0">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                <BotMessageSquare className="h-5 w-5" />
                            </div>
                        </div>
                        <div className="rounded-lg bg-muted p-3 flex items-center">
                            <Loader2 className="h-5 w-5 animate-spin" />
                        </div>
                    </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter className="p-4">
            <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.nyayaBot.inputPlaceholder}
                disabled={loading}
              />
              <Button type="submit" size="icon" disabled={loading}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardFooter>
        </Card>
      </PopoverContent>
    </Popover>
  );
}
