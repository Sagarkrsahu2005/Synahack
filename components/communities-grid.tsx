import CommunityCard from "./community-card"

interface Community {
  id: number
  name: string
  description: string
  members: number
  location: string
  image: string
  category: string
}

interface CommunitiesGridProps {
  communities: Community[]
}

export default function CommunitiesGrid({ communities }: CommunitiesGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {communities.map((community) => (
        <CommunityCard key={community.id} {...community} />
      ))}
    </div>
  )
}
