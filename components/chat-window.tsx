"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Phone, Video, Info, Smile, Paperclip, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface Message {
  id: string
  senderId: string
  senderName: string
  senderAvatar: string
  content: string
  timestamp: string
  isOwn: boolean
  type: "text" | "image" | "file"
}

interface Conversation {
  id: string
  name: string
  avatar: string
  lastMessage: string
  timestamp: string
  unreadCount: number
  isOnline: boolean
  isGroup: boolean
}

interface ChatWindowProps {
  conversation: Conversation
}

const mockMessages: Message[] = [
  {
    id: "1",
    senderId: "sarah",
    senderName: "Sarah Johnson",
    senderAvatar: "/placeholder.svg?key=sarah",
    content: "Hey! How's your new project going?",
    timestamp: "10:30 AM",
    isOwn: false,
    type: "text",
  },
  {
    id: "2",
    senderId: "me",
    senderName: "John Doe",
    senderAvatar: "/placeholder.svg?key=user1",
    content: "It's going really well! Just finished the authentication system. Thanks for asking!",
    timestamp: "10:32 AM",
    isOwn: true,
    type: "text",
  },
  {
    id: "3",
    senderId: "sarah",
    senderName: "Sarah Johnson",
    senderAvatar: "/placeholder.svg?key=sarah",
    content: "That's awesome! I'd love to see it when you're ready to share.",
    timestamp: "10:33 AM",
    isOwn: false,
    type: "text",
  },
  {
    id: "4",
    senderId: "me",
    senderName: "John Doe",
    senderAvatar: "/placeholder.svg?key=user1",
    content: "I'll send you a demo link once I deploy it to staging.",
    timestamp: "10:35 AM",
    isOwn: true,
    type: "text",
  },
  {
    id: "5",
    senderId: "sarah",
    senderName: "Sarah Johnson",
    senderAvatar: "/placeholder.svg?key=sarah",
    content: "Perfect! Looking forward to it. Are you using React for the frontend?",
    timestamp: "10:36 AM",
    isOwn: false,
    type: "text",
  },
]

export function ChatWindow({ conversation }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: "me",
      senderName: "John Doe",
      senderAvatar: "/placeholder.svg?key=user1",
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isOwn: true,
      type: "text",
    }

    setMessages([...messages, message])
    setNewMessage("")
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="w-10 h-10">
              <AvatarImage src={conversation.avatar || "/placeholder.svg"} alt={conversation.name} />
              <AvatarFallback>
                {conversation.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            {conversation.isOnline && (
              <Badge className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-card p-0" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-sm">{conversation.name}</h3>
            <p className="text-xs text-muted-foreground">
              {conversation.isOnline ? "Active now" : "Last seen 2 hours ago"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
            <Phone className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
            <Video className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
            <Info className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex gap-2 ${message.isOwn ? "justify-end" : "justify-start"}`}>
            {!message.isOwn && (
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarImage src={message.senderAvatar || "/placeholder.svg"} alt={message.senderName} />
                <AvatarFallback className="text-xs">
                  {message.senderName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            )}

            <div className={`flex flex-col max-w-xs lg:max-w-md ${message.isOwn ? "items-end" : "items-start"}`}>
              <div
                className={`px-4 py-2 rounded-2xl ${
                  message.isOwn ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                <p className="text-sm">{message.content}</p>
              </div>
              <span className="text-xs text-muted-foreground mt-1 px-2">{message.timestamp}</span>
            </div>

            {message.isOwn && (
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarImage src={message.senderAvatar || "/placeholder.svg"} alt={message.senderName} />
                <AvatarFallback className="text-xs">
                  {message.senderName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-border bg-card">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full flex-shrink-0">
            <Paperclip className="w-4 h-4" />
          </Button>

          <div className="flex-1 flex items-center gap-2 bg-muted rounded-full px-4 py-2">
            <Input
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 border-0 bg-transparent focus-visible:ring-0 p-0"
            />
            <Button variant="ghost" size="icon" className="w-6 h-6 rounded-full">
              <Smile className="w-4 h-4" />
            </Button>
          </div>

          {newMessage.trim() ? (
            <Button size="icon" onClick={handleSendMessage} className="w-8 h-8 rounded-full flex-shrink-0">
              <Send className="w-4 h-4" />
            </Button>
          ) : (
            <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full flex-shrink-0">
              <ThumbsUp className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
