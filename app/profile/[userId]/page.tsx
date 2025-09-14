import { NavigationHeader } from "@/components/navigation-header"
import { Sidebar } from "@/components/sidebar"
import { RightSidebar } from "@/components/right-sidebar"
import { ProfileHeader } from "@/components/profile-header"
import { ProfileTabs } from "@/components/profile-tabs"
import { getUserById } from "@/lib/mock-data"

interface ProfilePageProps {
  params: {
    userId: string
  }
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const userData = getUserById(params.userId)

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 max-w-4xl mx-auto">
          <ProfileHeader user={userData} />
          <ProfileTabs userId={params.userId} />
        </main>

        <RightSidebar />
      </div>
    </div>
  )
}
