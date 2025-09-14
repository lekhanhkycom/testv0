"use client"

import { useState } from "react"
import { Bell, Settings, MoreHorizontal } from "lucide-react"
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

const notifications = [
  {
    id: 1,
    type: "like",
    user: {
      name: "Sarah Johnson",
      avatar: "/placeholder.svg?key=sarah",
      initials: "SJ",
    },
    content: "liked your photo",
    timestamp: "5 minutes ago",
    isRead: false,
  },
  {
    id: 2,
    type: "comment",
    user: {
      name: "Mike Chen",
      avatar: "/placeholder.svg?key=mike",
      initials: "MC",
    },
    content: "commented on your post",
    timestamp: "1 hour ago",
    isRead: false,
  },
  {
    id: 3,
    type: "friend_request",
    user: {
      name: "Emma Wilson",
      avatar: "/placeholder.svg?key=emma",
      initials: "EW",
    },
    content: "sent you a friend request",
    timestamp: "2 hours ago",
    isRead: true,
  },
  {
    id: 4,
    type: "share",
    user: {
      name: "David Brown",
      avatar: "/placeholder.svg?key=david",
      initials: "DB",
    },
    content: "shared your post",
    timestamp: "3 hours ago",
    isRead: true,
  },
  {
    id: 5,
    type: "mention",
    user: {
      name: "Lisa Garcia",
      avatar: "/placeholder.svg?key=lisa",
      initials: "LG",
    },
    content: "mentioned you in a comment",
    timestamp: "5 hours ago",
    isRead: true,
  },
]

export function NotificationsDropdown() {
  const [notificationList, setNotificationList] = useState(notifications)
  const unreadCount = notificationList.filter((n) => !n.isRead).length

  const markAsRead = (id: number) => {
    setNotificationList((prev) =>
      prev.map((notification) => (notification.id === id ? { ...notification, isRead: true } : notification)),
    )
  }

  const markAllAsRead = () => {
    setNotificationList((prev) => prev.map((notification) => ({ ...notification, isRead: true })))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-full">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center p-0">
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-80 p-0">
        <DropdownMenuHeader className="p-4 pb-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">Notifications</h3>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="w-8 h-8" onClick={markAllAsRead}>
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DropdownMenuHeader>

        <DropdownMenuSeparator />

        <div className="max-h-96 overflow-y-auto">
          {notificationList.map((notification) => (
            <DropdownMenuItem
              key={notification.id}
              className={`p-4 cursor-pointer ${!notification.isRead ? "bg-accent/50" : ""}`}
              onClick={() => markAsRead(notification.id)}
            >
              <div className="flex gap-3 w-full">
                <Avatar className="w-10 h-10 flex-shrink-0">
                  <AvatarImage src={notification.user.avatar || "/placeholder.svg"} alt={notification.user.name} />
                  <AvatarFallback>{notification.user.initials}</AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-semibold">{notification.user.name}</span>{" "}
                    <span className="text-muted-foreground">{notification.content}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{notification.timestamp}</p>
                </div>

                {!notification.isRead && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />}

                <Button variant="ghost" size="icon" className="w-6 h-6 flex-shrink-0">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </DropdownMenuItem>
          ))}
        </div>

        <DropdownMenuSeparator />

        <div className="p-2">
          <Button variant="ghost" className="w-full text-primary">
            See all notifications
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
