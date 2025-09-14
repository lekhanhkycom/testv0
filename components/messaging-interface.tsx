"use client"

import { useState } from "react"
import { Search, Edit, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ChatWindow } from "./chat-window"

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

const conversations: Conversation[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "/placeholder.svg?key=sarah",
    lastMessage: "Hey! How's your new project going?",
    timestamp: "2m",
    unreadCount: 2,
    isOnline: true,
    isGroup: false,
  },
  {
    id: "2",
    name: "Work Team",
    avatar: "/placeholder.svg?key=workteam",
    lastMessage: "Mike: The deployment is ready for review",
    timestamp: "15m",
    unreadCount: 0,
    isOnline: false,
    isGroup: true,
  },
  {
    id: "3",
    name: "Emma Wilson",
    avatar: "/placeholder.svg?key=emma",
    lastMessage: "Thanks for the coffee recommendation!",
    timestamp: "1h",
    unreadCount: 0,
    isOnline: true,
    isGroup: false,
  },
  {
    id: "4",
    name: "David Brown",
    avatar: "/placeholder.svg?key=david",
    lastMessage: "Let's catch up this weekend",
    timestamp: "3h",
    unreadCount: 1,
    isOnline: false,
    isGroup: false,
  },
  {
    id: "5",
    name: "Family Group",
    avatar: "/placeholder.svg?key=family",
    lastMessage: "Mom: Don't forget about dinner on Sunday",
    timestamp: "5h",
    unreadCount: 0,
    isOnline: false,
    isGroup: true,
  },
  {
    id: "6",
    name: "Lisa Garcia",
    avatar: "/placeholder.svg?key=lisa",
    lastMessage: "The photos from the trip look amazing!",
    timestamp: "1d",
    unreadCount: 0,
    isOnline: false,
    isGroup: false,
  },
]

export function MessagingInterface() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0])
  const [searchQuery, setSearchQuery] = useState("")

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Conversations Sidebar */}
      <div className="w-80 border-r border-border bg-card flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Messages</h2>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
                <Edit className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search messages"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-muted border-0 rounded-full"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conversation) => (
            <Button
              key={conversation.id}
              variant="ghost"
              className={`w-full justify-start p-4 h-auto rounded-none border-0 ${
                selectedConversation?.id === conversation.id ? "bg-accent" : ""
              }`}
              onClick={() => setSelectedConversation(conversation)}
            >
              <div className="flex items-center gap-3 w-full">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={conversation.avatar || "/placeholder.svg"} alt={conversation.name} />
                    <AvatarFallback>
                      {conversation.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  {conversation.isOnline && (
                    <Badge className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-card p-0" />
                  )}
                </div>

                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-sm truncate">{conversation.name}</h3>
                    <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                </div>

                {conversation.unreadCount > 0 && (
                  <Badge className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center p-0">
                    {conversation.unreadCount}
                  </Badge>
                )}
              </div>
            </Button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1">
        {selectedConversation ? (
          <ChatWindow conversation={selectedConversation} />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <div className="text-center">
              <h3 className="text-lg font-medium mb-2">Select a conversation</h3>
              <p className="text-sm">Choose a conversation from the sidebar to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
