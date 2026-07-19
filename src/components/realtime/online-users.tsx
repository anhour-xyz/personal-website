"use client";
import React, { useContext, useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { motion } from "motion/react";

import { SocketContext, Message } from "@/contexts/socketio";
import { useToast } from "@/components/ui/use-toast";
import { Users2, Hash, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { ChatMessageList } from "./components/chat-message-list";
import { ChatInput } from "./components/chat-input";
import type { ProcessedCommand } from "./components/slash-command-menu";
import { EditProfileModal } from "./components/edit-profile-modal";
import { AdminPasswordDialog } from "./components/admin-password-dialog";
import { THEME } from "./constants";
import { getAvatarUrl } from "@/lib/avatar";

type ConnectionStatus = "connected" | "connecting" | "disconnected";

const OnlineUsers = () => {
  const { socket, users: _users, msgs, hasMoreMessages, loadingHistory, fetchOlderMessages, initStatus, fetchInitialMessages } = useContext(SocketContext);
  const users = Array.from(_users.values());
  const [isOpen, setIsOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [replyTarget, setReplyTarget] = useState<Message | null>(null);
  const [editTarget, setEditTarget] = useState<Message | null>(null);
  const [showAdminDialog, setShowAdminDialog] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>("connecting");
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [unreads, setUnreads] = useState(0);
  const chatContainer = useRef<HTMLDivElement>(null);
  const isAtBottomRef = useRef(isAtBottom);
  const prevFirstMsgId = useRef(msgs[0]?.id ? String(msgs[0].id) : undefined);

  const currentUser = users.find(u => u.socketId === socket?.id);
  const { toast } = useToast();

  // Driven by the server's "warning" event when msg-send is rate limited
  const [rateLimitedUntil, setRateLimitedUntil] = useState<number | null>(null);

  useEffect(() => {
    isAtBottomRef.current = isAtBottom;
  }, [isAtBottom]);

  useEffect(() => {
    if (!socket) {
      setConnectionStatus("disconnected");
      return;
    }

    setConnectionStatus(socket.connected ? "connected" : "connecting");

    const onConnect = () => setConnectionStatus("connected");
    const onDisconnect = () => setConnectionStatus("disconnected");
    const onConnecting = () => setConnectionStatus("connecting");

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onConnecting);
    socket.io.on("reconnect_attempt", onConnecting);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onConnecting);
      socket.io.off("reconnect_attempt", onConnecting);
    };
  }, [socket]);

  const scrollToBottom = useCallback((smooth = true) => {
    if (!chatContainer.current) return;
    const viewport = chatContainer.current.querySelector('[data-radix-scroll-area-viewport]') as HTMLElement;
    if (!viewport) return;

    viewport.scrollTo({
      top: viewport.scrollHeight,
      behavior: smooth ? "smooth" : "auto",
    });
    setUnreads(0);
    setShowScrollButton(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => scrollToBottom(false), 100);
    return () => clearTimeout(timer);
  }, [isOpen, scrollToBottom]);

  useEffect(() => {
    const firstMsgId = msgs[0]?.id ? String(msgs[0].id) : undefined;

    if (prevFirstMsgId.current && firstMsgId !== prevFirstMsgId.current) {
      const prevEl = document.getElementById(`msg-${prevFirstMsgId.current}`);
      if (prevEl) {
        requestAnimationFrame(() => {
          prevEl.scrollIntoView({ behavior: "auto", block: "start" });
        });
      }
    }

    prevFirstMsgId.current = firstMsgId;
  }, [msgs]);

  useEffect(() => {
    const container = chatContainer.current;
    if (!container) return;

    const viewport = container.querySelector('[data-radix-scroll-area-viewport]') as HTMLElement;
    if (!viewport) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = viewport;
      const atBottom = scrollHeight - scrollTop - clientHeight < 20;

      setIsAtBottom(atBottom);

      if (atBottom) {
        setUnreads(0);
        setShowScrollButton(false);
      } else {
        setShowScrollButton(true);
      }
    };

    viewport.addEventListener("scroll", handleScroll);
    return () => viewport.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  useEffect(() => {
    if (msgs.length === 0) return;

    const lastMsg = msgs[msgs.length - 1];
    const lastMsgSessionId = "sessionId" in lastMsg ? lastMsg.sessionId : undefined;
    const isMe = lastMsgSessionId === currentUser?.id;

    if (isAtBottomRef.current || isMe) {
      scrollToBottom(true);
    } else {
      setUnreads(prev => prev + 1);
    }
  }, [msgs, currentUser?.id, scrollToBottom]);

  // Listen for server rate limit warnings and show the cooldown banner
  useEffect(() => {
    if (!socket) return;
    const onWarning = (data: { message: string }) => {
      if (data.message.includes("msg-send")) {
        setRateLimitedUntil(Date.now() + 10_000);
      }
    };
    socket.on("warning", onWarning);
    return () => { socket.off("warning", onWarning); };
  }, [socket]);

  const handleEditLastMessage = useCallback(() => {
    if (!currentUser) return;
    const fiveMinAgo = Date.now() - 5 * 60 * 1000;
    for (let i = msgs.length - 1; i >= 0; i--) {
      const item = msgs[i];
      if ("type" in item && item.type === "system") continue;
      const msg = item as Message;
      if (msg.sessionId !== currentUser.id) continue;
      if (new Date(msg.createdAt).getTime() < fiveMinAgo) break;
      setEditTarget(msg);
      return;
    }
  }, [msgs, currentUser]);

  const handleCommand = (cmd: ProcessedCommand) => {
    if (cmd.type === "admin") {
      setShowAdminDialog(true);
      return;
    }
    if (editTarget) {
      socket?.emit("msg-edit", { id: editTarget.id, content: cmd.content });
      setEditTarget(null);
      return;
    }

    socket?.emit("msg-send", {
      content: cmd.content,
      ...(replyTarget && { replyTo: replyTarget.id }),
    });
    setReplyTarget(null);
  };

  const updateProfile = ({ name, avatar, color }: { name: string; avatar: string, color?: string }) => {
    socket?.emit("update-user", {
      username: name,
      avatar,
      color
    });
    localStorage.setItem("username", name);
    localStorage.setItem("avatar", avatar);
    if (color) localStorage.setItem("color", color);
    const { dismiss } = toast({ title: "Profile updated" });
    setTimeout(dismiss, 3000);
  };

  // Feature 6: Keyboard shortcut Ctrl+/ to toggle chat
  const toggleOpen = useCallback(() => {
    setIsOpen(prev => {
      if (!prev) fetchInitialMessages();
      return !prev;
    });
  }, [fetchInitialMessages]);

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "/") {
        e.preventDefault();
        toggleOpen();
      }
    };
    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, [toggleOpen]);

  return (
    <>
      <Popover
        open={isOpen}
        onOpenChange={(newOpen) => {
          // Prevent popover from closing while the profile modal is open (clicks outside)
          if (!newOpen && isEditingProfile) return;
          setIsOpen(newOpen);
          if (newOpen) fetchInitialMessages();
        }}
      >
        <div className="flex items-center gap-2">
          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    className={cn(
                      "mr-4 h-11 w-12 shadow-lg transition-all duration-300 z-50 p-0",
                      "bg-background/20 hover:bg-background/80 backdrop-blur-sm border-2 border-white/30 rounded-lg",
                      !isOpen && unreads > 0 && "animate-pulse border-green-500/50"
                    )}
                  >
                    <div className="relative flex items-center justify-center w-full h-full">
                      <div className="relative">
                        <motion.div
                          initial={{ scale: 0.5, opacity: 1 }}
                          animate={{ scale: [0.1, 2], opacity: [1, 0] }}
                          transition={{
                            duration: .4,
                            delay: 0,
                            ease: "easeOut",
                            repeat: Infinity,
                            repeatDelay: 2,
                          }}
                          className={cn("absolute -inset-1 rounded-full", unreads > 0 ? "bg-green-500/40" : "bg-transparent")}
                        />
                        <Users2 className="w-6 h-6" />
                      </div>

                      <span className={cn(
                        "absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold transition-colors",
                        unreads > 0 ? "bg-green-500 text-white" : "hidden"
                      )}>
                        {unreads}
                      </span>
                    </div>
                  </Button>
                </PopoverTrigger>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>Chat <kbd className="ml-1 text-[10px] opacity-60">Ctrl+/</kbd></p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <PopoverContent
          className={cn(
            "w-80 min-h-[400px] sm:w-96 p-0 border-none shadow-2xl overflow-hidden rounded-xl mr-4 mb-4 flex flex-col",
            THEME.bg.primary,
            THEME.text.primary
          )}
          side="top"
          onEscapeKeyDown={(e) => e.preventDefault()}
        >
          {/* Header */}
          <div className={cn("h-12 flex items-center justify-between px-4 shadow-sm border-b shrink-0", THEME.bg.secondary, THEME.border.primary)}>
            <div className={cn("flex items-center gap-2 font-semibold", THEME.text.header)}>
              <Hash className={cn("w-5 h-5", THEME.text.secondary)} />
              <span>general</span>
              {/* Feature 2: Connection status indicator */}
              <div className="flex items-center gap-1.5">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  connectionStatus === "connected" && "bg-green-500",
                  connectionStatus === "connecting" && "bg-yellow-500 animate-pulse",
                  connectionStatus === "disconnected" && "bg-red-500",
                )} />
                {connectionStatus !== "connected" && (
                  <span className={cn("text-[10px] font-normal", THEME.text.secondary)}>
                    {connectionStatus === "connecting" ? "Connecting..." : "Disconnected"}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center">
              {currentUser && (
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "h-9 w-9 p-0 gap-2 transition-colors rounded-full",
                    THEME.bg.hover,
                    THEME.text.secondary,
                    "hover:text-[#060607] dark:hover:text-white"
                  )}
                  onClick={() => setIsEditingProfile(true)}
                  title="Edit Profile"
                >
                  <div className="relative w-8 h-8">
                    <img
                      src={getAvatarUrl(currentUser.avatar)}
                      alt={currentUser.name}
                      className="w-full h-full rounded-full ring-1 ring-black/10 dark:ring-white/10"
                      style={{ backgroundColor: currentUser.color || '#60a5fa' }}
                    />
                    <div className="absolute -bottom-1 -right-1 bg-[#5865f2] rounded-full border-2 border-[var(--bg-primary)]">
                      <Settings className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </Button>
              )}
            </div>
          </div>

          <div className={cn("relative flex flex-col flex-1", THEME.bg.primary)}>
            <ChatMessageList
              msgs={msgs}
              currentUser={currentUser}
              chatContainerRef={chatContainer}
              showScrollButton={showScrollButton}
              unreads={unreads}
              scrollToBottom={scrollToBottom}
              onReply={setReplyTarget}
              onEdit={setEditTarget}
              hasMoreMessages={hasMoreMessages}
              loadingHistory={loadingHistory}
              onLoadMore={fetchOlderMessages}
              initStatus={initStatus}
            />

            <ChatInput
              onSendMessage={handleCommand}
              placeholder="Message #general"
              replyTarget={replyTarget}
              onCancelReply={() => setReplyTarget(null)}
              editTarget={editTarget}
              onCancelEdit={() => setEditTarget(null)}
              onEditLastMessage={handleEditLastMessage}
              rateLimitedUntil={rateLimitedUntil}
            />

          </div>

        </PopoverContent>
      </Popover>

      {currentUser && (
        <EditProfileModal
          user={currentUser}
          isOpen={isEditingProfile}
          onClose={() => setIsEditingProfile(false)}
          updateProfile={updateProfile}
        />
      )}

      <AdminPasswordDialog
        isOpen={showAdminDialog}
        onClose={() => setShowAdminDialog(false)}
        onSubmit={(password) => socket?.emit("admin-auth", { password })}
      />
    </>
  );
};

export default OnlineUsers;
