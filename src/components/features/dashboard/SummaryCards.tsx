"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Target, GraduationCap, Flame, CalendarClock, Plus } from 'lucide-react'

export function SummaryCards() {
    // State for all cards
    const [goals, setGoals] = useState({ completed: 3, total: 5 })
    const [gpa, setGpa] = useState({ current: "3.45", change: "+0.12" })
    const [streak, setStreak] = useState({ days: 4, message: "Seriyi bozmamak için bugün çalış!" })
    const [event, setEvent] = useState({
        title: "Sprachwissenschaft Vizesi",
        date: "14 Kasım, 10:00",
        daysLeft: "3",
        progress: 45
    })

    // Dialog states
    const [activeDialog, setActiveDialog] = useState<string | null>(null)

    // Temp states for editing
    const [tempGoals, setTempGoals] = useState({ ...goals })
    const [tempGpa, setTempGpa] = useState({ ...gpa })
    const [tempStreak, setTempStreak] = useState({ ...streak })
    const [tempEvent, setTempEvent] = useState({ ...event })

    const handleSave = (type: string) => {
        switch (type) {
            case 'goals': setGoals(tempGoals); break;
            case 'gpa': setGpa(tempGpa); break;
            case 'streak': setStreak(tempStreak); break;
            case 'event': setEvent(tempEvent); break;
        }
        setActiveDialog(null)
    }

    const openDialog = (type: string) => {
        switch (type) {
            case 'goals': setTempGoals({ ...goals }); break;
            case 'gpa': setTempGpa({ ...gpa }); break;
            case 'streak': setTempStreak({ ...streak }); break;
            case 'event': setTempEvent({ ...event }); break;
        }
        setActiveDialog(type)
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Günlük Hedefler */}
            <Dialog open={activeDialog === 'goals'} onOpenChange={(open) => !open && setActiveDialog(null)}>
                <DialogTrigger asChild>
                    <Card
                        className="cursor-pointer hover:bg-muted/50 transition-colors relative group"
                        onClick={() => openDialog('goals')}
                    >
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Günlük Hedefler</CardTitle>
                            <Target className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{goals.completed}/{goals.total}</div>
                            <p className="text-xs text-muted-foreground mb-2">Tamamlandı</p>
                            <Progress value={(goals.completed / goals.total) * 100} className="h-2" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-background/50 backdrop-blur-[1px] transition-opacity rounded-xl">
                                <Plus className="h-8 w-8 text-primary" />
                            </div>
                        </CardContent>
                    </Card>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Hedefleri Düzenle</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label className="text-right">Tamamlanan</Label>
                            <Input
                                type="number"
                                value={tempGoals.completed}
                                onChange={(e) => setTempGoals({ ...tempGoals, completed: Number(e.target.value) })}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label className="text-right">Toplam</Label>
                            <Input
                                type="number"
                                value={tempGoals.total}
                                onChange={(e) => setTempGoals({ ...tempGoals, total: Number(e.target.value) })}
                                className="col-span-3"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={() => handleSave('goals')}>Kaydet</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Akademik Ortalamam */}
            <Dialog open={activeDialog === 'gpa'} onOpenChange={(open) => !open && setActiveDialog(null)}>
                <DialogTrigger asChild>
                    <Card
                        className="cursor-pointer hover:bg-muted/50 transition-colors relative group"
                        onClick={() => openDialog('gpa')}
                    >
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Akademik Ortalamam</CardTitle>
                            <GraduationCap className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <div className="text-2xl font-bold">{gpa.current}</div>
                                <Badge variant="secondary" className="text-green-600 bg-green-100 hover:bg-green-100">
                                    GPA
                                </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                                Geçen döneme göre {gpa.change}
                            </p>
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-background/50 backdrop-blur-[1px] transition-opacity rounded-xl">
                                <Plus className="h-8 w-8 text-primary" />
                            </div>
                        </CardContent>
                    </Card>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Ortalamayı Düzenle</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label className="text-right">GPA</Label>
                            <Input
                                value={tempGpa.current}
                                onChange={(e) => setTempGpa({ ...tempGpa, current: e.target.value })}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label className="text-right">Değişim</Label>
                            <Input
                                value={tempGpa.change}
                                onChange={(e) => setTempGpa({ ...tempGpa, change: e.target.value })}
                                className="col-span-3"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={() => handleSave('gpa')}>Kaydet</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Çalışma Serisi */}
            <Dialog open={activeDialog === 'streak'} onOpenChange={(open) => !open && setActiveDialog(null)}>
                <DialogTrigger asChild>
                    <Card
                        className="cursor-pointer hover:bg-muted/50 transition-colors relative group"
                        onClick={() => openDialog('streak')}
                    >
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Çalışma Serisi</CardTitle>
                            <Flame className="h-4 w-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{streak.days} Gün</div>
                            <p className="text-xs text-muted-foreground">
                                {streak.message}
                            </p>
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-background/50 backdrop-blur-[1px] transition-opacity rounded-xl">
                                <Plus className="h-8 w-8 text-primary" />
                            </div>
                        </CardContent>
                    </Card>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Seriyi Düzenle</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label className="text-right">Gün Sayısı</Label>
                            <Input
                                type="number"
                                value={tempStreak.days}
                                onChange={(e) => setTempStreak({ ...tempStreak, days: Number(e.target.value) })}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label className="text-right">Mesaj</Label>
                            <Input
                                value={tempStreak.message}
                                onChange={(e) => setTempStreak({ ...tempStreak, message: e.target.value })}
                                className="col-span-3"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={() => handleSave('streak')}>Kaydet</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Sırada */}
            <Dialog open={activeDialog === 'event'} onOpenChange={(open) => !open && setActiveDialog(null)}>
                <DialogTrigger asChild>
                    <Card
                        className="cursor-pointer hover:bg-muted/50 transition-colors relative group"
                        onClick={() => openDialog('event')}
                    >
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Sırada</CardTitle>
                            <CalendarClock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-xl font-bold truncate">{event.title}</div>
                            <p className="text-xs text-muted-foreground">
                                {event.date}
                            </p>
                            <Badge variant="outline" className="mt-2 text-xs">
                                {event.daysLeft} Gün Kaldı
                            </Badge>
                            <div className="mt-3 space-y-1">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>Hazırlık</span>
                                    <span>%{event.progress}</span>
                                </div>
                                <Progress value={event.progress} className="h-2" />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-background/50 backdrop-blur-[1px] transition-opacity rounded-xl">
                                <Plus className="h-8 w-8 text-primary" />
                            </div>
                        </CardContent>
                    </Card>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Etkinlik Düzenle</DialogTitle>
                        <DialogDescription>
                            Sırada ne olduğunu güncellemek için detayları girin.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="title" className="text-right">
                                Başlık
                            </Label>
                            <Input
                                id="title"
                                value={tempEvent.title}
                                onChange={(e) => setTempEvent({ ...tempEvent, title: e.target.value })}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="date" className="text-right">
                                Tarih
                            </Label>
                            <Input
                                id="date"
                                value={tempEvent.date}
                                onChange={(e) => setTempEvent({ ...tempEvent, date: e.target.value })}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="days" className="text-right">
                                Kalan Gün
                            </Label>
                            <Input
                                id="days"
                                value={tempEvent.daysLeft}
                                onChange={(e) => setTempEvent({ ...tempEvent, daysLeft: e.target.value })}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="progress" className="text-right">
                                İlerleme (%)
                            </Label>
                            <Input
                                id="progress"
                                type="number"
                                min="0"
                                max="100"
                                value={tempEvent.progress}
                                onChange={(e) => setTempEvent({ ...tempEvent, progress: Number(e.target.value) })}
                                className="col-span-3"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={() => handleSave('event')}>Kaydet</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
