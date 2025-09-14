"use client"

import type React from "react"
import { MoreHorizontal, Search, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

interface ChatWindowProps {
  name: string
  avatar: string
  onClose: () => void
  style?: React.CSSProperties
}

function ChatWindow({ name, avatar, onClose, style }: ChatWindowProps) {
  const [message, setMessage] = useState("")
  const [isMinimized, setIsMinimized] = useState(false)

  return (
    <div
      className={`w-80 bg-card border border-border rounded-t-lg shadow-lg flex flex-col ${
        isMinimized ? "h-12" : "h-96"
      }`}
      style={style}
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-muted/50 rounded-t-lg">
        <div className="flex items-center gap-2">
          <Avatar className="w-8 h-8">
            <AvatarImage src={avatar || "/placeholder.svg"} alt={name} />
            <AvatarFallback>
              {name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium text-sm">{name}</span>
        </div>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMinimized(!isMinimized)}
            className="h-6 w-6 p-0 hover:bg-muted"
          >
            <Minus className="w-3 h-3" />
          </Button>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-6 w-6 p-0 hover:bg-muted">
            ×
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Chat Messages */}
          <div className="flex-1 p-3 overflow-y-auto">
            <div className="text-center text-muted-foreground text-sm">Start a conversation with {name}</div>
          </div>

          {/* Chat Input */}
          <div className="p-3 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 px-3 py-2 text-sm bg-muted rounded-full border-0 focus:outline-none focus:ring-1 focus:ring-primary"
                onKeyPress={(e) => {
                  if (e.key === "Enter" && message.trim()) {
                    // Handle send message
                    setMessage("")
                  }
                }}
              />
              <Button size="sm" className="rounded-full px-3" disabled={!message.trim()}>
                Send
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export function RightSidebar() {
  const [openChats, setOpenChats] = useState<Array<{ id: number; name: string; avatar: string }>>([])

  const openChatWindow = (contact: { name: string }, index: number) => {
    const chatExists = openChats.find((chat) => chat.id === index)
    if (!chatExists) {
      const newChat = {
        id: index,
        name: contact.name,
        avatar: `/avatars/avatar-${(index % 10) + 1}.jpg`,
      }
      setOpenChats((prev) => [...prev, newChat])
    }
  }

  const closeChatWindow = (chatId: number) => {
    setOpenChats((prev) => prev.filter((chat) => chat.id !== chatId))
  }

  return (
    <>
      <aside className="hidden xl:block w-80 h-screen sticky top-16 overflow-y-auto">
        <div className="p-4 space-y-4">
          {/* Sponsored */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-muted-foreground text-sm font-medium">Sponsored</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-3">
                <img src="/sponsored-ad.jpg" alt="Ad" className="w-20 h-20 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">Learn Web Development</h4>
                  <p className="text-muted-foreground text-xs">codecademy.com</p>
                </div>
                <Button variant="ghost" size="icon" className="w-6 h-6">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Contacts */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-muted-foreground text-sm font-medium">Contacts</CardTitle>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="w-6 h-6">
                    <Search className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-6 h-6">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { name: "Sarah Johnson", online: true },
                { name: "Mike Chen", online: true },
                { name: "Emma Wilson", online: false },
                { name: "David Brown", online: true },
                { name: "Lisa Garcia", online: false },
                { name: "Tom Anderson", online: true },
                { name: "Anna Martinez", online: false },
                { name: "Chris Taylor", online: true },
              ].map((contact, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start gap-3 p-2 h-auto"
                  onClick={() => openChatWindow(contact, index)}
                >
                  <div className="relative">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={`/avatars/avatar-${(index % 10) + 1}.jpg`} alt={contact.name} />
                      <AvatarFallback>
                        {contact.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    {contact.online && (
                      <Badge className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-card p-0" />
                    )}
                  </div>
                  <span className="text-sm font-medium">{contact.name}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Group Conversations */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-muted-foreground text-sm font-medium">Group conversations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="ghost" className="w-full justify-start gap-3 p-2 h-auto">
                <div className="w-8 h-8 bg-purple-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">W</span>
                </div>
                <span className="text-sm font-medium">Work Team</span>
              </Button>

              <Button variant="ghost" className="w-full justify-start gap-3 p-2 h-auto">
                <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">F</span>
                </div>
                <span className="text-sm font-medium">Family Chat</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </aside>

      <div className="fixed bottom-0 right-4 flex gap-2 z-50">
        {openChats.map((chat, index) => (
          <ChatWindow
            key={chat.id}
            name={chat.name}
            avatar={chat.avatar}
            onClose={() => closeChatWindow(chat.id)}
            style={{
              position: "fixed",
              bottom: 0,
              right: `${16 + index * 328}px`, // 16px base margin + 320px width + 8px gap per window
              zIndex: 50,
            }}
          />
        ))}
      </div>
    </>
  )
}
