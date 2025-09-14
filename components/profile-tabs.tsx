"use client"
import { List, ImageIcon, Users, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PostCard } from "./post-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface ProfileTabsProps {
  userId: string
}

// Mock data
const userPosts = [
  {
    id: 1,
    author: {
      name: "John Doe",
      avatar: "/placeholder.svg?key=user1",
      initials: "JD",
    },
    content:
      "Just deployed my new portfolio website! It's been a long journey learning React and Next.js, but I'm really proud of how it turned out. Check it out and let me know what you think!",
    image: "/placeholder.svg?key=portfolio",
    timestamp: "3 hours ago",
    likes: 45,
    comments: 12,
    shares: 8,
  },
  {
    id: 2,
    author: {
      name: "John Doe",
      avatar: "/placeholder.svg?key=user1",
      initials: "JD",
    },
    content:
      "Beautiful sunset from my evening walk today. Sometimes you need to step away from the screen and appreciate the simple things in life.",
    image: "/placeholder.svg?key=sunset",
    timestamp: "1 day ago",
    likes: 89,
    comments: 23,
    shares: 5,
  },
]

const friends = [
  { id: 1, name: "Sarah Johnson", avatar: "/placeholder.svg?key=sarah", mutualFriends: 15 },
  { id: 2, name: "Mike Chen", avatar: "/placeholder.svg?key=mike", mutualFriends: 8 },
  { id: 3, name: "Emma Wilson", avatar: "/placeholder.svg?key=emma", mutualFriends: 23 },
  { id: 4, name: "David Brown", avatar: "/placeholder.svg?key=david", mutualFriends: 12 },
  { id: 5, name: "Lisa Garcia", avatar: "/placeholder.svg?key=lisa", mutualFriends: 7 },
  { id: 6, name: "Tom Anderson", avatar: "/placeholder.svg?key=tom", mutualFriends: 19 },
]

const photos = [
  { id: 1, src: "/placeholder.svg?key=photo1", alt: "Photo 1" },
  { id: 2, src: "/placeholder.svg?key=photo2", alt: "Photo 2" },
  { id: 3, src: "/placeholder.svg?key=photo3", alt: "Photo 3" },
  { id: 4, src: "/placeholder.svg?key=photo4", alt: "Photo 4" },
  { id: 5, src: "/placeholder.svg?key=photo5", alt: "Photo 5" },
  { id: 6, src: "/placeholder.svg?key=photo6", alt: "Photo 6" },
  { id: 7, src: "/placeholder.svg?key=photo7", alt: "Photo 7" },
  { id: 8, src: "/placeholder.svg?key=photo8", alt: "Photo 8" },
  { id: 9, src: "/placeholder.svg?key=photo9", alt: "Photo 9" },
]

export function ProfileTabs({ userId }: ProfileTabsProps) {
  return (
    <Tabs defaultValue="posts" className="w-full">
      <TabsList className="grid w-full grid-cols-4 mb-6">
        <TabsTrigger value="posts" className="flex items-center gap-2">
          <List className="w-4 h-4" />
          Posts
        </TabsTrigger>
        <TabsTrigger value="about" className="flex items-center gap-2">
          <Info className="w-4 h-4" />
          About
        </TabsTrigger>
        <TabsTrigger value="friends" className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          Friends
        </TabsTrigger>
        <TabsTrigger value="photos" className="flex items-center gap-2">
          <ImageIcon className="w-4 h-4" />
          Photos
        </TabsTrigger>
      </TabsList>

      <TabsContent value="posts" className="space-y-0">
        {userPosts.map((post) => (
          <PostCard
            key={post.id}
            author={post.author}
            content={post.content}
            image={post.image}
            timestamp={post.timestamp}
            likes={post.likes}
            comments={post.comments}
            shares={post.shares}
          />
        ))}
      </TabsContent>

      <TabsContent value="about">
        <Card>
          <CardContent className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">About John</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Passionate software developer with 5+ years of experience building web applications. I love working
                  with React, Next.js, and TypeScript to create beautiful and functional user experiences. When I'm not
                  coding, you can find me hiking, reading tech blogs, or experimenting with new coffee brewing methods.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Work</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-sm">T</span>
                    </div>
                    <div>
                      <p className="font-medium">Senior Frontend Developer</p>
                      <p className="text-sm text-muted-foreground">TechCorp Inc. • 2021 - Present</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Education</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">U</span>
                    </div>
                    <div>
                      <p className="font-medium">Bachelor of Computer Science</p>
                      <p className="text-sm text-muted-foreground">University of Technology • 2016 - 2020</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {["React", "Next.js", "TypeScript", "Node.js", "Python", "AWS", "Docker", "GraphQL"].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="friends">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg">Friends • {friends.length}</h3>
              <Button variant="outline" size="sm">
                See all friends
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {friends.map((friend) => (
                <Card key={friend.id} className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={friend.avatar || "/placeholder.svg"} alt={friend.name} />
                      <AvatarFallback>
                        {friend.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{friend.name}</h4>
                      <p className="text-xs text-muted-foreground">{friend.mutualFriends} mutual friends</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" className="flex-1">
                      Message
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      Remove
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="photos">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg">Photos</h3>
              <Button variant="outline" size="sm">
                See all photos
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="aspect-square rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <img src={photo.src || "/placeholder.svg"} alt={photo.alt} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
