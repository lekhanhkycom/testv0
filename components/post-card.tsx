"use client"

import { useState } from "react"
import { Heart, MessageCircle, MoreHorizontal, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { CommentSection } from "./comment-section"
import { ShareDialog } from "./share-dialog"
import { mockUsers } from "@/lib/mock-data"

interface PostCardProps {
  author: {
    name: string
    avatar: string
    initials: string
  }
  content: string
  image?: string
  timestamp: string
  likes: number
  comments: number
  shares: number
}

const mockComments = [
  {
    id: 1,
    author: {
      name: mockUsers[6].name, // Alex Thompson
      avatar: mockUsers[6].avatar,
      initials: "AT",
    },
    content: "This looks amazing! Thanks for sharing.",
    timestamp: "1 hour ago",
    likes: 3,
    isLiked: false,
  },
  {
    id: 2,
    author: {
      name: mockUsers[7].name, // Maria Garcia
      avatar: mockUsers[7].avatar,
      initials: "MG",
    },
    content: "Great post! I totally agree with your perspective.",
    timestamp: "2 hours ago",
    likes: 1,
    isLiked: true,
  },
]

export function PostCard({ author, content, image, timestamp, likes, comments, shares }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(likes)
  const [showComments, setShowComments] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1))
  }

  const toggleComments = () => {
    setShowComments(!showComments)
  }

  return (
    <Card className="mb-4">
      <CardContent className="p-0 sm:p-4">
        {/* Post Header */}
        <div className="flex items-center justify-between mb-4 px-4 pt-4 sm:px-0 sm:pt-0">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={author.avatar || "/placeholder.svg"} alt={author.name} />
              <AvatarFallback>{author.initials}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-sm">{author.name}</h3>
              <p className="text-muted-foreground text-xs">{timestamp}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Post Content */}
        <div className="mb-4 px-4 sm:px-0">
          <p className="text-foreground text-sm leading-relaxed mb-3">{content}</p>
          {image && (
            <div className="rounded-lg overflow-hidden">
              <img src={image || "/placeholder.svg"} alt="Post content" className="w-full h-auto object-cover" />
            </div>
          )}
        </div>

        {/* Engagement Stats */}
        {(likeCount > 0 || comments > 0) && (
          <div className="flex items-center justify-between mb-3 text-muted-foreground text-xs px-4 sm:px-0">
            <div className="flex items-center gap-1">
              {likeCount > 0 && (
                <div className="flex items-center gap-1">
                  <div className="flex -space-x-1">
                    <Badge className="w-4 h-4 rounded-full bg-primary p-0 flex items-center justify-center">
                      <ThumbsUp className="w-2 h-2 text-primary-foreground" />
                    </Badge>
                    <Badge className="w-4 h-4 rounded-full bg-red-500 p-0 flex items-center justify-center">
                      <Heart className="w-2 h-2 text-white" />
                    </Badge>
                  </div>
                  <span>{likeCount}</span>
                </div>
              )}
            </div>
            <div className="flex gap-4">
              {comments > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
                  onClick={toggleComments}
                >
                  {comments} comments
                </Button>
              )}
              {shares > 0 && <span>{shares} shares</span>}
            </div>
          </div>
        )}

        <Separator className="mb-3" />

        {/* Action Buttons */}
        <div className="flex items-center justify-between mb-4 px-4 sm:px-0">
          <Button
            variant="ghost"
            className={`flex items-center gap-2 flex-1 rounded-lg py-2 ${
              isLiked ? "text-primary hover:text-primary" : "text-muted-foreground"
            }`}
            onClick={handleLike}
          >
            <ThumbsUp className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
            <span className="text-sm font-medium">Like</span>
          </Button>

          <Button
            variant="ghost"
            className="flex items-center gap-2 flex-1 text-muted-foreground rounded-lg py-2"
            onClick={toggleComments}
          >
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Comment</span>
          </Button>

          <ShareDialog postId={1} postContent={content} postAuthor={author.name} />
        </div>

        {showComments && (
          <>
            <Separator className="mb-4" />
            <div className="px-4 sm:px-0">
              <CommentSection postId={1} comments={mockComments} />
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
