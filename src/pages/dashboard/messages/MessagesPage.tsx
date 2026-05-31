import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Send, ArrowLeft, Briefcase, MoreHorizontal, Phone, Video, Paperclip, Smile, Circle } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';
import { mockConversations, type Conversation, type Message } from '@/data/mock-messages';
import { useAuthStore } from '@/store/authStore';

function ConversationList({
  conversations,
  selectedId,
  onSelect,
  search,
  onSearchChange,
}: {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  search: string;
  onSearchChange: (v: string) => void;
}) {
  const filtered = conversations.filter((c) =>
    !search || c.participantName.toLowerCase().includes(search.toLowerCase()) || c.jobTitle?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-9 pl-9 pr-4 bg-surface-hover rounded-lg text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent border border-transparent"
          />
        </div>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto">
        {filtered.map((conv) => (
          <button
            key={conv.id}
            onClick={() => onSelect(conv.id)}
            className={`w-full flex items-start gap-3 p-4 text-left transition-colors cursor-pointer border-b border-border-light ${
              selectedId === conv.id
                ? 'bg-accent-light/50'
                : 'hover:bg-surface-hover'
            }`}
          >
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center text-sm font-bold text-accent">
                {conv.participantName.split(' ').map((n) => n[0]).join('')}
              </div>
              {conv.isOnline && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-success border-2 border-white" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-text-primary truncate">{conv.participantName}</p>
                <span className="text-[10px] text-text-muted flex-shrink-0">{conv.lastMessageTime}</span>
              </div>
              {conv.jobTitle && (
                <p className="text-[10px] text-accent font-medium mt-0.5 flex items-center gap-1">
                  <Briefcase className="w-2.5 h-2.5" />{conv.jobTitle}
                </p>
              )}
              <p className="text-xs text-text-muted mt-0.5 truncate">{conv.lastMessage}</p>
            </div>

            {conv.unreadCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                {conv.unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function ChatView({ conversation, onBack }: { conversation: Conversation; onBack: () => void }) {
  const [messages, setMessages] = useState<Message[]>(conversation.messages);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    setMessages(conversation.messages);
  }, [conversation.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg: Message = {
      id: `m${Date.now()}`,
      senderId: 'me',
      text: input.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: true,
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="flex items-center gap-3 p-4 border-b border-border bg-white">
        <button onClick={onBack} className="lg:hidden p-1.5 text-text-muted hover:text-text-primary cursor-pointer">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center text-sm font-bold text-accent">
            {conversation.participantName.split(' ').map((n) => n[0]).join('')}
          </div>
          {conversation.isOnline && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-success border-2 border-white" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-text-primary">{conversation.participantName}</p>
          <p className="text-xs text-text-muted">{conversation.participantTitle}</p>
        </div>
        {conversation.jobTitle && (
          <Badge variant="accent" size="sm" className="hidden sm:flex items-center gap-1">
            <Briefcase className="w-3 h-3" />{conversation.jobTitle}
          </Badge>
        )}
        <div className="flex items-center gap-1">
          <button className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg cursor-pointer"><Phone className="w-4 h-4" /></button>
          <button className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg cursor-pointer"><Video className="w-4 h-4" /></button>
          <button className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg cursor-pointer"><MoreHorizontal className="w-4 h-4" /></button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAFAFA]">
        {/* Job context banner */}
        {conversation.jobTitle && (
          <div className="flex items-center justify-center">
            <div className="bg-white border border-border rounded-full px-4 py-1.5 text-xs text-text-muted flex items-center gap-1.5">
              <Briefcase className="w-3 h-3" /> Conversation about: <strong className="text-text-primary">{conversation.jobTitle}</strong>
            </div>
          </div>
        )}

        {messages.map((msg, i) => {
          const isMe = msg.senderId === 'me';
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  isMe
                    ? 'bg-accent text-white rounded-br-md'
                    : 'bg-white border border-border text-text-primary rounded-bl-md'
                }`}
              >
                <p>{msg.text}</p>
                <p className={`text-[10px] mt-1 ${isMe ? 'text-white/60' : 'text-text-muted'} text-right`}>
                  {msg.timestamp}
                </p>
              </div>
            </motion.div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-border bg-white">
        <div className="flex items-center gap-2">
          <button className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg cursor-pointer">
            <Paperclip className="w-4 h-4" />
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..."
              className="w-full h-10 px-4 bg-surface-hover rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent border border-transparent"
            />
          </div>
          <button className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg cursor-pointer">
            <Smile className="w-4 h-4" />
          </button>
          <Button
            size="sm"
            onClick={handleSend}
            disabled={!input.trim()}
            icon={<Send className="w-4 h-4" />}
            className="!rounded-xl"
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}

export function MessagesPage() {
  const [selectedId, setSelectedId] = useState<string | null>(mockConversations[0]?.id || null);
  const [search, setSearch] = useState('');
  const selectedConv = mockConversations.find((c) => c.id === selectedId);

  const totalUnread = mockConversations.reduce((sum, c) => sum + c.unreadCount, 0);

  return (
    <div className="h-[calc(100vh-8rem)]">
      <div className="flex h-full border border-border rounded-2xl overflow-hidden bg-white">
        {/* Sidebar: Conversation List */}
        <div className={`w-full lg:w-[340px] border-r border-border flex-shrink-0 ${selectedId ? 'hidden lg:flex lg:flex-col' : 'flex flex-col'}`}>
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Messages</h2>
              {totalUnread > 0 && (
                <Badge variant="accent" size="sm">{totalUnread} unread</Badge>
              )}
            </div>
          </div>
          <ConversationList
            conversations={mockConversations}
            selectedId={selectedId}
            onSelect={setSelectedId}
            search={search}
            onSearchChange={setSearch}
          />
        </div>

        {/* Main Chat Area */}
        <div className={`flex-1 flex flex-col ${!selectedId ? 'hidden lg:flex' : 'flex'}`}>
          {selectedConv ? (
            <ChatView conversation={selectedConv} onBack={() => setSelectedId(null)} />
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent-light flex items-center justify-center mx-auto mb-4">
                  <Send className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-1">Your messages</h3>
                <p className="text-sm text-text-muted max-w-xs">
                  Select a conversation to start chatting with recruiters and hiring managers.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
