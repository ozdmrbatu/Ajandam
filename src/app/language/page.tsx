import { LanguageDashboard } from '@/components/features/language/LanguageDashboard'

export default function LanguagePage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Language Learning</h2>
            </div>
            <LanguageDashboard />
        </div>
    )
}
