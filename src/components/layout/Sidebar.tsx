import React from 'react'
import { Home, Calendar, BookOpen, Settings, Languages } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const navItems = [
    { icon: Home, label: 'Dashboard', href: '/dashboard' },
    { icon: Calendar, label: 'Schedule', href: '/schedule' },
    { icon: BookOpen, label: 'Academic', href: '/academic' },
    { icon: Languages, label: 'Language', href: '/language' },
    { icon: Settings, label: 'Settings', href: '/settings' },
]

export function Sidebar() {
    return (
        <aside className="hidden md:flex w-64 flex-col border-r bg-muted/10 h-screen">
            <div className="p-6">
                <h2 className="text-lg font-semibold">Navigation</h2>
            </div>
            <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                            "hover:bg-accent hover:text-accent-foreground"
                        )}
                    >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                    </Link>
                ))}
            </nav>
        </aside>
    )
}
