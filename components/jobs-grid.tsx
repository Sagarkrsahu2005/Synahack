import JobCard from "./job-card"

interface Job {
  id: number
  title: string
  company: string
  location: string
  salary: string
  type: string
  description: string
  image: string
}

interface JobsGridProps {
  jobs: Job[]
}

export default function JobsGrid({ jobs }: JobsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs.map((job) => (
        <JobCard key={job.id} {...job} />
      ))}
    </div>
  )
}
