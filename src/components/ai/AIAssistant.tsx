import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, User, CornerDownLeft, MessageSquare, X, Loader2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { chatService, formatTime } from '@/lib/chat';
import type { ChatState, Message } from '../../../worker/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [chatState, setChatState] = useState<ChatState>({
    messages: [],
    sessionId: chatService.getSessionId(),
    isProcessing: false,
    model: 'google-ai-studio/gemini-2.0-flash',
    streamingMessage: ''
  });
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToBottom();
  }, [chatState.messages, chatState.streamingMessage]);
  const loadMessages = useCallback(async () => {
    if (!isOpen) return;
    const response = await chatService.getMessages();
    if (response.success && response.data) {
      setChatState(prev => ({ ...prev, ...response.data }));
    }
  }, [isOpen]);
  useEffect(() => {
    loadMessages();
  }, [isOpen, loadMessages]);
  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || chatState.isProcessing) return;
    const messageContent = input.trim();
    setInput('');
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: messageContent,
      timestamp: Date.now(),
    };
    setChatState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isProcessing: true,
      streamingMessage: '',
    }));
    await chatService.sendMessage(messageContent, chatState.model, (chunk) => {
      setChatState(prev => ({
        ...prev,
        streamingMessage: (prev.streamingMessage || '') + chunk,
      }));
    });
    const response = await chatService.getMessages();
    if (response.success && response.data) {
      setChatState(prev => ({ ...prev, ...response.data, isProcessing: false, streamingMessage: '' }));
    } else {
      setChatState(prev => ({ ...prev, isProcessing: false }));
    }
  };
  return (
    <>
      <Button
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg z-50"
        onClick={() => setIsOpen(true)}
        aria-label="Open AI Assistant"
      >
        <MessageSquare className="h-8 w-8" />
      </Button>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="w-[440px] sm:w-[540px] flex flex-col p-0">
          <SheetHeader className="p-6 border-b">
            <SheetTitle className="flex items-center gap-2 font-display text-2xl">
              <Bot className="h-6 w-6" /> AI Assistant
            </SheetTitle>
            <SheetDescription>
              Ask me anything about Cloudflare AI Gateway.
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="flex-1">
            <div className="p-6 space-y-4">
              {chatState.messages.map((msg) => (
                <div key={msg.id} className={cn('flex items-start gap-3', msg.role === 'user' && 'justify-end')}>
                  {msg.role === 'assistant' && <Bot className="h-6 w-6 text-primary flex-shrink-0" />}
                  <div className={cn('max-w-[80%] rounded-lg p-3 text-sm', msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    <time className="text-xs opacity-60 mt-1 block">{formatTime(msg.timestamp)}</time>
                  </div>
                  {msg.role === 'user' && <User className="h-6 w-6 flex-shrink-0" />}
                </div>
              ))}
              {chatState.streamingMessage && (
                <div className="flex items-start gap-3">
                  <Bot className="h-6 w-6 text-primary flex-shrink-0" />
                  <div className="max-w-[80%] rounded-lg p-3 text-sm bg-muted">
                    <p className="whitespace-pre-wrap">{chatState.streamingMessage}<span className="animate-pulse">|</span></p>
                  </div>
                </div>
              )}
              {chatState.isProcessing && !chatState.streamingMessage && (
                <div className="flex items-start gap-3">
                   <Bot className="h-6 w-6 text-primary flex-shrink-0" />
                   <div className="max-w-[80%] rounded-lg p-3 text-sm bg-muted flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Thinking...</span>
                   </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
          <SheetFooter className="p-4 border-t bg-background">
            <div className="relative w-full">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder="Ask a question..."
                className="pr-12 min-h-[48px]"
                rows={1}
                disabled={chatState.isProcessing}
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2"
                onClick={handleSubmit}
                disabled={!input.trim() || chatState.isProcessing}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="text-xs text-muted-foreground text-center w-full pt-2">
              <AlertTriangle className="inline h-3 w-3 mr-1" />
              AI has usage limits. Responses may be inaccurate.
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}