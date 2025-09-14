"use client"

import { useState } from "react"
import { ImageIcon, Smile, MapPin, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export function CreatePost() {
  const [postText, setPostText] = useState("")

  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <div className="flex gap-3 mb-4">
          <Avatar className="w-10 h-10">
            <AvatarImage src="/placeholder.svg?key=user1" alt="Your profile" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <Textarea
            placeholder="What's on your mind, John?"
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            className="flex-1 min-h-[60px] resize-none border-0 bg-muted rounded-3xl px-4 py-3 text-base placeholder:text-muted-foreground focus-visible:ring-0"
          />
        </div>

        <Separator className="mb-3" />

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant="ghost"
              className="flex items-center gap-2 text-muted-foreground hover:bg-muted rounded-lg px-4 py-2"
            >
              <ImageIcon className="w-5 h-5 text-green-500" />
              <span className="hidden sm:inline">Photo/video</span>
            </Button>

            <Button
              variant="ghost"
              className="flex items-center gap-2 text-muted-foreground hover:bg-muted rounded-lg px-4 py-2"
            >
              <Tag className="w-5 h-5 text-blue-500" />
              <span className="hidden sm:inline">Tag people</span>
            </Button>

            <Button
              variant="ghost"
              className="flex items-center gap-2 text-muted-foreground hover:bg-muted rounded-lg px-4 py-2"
            >
              <Smile className="w-5 h-5 text-yellow-500" />
              <span className="hidden sm:inline">Feeling</span>
            </Button>

            <Button
              variant="ghost"
              className="flex items-center gap-2 text-muted-foreground hover:bg-muted rounded-lg px-4 py-2"
            >
              <MapPin className="w-5 h-5 text-red-500" />
              <span className="hidden sm:inline">Location</span>
            </Button>
          </div>

          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-6"
            disabled={!postText.trim()}
          >
            Post
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
