"use client"

import { useState } from "react"
import { Send, Heart, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface Comment {
  id: number
  author: {
    name: string
    avatar: string
    initials: string
  }
  content: string
  timestamp: string
  likes: number
  isLiked: boolean
}

interface CommentSectionProps {
  postId: number
  comments: Comment[]
}

export function CommentSection({ postId, comments: initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments)
  const [newComment, setNewComment] = useState("")
  const [showAllComments, setShowAllComments] = useState(false)

  const handleAddComment = () => {
    if (!newComment.trim()) return

    const comment: Comment = {
      id: Date.now(),
      author: {
        name: "John Doe",
        avatar: "/placeholder.svg?key=user1",
        initials: "JD",
      },
      content: newComment,
      timestamp: "Just now",
      likes: 0,
      isLiked: false,
    }

    setComments([...comments, comment])
    setNewComment("")
  }

  const handleLikeComment = (commentId: number) => {
    setComments(
      comments.map((comment) =>
        comment.id === commentId
          ? {
              ...comment,
              isLiked: !comment.isLiked,
              likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
            }
          : comment,
      ),
    )
  }

  const displayedComments = showAllComments ? comments : comments.slice(0, 3)

  return (
    <div className="space-y-3">
      {/* Comments List */}
      {displayedComments.map((comment) => (
        <div key={comment.id} className="flex gap-2">
          <Avatar className="w-8 h-8 flex-shrink-0">
            <AvatarImage src={comment.author.avatar || "/placeholder.svg"} alt={comment.author.name} />
            <AvatarFallback className="text-xs">{comment.author.initials}</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="bg-muted rounded-2xl px-3 py-2">
              <h4 className="font-semibold text-sm">{comment.author.name}</h4>
              <p className="text-sm text-foreground">{comment.content}</p>
            </div>

            <div className="flex items-center gap-4 mt-1 px-3">
              <Button
                variant="ghost"
                size="sm"
                className={`h-auto p-0 text-xs font-medium ${
                  comment.isLiked ? "text-primary" : "text-muted-foreground"
                }`}
                onClick={() => handleLikeComment(comment.id)}
              >
                Like
              </Button>

              <Button variant="ghost" size="sm" className="h-auto p-0 text-xs font-medium text-muted-foreground">
                Reply
              </Button>

              <span className="text-xs text-muted-foreground">{comment.timestamp}</span>

              {comment.likes > 0 && (
                <div className="flex items-center gap-1">
                  <Heart className="w-3 h-3 text-red-500 fill-current" />
                  <span className="text-xs text-muted-foreground">{comment.likes}</span>
                </div>
              )}

              <Button variant="ghost" size="sm" className="h-auto p-0 ml-auto">
                <MoreHorizontal className="w-3 h-3 text-muted-foreground" />
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Show More Comments */}
      {comments.length > 3 && !showAllComments && (
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground text-sm font-medium"
          onClick={() => setShowAllComments(true)}
        >
          View {comments.length - 3} more comments
        </Button>
      )}

      {/* Add Comment */}
      <div className="flex gap-2 items-center">
        <Avatar className="w-8 h-8 flex-shrink-0">
          <AvatarImage src="/placeholder.svg?key=user1" alt="Your profile" />
          <AvatarFallback className="text-xs">JD</AvatarFallback>
        </Avatar>

        <div className="flex-1 flex items-center gap-2">
          <Input
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleAddComment()}
            className="flex-1 rounded-full border-0 bg-muted px-4 py-2 text-sm focus-visible:ring-0"
          />

          <Button
            size="sm"
            onClick={handleAddComment}
            disabled={!newComment.trim()}
            className="rounded-full w-8 h-8 p-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
