"use client"

import { useState } from "react"
import { MessageCircle, Search, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuHeader,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import Link from "next/link"

const recentMessages = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "/placeholder.svg?key=sarah",
    lastMessage: "Hey! How's your new project going?",
    timestamp: "2m",
    unreadCount: 2,
    isOnline: true,
  },
  {
    id: "2",
    name: "Mike Chen",
    avatar: "/placeholder.svg?key=mike",
    lastMessage: "The deployment is ready for review",
    timestamp: "15m",
    unreadCount: 0,
    isOnline: true,
  },
  {
    id: "3",
    name: "Emma Wilson",
    avatar: "/placeholder.svg?key=emma",
    lastMessage: "Thanks for the coffee recommendation!",
    timestamp: "1h",
    unreadCount: 0,
    isOnline: false,
  },
  {
    id: "4",
    name: "David Brown",
    avatar: "/placeholder.svg?key=david",
    lastMessage: "Let's catch up this weekend",
    timestamp: "3h",
    unreadCount: 1,
    isOnline: false,
  },
]

export function MessagesDropdown() {
  const [searchQuery, setSearchQuery] = useState("")
  const totalUnread = recentMessages.reduce((sum, msg) => sum + msg.unreadCount, 0)

  const filteredMessages = recentMessages.filter((msg) => msg.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-full">
          <MessageCircle className="w-5 h-5" />
          {totalUnread > 0 && (
            <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center p-0">
              {totalUnread}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-80 p-0">
        <DropdownMenuHeader className="p-4 pb-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">Messages</h3>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="w-8 h-8">
                <Edit className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="relative mt-3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search messages"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-muted border-0 rounded-full"
            />
          </div>
        </DropdownMenuHeader>

        <DropdownMenuSeparator />

        <div className="max-h-96 overflow-y-auto">
          {filteredMessages.map((message) => (
            <DropdownMenuItem key={message.id} className="p-4 cursor-pointer">
              <div className="flex gap-3 w-full">
                <div className="relative">
                  <Avatar className="w-12 h-12 flex-shrink-0">
                    <AvatarImage src={message.avatar || "/placeholder.svg"} alt={message.name} />
                    <AvatarFallback>
                      {message.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  {message.isOnline && (
                    <Badge className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-card p-0" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-sm truncate">{message.name}</h4>
                    <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{message.lastMessage}</p>
                </div>

                {message.unreadCount > 0 && (
                  <Badge className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center p-0 flex-shrink-0">
                    {message.unreadCount}
                  </Badge>
                )}
              </div>
            </DropdownMenuItem>
          ))}
        </div>

        <DropdownMenuSeparator />

        <div className="p-2">
          <Link href="/messages">
            <Button variant="ghost" className="w-full text-primary">
              See all messages
            </Button>
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
