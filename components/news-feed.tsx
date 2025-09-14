"use client"

import { CreatePost } from "./create-post"
import { Stories } from "./stories"
import { PostCard } from "./post-card"
import { mockUsers } from "@/lib/mock-data"

const mockPosts = [
  {
    id: 1,
    author: {
      name: mockUsers[1].name, // Sarah Johnson
      avatar: mockUsers[1].avatar,
      initials: "SJ",
    },
    content:
      "Just finished an amazing hike in the mountains! The view was absolutely breathtaking. Nature never fails to inspire me. 🏔️",
    image: "/mountain-landscape.png",
    timestamp: "2 hours ago",
    likes: 24,
    comments: 8,
    shares: 3,
  },
  {
    id: 2,
    author: {
      name: mockUsers[2].name, // Mike Chen
      avatar: mockUsers[2].avatar,
      initials: "MC",
    },
    content:
      "Excited to share that I just launched my new web development course! It covers everything from HTML basics to advanced React concepts. Link in comments below 👇",
    timestamp: "4 hours ago",
    likes: 156,
    comments: 23,
    shares: 12,
  },
  {
    id: 3,
    author: {
      name: mockUsers[3].name, // Emma Wilson
      avatar: mockUsers[3].avatar,
      initials: "EW",
    },
    content:
      "Coffee and code - the perfect combination for a productive morning! Working on some exciting new features for our app.",
    image: "/coffee-and-laptop-on-desk.jpg",
    timestamp: "6 hours ago",
    likes: 89,
    comments: 15,
    shares: 7,
  },
  {
    id: 4,
    author: {
      name: mockUsers[4].name, // David Kim
      avatar: mockUsers[4].avatar,
      initials: "DK",
    },
    content:
      "Grateful for all the support from friends and family. Sometimes the smallest gestures make the biggest difference. Thank you all! ❤️",
    timestamp: "8 hours ago",
    likes: 67,
    comments: 12,
    shares: 4,
  },
  {
    id: 5,
    author: {
      name: mockUsers[5].name, // Lisa Rodriguez
      avatar: mockUsers[5].avatar,
      initials: "LR",
    },
    content:
      "Weekend farmers market haul! Supporting local businesses and getting the freshest ingredients for tonight's dinner. What's your favorite local market find?",
    image: "/fresh-vegetables-and-fruits-at-farmers-market.jpg",
    timestamp: "12 hours ago",
    likes: 43,
    comments: 9,
    shares: 2,
  },
]

export function NewsFeed() {
  return (
    <div className="space-y-0">
      <Stories />
      <CreatePost />

      <div className="space-y-0">
        {mockPosts.map((post) => (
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
      </div>
    </div>
  )
}
