"use client"

import { useState } from "react"
import { Camera, Edit, MessageCircle, UserPlus, MoreHorizontal, MapPin, Link, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

interface User {
  id: string
  name: string
  username: string
  bio: string
  location: string
  website: string
  joinDate: string
  avatar: string
  coverPhoto: string
  stats: {
    posts: number
    friends: number
    following: number
  }
  isOwnProfile: boolean
}

interface ProfileHeaderProps {
  user: User
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  const [isFollowing, setIsFollowing] = useState(false)

  return (
    <Card className="mb-6">
      <CardContent className="p-0">
        {/* Cover Photo */}
        <div className="relative h-80 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-lg overflow-hidden">
          <img
            src={user.coverPhoto || "/placeholder.svg?key=cover&height=320&width=800"}
            alt="Cover photo"
            className="w-full h-full object-cover"
          />
          {user.isOwnProfile && (
            <Button variant="secondary" size="sm" className="absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm">
              <Camera className="w-4 h-4 mr-2" />
              Edit cover photo
            </Button>
          )}
        </div>

        {/* Profile Info */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-16 mb-4">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              {/* Profile Picture */}
              <div className="relative">
                <Avatar className="w-32 h-32 border-4 border-card">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback className="text-2xl">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                {user.isOwnProfile && (
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {/* Name and Stats */}
              <div className="flex-1 min-w-0">
                <h1 className="text-3xl font-bold text-foreground mb-1">{user.name}</h1>
                <p className="text-muted-foreground mb-2">@{user.username}</p>

                <div className="flex gap-6 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-foreground">{user.stats.posts}</div>
                    <div className="text-muted-foreground">Posts</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-foreground">{user.stats.friends.toLocaleString()}</div>
                    <div className="text-muted-foreground">Friends</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-foreground">{user.stats.following}</div>
                    <div className="text-muted-foreground">Following</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 sm:mt-0">
              {user.isOwnProfile ? (
                <>
                  <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                    <Edit className="w-4 h-4" />
                    Edit profile
                  </Button>
                  <Button variant="outline" size="icon">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant={isFollowing ? "outline" : "default"}
                    className="flex items-center gap-2"
                    onClick={() => setIsFollowing(!isFollowing)}
                  >
                    <UserPlus className="w-4 h-4" />
                    {isFollowing ? "Following" : "Add Friend"}
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                    <MessageCircle className="w-4 h-4" />
                    Message
                  </Button>
                  <Button variant="outline" size="icon">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Bio and Details */}
          <div className="space-y-3">
            <p className="text-foreground leading-relaxed">{user.bio}</p>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              {user.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{user.location}</span>
                </div>
              )}
              {user.website && (
                <div className="flex items-center gap-1">
                  <Link className="w-4 h-4" />
                  <a
                    href={user.website}
                    className="text-primary hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {user.website.replace("https://", "")}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{user.joinDate}</span>
              </div>
            </div>

            {/* Mutual Friends Preview */}
            {!user.isOwnProfile && (
              <div className="flex items-center gap-2 pt-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <Avatar key={i} className="w-6 h-6 border-2 border-card">
                      <AvatarImage src={`/ceholder-svg-key-friend.jpg?key=friend${i}`} alt={`Friend ${i}`} />
                      <AvatarFallback className="text-xs">F{i}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  12 mutual friends including Sarah Johnson, Mike Chen, and Emma Wilson
                </span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
