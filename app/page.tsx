import { NavigationHeader } from "@/components/navigation-header"
import { Sidebar } from "@/components/sidebar"
import { RightSidebar } from "@/components/right-sidebar"
import { NewsFeed } from "@/components/news-feed"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 w-full px-0 py-4 lg:max-w-2xl lg:mx-auto lg:p-4">
          <NewsFeed />
        </main>

        <RightSidebar />
      </div>
    </div>
  )
}
