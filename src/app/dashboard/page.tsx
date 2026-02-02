import { SummaryCards } from '@/components/features/dashboard/SummaryCards'
import { WeeklyProgress } from '@/components/features/dashboard/WeeklyProgress'
import { RecentActivities } from '@/components/features/dashboard/RecentActivities'

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            </div>

            <SummaryCards />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <WeeklyProgress />
                <RecentActivities />
            </div>
        </div>
    )
}
