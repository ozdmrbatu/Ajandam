"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog"
import { Plus, BookOpen, Dumbbell, Coffee, CheckCircle2 } from 'lucide-react'
import { ScrollArea } from "@/components/ui/scroll-area"

type Activity = {
    id: string
    title: string
    time: string
    type: 'study' | 'exercise' | 'break' | 'task'
}

const initialActivities: Activity[] = [
    { id: '1', title: 'İş Hukuku Çalışıldı', time: '14:30', type: 'study' },
    { id: '2', title: 'Sabah Koşusu', time: '07:00', type: 'exercise' },
    { id: '3', title: 'Kahve Molası', time: '10:15', type: 'break' },
    { id: '4', title: 'Market Alışverişi', time: '18:00', type: 'task' },
]

const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
        case 'study': return <BookOpen className="h-4 w-4 text-blue-500" />
        case 'exercise': return <Dumbbell className="h-4 w-4 text-green-500" />
        case 'break': return <Coffee className="h-4 w-4 text-orange-500" />
        case 'task': return <CheckCircle2 className="h-4 w-4 text-purple-500" />
    }
}

export function RecentActivities() {
    const [activities, setActivities] = useState<Activity[]>(initialActivities)
    const [isOpen, setIsOpen] = useState(false)
    const [newActivity, setNewActivity] = useState({ title: '', time: '' })

    const handleAdd = () => {
        if (!newActivity.title || !newActivity.time) return

        const activity: Activity = {
            id: Date.now().toString(),
            title: newActivity.title,
            time: newActivity.time,
            type: 'task' // Default type for now
        }

        setActivities([activity, ...activities])
        setNewActivity({ title: '', time: '' })
        setIsOpen(false)
    }

    return (
        <Card className="col-span-3 h-[400px] flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">Son Aktiviteler</CardTitle>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Plus className="h-4 w-4" />
                            <span className="sr-only">Aktivite Ekle</span>
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Yeni Aktivite Ekle</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="title">Aktivite</Label>
                                <Input
                                    id="title"
                                    placeholder="Örn: Kitap okuma"
                                    value={newActivity.title}
                                    onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="time">Saat</Label>
                                <Input
                                    id="time"
                                    type="time"
                                    value={newActivity.time}
                                    onChange={(e) => setNewActivity({ ...newActivity, time: e.target.value })}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleAdd}>Ekle</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden pt-2">
                <ScrollArea className="h-full pr-4">
                    <div className="space-y-4">
                        {activities.map((activity) => (
                            <div key={activity.id} className="flex items-center gap-4 border-b pb-3 last:border-0 last:pb-0">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted/50 border">
                                    {getActivityIcon(activity.type)}
                                </div>
                                <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium leading-none">{activity.title}</p>
                                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}
