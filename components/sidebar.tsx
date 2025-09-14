"use client"

import { Home, Users, Video, Store, Clock, Bookmark, Flag, Calendar, MessageCircle, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { mockUsers } from "@/lib/mock-data"

export function Sidebar() {
  const currentUser = mockUsers[0]

  return (
    <aside className="hidden lg:block w-80 h-screen sticky top-16 overflow-y-auto bg-card">
      <div className="p-4 space-y-2">
        {/* User Profile */}
        <Link href={`/profile/${currentUser.id}`}>
          <Button variant="ghost" className="w-full justify-start gap-3 p-3 h-auto">
            <Avatar className="w-9 h-9">
              <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt="Profile" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <span className="font-medium">{currentUser.name}</span>
          </Button>
        </Link>

        {/* Main Navigation */}
        <Link href="/">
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
    </aside>
  )
}
