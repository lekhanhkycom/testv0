"use client"

import {
  Search,
  Menu,
  Home,
  Users,
  Video,
  Store,
  UserCircle,
  X,
  Clock,
  Bookmark,
  Flag,
  Calendar,
  MessageCircle,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { NotificationsDropdown } from "./notifications-dropdown"
import { MessagesDropdown } from "./messages-dropdown"
import Link from "next/link"
import { mockUsers } from "@/lib/mock-data"
import { useState } from "react"

export function NavigationHeader() {
  const currentUser = mockUsers[0]
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-card border-b border-border shadow-sm">
        <div className="flex items-center justify-between px-4 py-2 max-w-7xl mx-auto">
          {/* Left section - Logo and Search */}
          <div className="flex items-center gap-4 flex-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">f</span>
              </div>
              <span className="font-bold text-xl text-primary hidden sm:block">Facebook</span>
            </Link>

            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input placeholder="Search Facebook" className="pl-10 bg-muted border-0 rounded-full" />
            </div>
          </div>

          {/* Center section - Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <Link href="/">
              <Button
                variant="ghost"
                size="lg"
                className="flex flex-col items-center gap-1 px-8 py-3 rounded-lg hover:bg-muted"
              >
                <Home className="w-6 h-6" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="lg"
              className="flex flex-col items-center gap-1 px-8 py-3 rounded-lg hover:bg-muted"
            >
              <Users className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="flex flex-col items-center gap-1 px-8 py-3 rounded-lg hover:bg-muted"
            >
              <Video className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="flex flex-col items-center gap-1 px-8 py-3 rounded-lg hover:bg-muted"
            >
              <Store className="w-6 h-6" />
            </Button>
            <Link href={`/profile/${currentUser.id}`}>
              <Button
                variant="ghost"
                size="lg"
                className="flex flex-col items-center gap-1 px-8 py-3 rounded-lg hover:bg-muted"
              >
                <UserCircle className="w-6 h-6" />
              </Button>
            </Link>
          </div>

          {/* Right section - Actions and Profile */}
          <div className="flex items-center gap-2 flex-1 justify-end">
            <MessagesDropdown />
            <NotificationsDropdown />

            <Link href={`/profile/${currentUser.id}`}>
              <Avatar className="w-8 h-8 cursor-pointer">
                <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt="Profile" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-full"
              onClick={() => setIsMobileSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileSidebarOpen(false)} />

          {/* Sidebar */}
          <div className="absolute left-0 top-0 h-full w-80 bg-card border-r border-border shadow-lg overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold">Menu</h2>
              <Button variant="ghost" size="icon" onClick={() => setIsMobileSidebarOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Complete sidebar content */}
            <div className="p-4 space-y-2">
              {/* User Profile */}
              <Link href={`/profile/${currentUser.id}`} onClick={() => setIsMobileSidebarOpen(false)}>
                <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                  <Avatar className="w-9 h-9">
                    <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt="Profile" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{currentUser.name}</span>
                </Button>
              </Link>

              {/* Main Navigation */}
              <Link href="/" onClick={() => setIsMobileSidebarOpen(false)}>
                <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                  <Home className="w-6 h-6 text-primary" />
                  <span className="font-medium">Home</span>
                </Button>
              </Link>

              <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                <Users className="w-6 h-6 text-blue-500" />
                <span className="font-medium">Friends</span>
              </Button>

              <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                <Video className="w-6 h-6 text-blue-600" />
                <span className="font-medium">Watch</span>
              </Button>

              <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                <Store className="w-6 h-6 text-blue-500" />
                <span className="font-medium">Marketplace</span>
              </Button>

              <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                <Clock className="w-6 h-6 text-blue-500" />
                <span className="font-medium">Memories</span>
              </Button>

              <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                <Bookmark className="w-6 h-6 text-purple-500" />
                <span className="font-medium">Saved</span>
              </Button>

              <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                <Flag className="w-6 h-6 text-orange-500" />
                <span className="font-medium">Pages</span>
              </Button>

              <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                <Calendar className="w-6 h-6 text-red-500" />
                <span className="font-medium">Events</span>
              </Button>

              <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                <MessageCircle className="w-6 h-6 text-green-500" />
                <span className="font-medium">Groups</span>
              </Button>

              <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                <ChevronDown className="w-6 h-6" />
                <span className="font-medium">See more</span>
              </Button>

              <Separator className="my-4" />

              {/* Shortcuts */}
              <div className="space-y-2">
                <h3 className="text-muted-foreground font-medium text-sm px-3">Your shortcuts</h3>

                <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                  <div className="w-6 h-6 bg-purple-700 rounded-lg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">G</span>
                  </div>
                  <span className="font-medium">Gaming Group</span>
                </Button>

                <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                  <div className="w-6 h-6 bg-blue-700 rounded-lg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">T</span>
                  </div>
                  <span className="font-medium">Tech News</span>
                </Button>

                <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
                  <div className="w-6 h-6 bg-green-700 rounded-lg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">F</span>
                  </div>
                  <span className="font-medium">Food Lovers</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
