"use client"

import { useState } from "react"
import { Share, MessageCircle, Copy, Facebook, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/hooks/use-toast"

interface ShareDialogProps {
  postId: number
  postContent: string
  postAuthor: string
}

export function ShareDialog({ postId, postContent, postAuthor }: ShareDialogProps) {
  const [shareText, setShareText] = useState("")
  const [isOpen, setIsOpen] = useState(false)

  const handleShare = () => {
    // Simulate sharing
    toast({
      title: "Post shared!",
      description: "Your post has been shared to your timeline.",
    })
    setIsOpen(false)
    setShareText("")
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://facebook.com/posts/${postId}`)
    toast({
      title: "Link copied!",
      description: "Post link has been copied to clipboard.",
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-2 flex-1 text-muted-foreground rounded-lg py-2">
          <Share className="w-4 h-4" />
          <span className="text-sm font-medium">Share</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share post</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Share to Timeline */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src="/placeholder.svg?key=user1" alt="Your profile" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div>
                <h4 className="font-semibold text-sm">John Doe</h4>
                <p className="text-xs text-muted-foreground">Share to your timeline</p>
              </div>
            </div>

            <Textarea
              placeholder="Say something about this..."
              value={shareText}
              onChange={(e) => setShareText(e.target.value)}
              className="min-h-[80px] resize-none"
            />

            {/* Original Post Preview */}
            <div className="bg-muted rounded-lg p-3 border-l-4 border-primary">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{postAuthor}</span>
              </p>
              <p className="text-sm mt-1 line-clamp-3">{postContent}</p>
            </div>

            <Button onClick={handleShare} className="w-full">
              Share now
            </Button>
          </div>

          <Separator />

          {/* Quick Share Options */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Quick share</h4>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="flex items-center gap-2 justify-start bg-transparent">
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">Send in Messenger</span>
              </Button>

              <Button
                variant="outline"
                className="flex items-center gap-2 justify-start bg-transparent"
                onClick={handleCopyLink}
              >
                <Copy className="w-4 h-4" />
                <span className="text-sm">Copy link</span>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="flex items-center gap-2 justify-start bg-transparent">
                <Facebook className="w-4 h-4 text-blue-600" />
                <span className="text-sm">Share to Facebook</span>
              </Button>

              <Button variant="outline" className="flex items-center gap-2 justify-start bg-transparent">
                <Twitter className="w-4 h-4 text-blue-400" />
                <span className="text-sm">Share to Twitter</span>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
