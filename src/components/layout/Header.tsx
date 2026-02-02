import React from 'react'
import { Bell, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
    return (
        <header className="border-b bg-background px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                </Button>
                <h1 className="text-xl font-bold">Life & Academic Tracker</h1>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                    <Bell className="h-5 w-5" />
                </Button>
            </div>
        </header>
    )
}
