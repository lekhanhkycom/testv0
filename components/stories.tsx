"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

const stories = [
  {
    id: 1,
    name: "Your Story",
    avatar: "/avatars/avatar-1.jpg",
    isOwn: true,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    avatar: "/avatars/avatar-2.jpg",
    background: "bg-gradient-to-br from-purple-500 to-pink-500",
  },
  {
    id: 3,
    name: "Mike Chen",
    avatar: "/avatars/avatar-3.jpg",
    background: "bg-gradient-to-br from-blue-500 to-cyan-500",
  },
  {
    id: 4,
    name: "Emma Wilson",
    avatar: "/avatars/avatar-4.jpg",
    background: "bg-gradient-to-br from-green-500 to-emerald-500",
  },
  {
    id: 5,
    name: "David Brown",
    avatar: "/avatars/avatar-5.jpg",
    background: "bg-gradient-to-br from-orange-500 to-red-500",
  },
]

export function Stories() {
  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {stories.map((story) => (
            <div key={story.id} className="flex-shrink-0">
              <Button
                variant="ghost"
                className="flex flex-col items-center gap-2 p-2 h-auto w-20 rounded-lg hover:bg-muted"
              >
                <div className="relative">
                  {story.isOwn ? (
                    <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center border-2 border-dashed border-muted-foreground">
                      <Plus className="w-6 h-6 text-muted-foreground" />
                    </div>
                  ) : (
                    <div className={`w-14 h-14 rounded-full p-0.5 ${story.background}`}>
                      <Avatar className="w-full h-full border-2 border-card">
                        <AvatarImage src={story.avatar || "/placeholder.svg"} alt={story.name} />
                        <AvatarFallback>
                          {story.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  )}
                </div>
                <span className="text-xs font-medium text-center leading-tight">{story.name}</span>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
