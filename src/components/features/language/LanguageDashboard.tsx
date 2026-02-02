"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Book, Headphones, Mic, PenTool, Plus, PlayCircle, Languages } from 'lucide-react'

// Mock Data
const availableLanguages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
]

const vocabularyList = [
    { id: 1, word: 'Ephemeral', meaning: 'Kısa ömürlü, geçici', learned: false },
    { id: 2, word: 'Serendipity', meaning: 'Mutlu tesadüf', learned: true },
    { id: 3, word: 'Eloquent', meaning: 'Güzel konuşan', learned: false },
]

const grammarTopics = [
    { id: 1, topic: 'Present Perfect Tense', completed: true },
    { id: 2, topic: 'Past Continuous', completed: true },
    { id: 3, topic: 'Conditional Sentences (Type 1)', completed: false },
    { id: 4, topic: 'Modal Verbs (Should, Must, May)', completed: false },
    { id: 5, topic: 'Passive Voice', completed: false },
    { id: 6, topic: 'Reported Speech', completed: false },
]

const resources = [
    { id: 1, title: 'BBC Learning English', type: 'Podcast', duration: '15 dk' },
    { id: 2, title: 'Duolingo Daily Goal', type: 'App', duration: '20 dk' },
    { id: 3, title: 'Netflix Series (Friends)', type: 'Video', duration: '45 dk' },
]

export function LanguageDashboard() {

    const [selectedLanguage, setSelectedLanguage] = useState(availableLanguages[0])
    const [isLanguageDialogOpen, setIsLanguageDialogOpen] = useState(false)
    const [words, setWords] = useState(vocabularyList)
    const [newWord, setNewWord] = useState({ word: '', meaning: '' })
    const [grammar, setGrammar] = useState(grammarTopics)

    // History State
    interface HistoryEntry {
        id: number
        date: string
        type: 'listening' | 'speaking' | 'level'
        oldValue: string | number
        newValue: string | number
        note?: string
    }

    const [progressHistory, setProgressHistory] = useState<HistoryEntry[]>([
        { id: 1, date: '24.01.2026 10:00', type: 'listening', oldValue: 10, newValue: 12.5 },
        { id: 2, date: '23.01.2026 15:30', type: 'speaking', oldValue: 30, newValue: 45 },
        { id: 3, date: '20.01.2026 09:00', type: 'level', oldValue: 'B2', newValue: 'B2 Upper' },
    ])

    // Editable Stats States
    const [listeningHours, setListeningHours] = useState({ value: 12.5, goal: 20 })
    const [speakingMinutes, setSpeakingMinutes] = useState({ value: 45, goal: 60 })
    const [languageLevel, setLanguageLevel] = useState({ level: 'B2 Upper', progress: 78 })

    // Dialog states for stats editing
    const [isListeningDialogOpen, setIsListeningDialogOpen] = useState(false)
    const [isSpeakingDialogOpen, setIsSpeakingDialogOpen] = useState(false)
    const [isLevelDialogOpen, setIsLevelDialogOpen] = useState(false)

    // Temp values for editing
    const [tempListening, setTempListening] = useState({ value: '', goal: '' })
    const [tempSpeaking, setTempSpeaking] = useState({ value: '', goal: '' })
    const [tempLevel, setTempLevel] = useState({ level: '', progress: '' })

    const addToHistory = (type: 'listening' | 'speaking' | 'level', oldValue: string | number, newValue: string | number) => {
        const now = new Date()
        const formattedDate = `${now.getDate().toString().padStart(2, '0')}.${(now.getMonth() + 1).toString().padStart(2, '0')}.${now.getFullYear()} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`

        setProgressHistory(prev => [{
            id: Date.now(),
            date: formattedDate,
            type,
            oldValue,
            newValue
        }, ...prev])
    }

    const addWord = () => {
        if (!newWord.word || !newWord.meaning) return
        setWords([...words, { id: Date.now(), ...newWord, learned: false }])
        setNewWord({ word: '', meaning: '' })
    }

    const toggleWordLearned = (id: number) => {
        setWords(words.map(w => w.id === id ? { ...w, learned: !w.learned } : w))
    }

    const toggleGrammarCompleted = (id: number) => {
        setGrammar(grammar.map(g => g.id === id ? { ...g, completed: !g.completed } : g))
    }

    const learnedWords = words.filter(w => w.learned).length
    const completedGrammar = grammar.filter(g => g.completed).length

    return (
        <div className="space-y-6">
            {/* Language Selector */}
            <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/20">
                <div className="flex items-center gap-3">
                    <div className="text-3xl">{selectedLanguage.flag}</div>
                    <div>
                        <p className="font-semibold">{selectedLanguage.name} öğreniyorsunuz</p>
                        <p className="text-sm text-muted-foreground">
                            {learnedWords} kelime • {completedGrammar} grammar konusu
                        </p>
                    </div>
                </div>
                <Dialog open={isLanguageDialogOpen} onOpenChange={setIsLanguageDialogOpen}>
                    <DialogTrigger asChild>
                        <Button variant="outline">
                            <Languages className="h-4 w-4 mr-2" />
                            Dil Değiştir
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Öğrenmek istediğin dili seç</DialogTitle>
                            <DialogDescription>İlerleme verilerini kaydettikten sonra dil değiştirebilirsiniz.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-2 py-4">
                            {availableLanguages.map((lang) => (
                                <Button
                                    key={lang.code}
                                    variant={selectedLanguage.code === lang.code ? "default" : "outline"}
                                    className="justify-start"
                                    onClick={() => {
                                        setSelectedLanguage(lang)
                                        setIsLanguageDialogOpen(false)
                                    }}
                                >
                                    <span className="text-2xl mr-3">{lang.flag}</span>
                                    {lang.name}
                                </Button>
                            ))}
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Header Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                {/* Total Words Card - Not editable, calculated from words array */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Toplam Kelime</CardTitle>
                        <Book className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{learnedWords}/{words.length}</div>
                        <p className="text-xs text-muted-foreground">Bu hafta +5 yeni kelime</p>
                        <Progress value={(learnedWords / words.length) * 100} className="mt-2 h-2" />
                    </CardContent>
                </Card>

                {/* Listening Hours - Editable */}
                <Dialog open={isListeningDialogOpen} onOpenChange={setIsListeningDialogOpen}>
                    <DialogTrigger asChild>
                        <Card className="cursor-pointer hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Dinleme Süresi</CardTitle>
                                <Headphones className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{listeningHours.value} Sa</div>
                                <Progress value={(listeningHours.value / listeningHours.goal) * 100} className="mt-2 h-2" />
                            </CardContent>
                        </Card>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Dinleme Süresini Düzenle</DialogTitle>
                            <DialogDescription>Bu hafta dinlediğiniz süreyi ve hedefinizi güncelleyin</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="listening-value">Dinlenen Süre (Saat)</Label>
                                <Input
                                    id="listening-value"
                                    type="number"
                                    step="0.5"
                                    placeholder={listeningHours.value.toString()}
                                    value={tempListening.value}
                                    onChange={(e) => setTempListening({ ...tempListening, value: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="listening-goal">Hedef (Saat)</Label>
                                <Input
                                    id="listening-goal"
                                    type="number"
                                    placeholder={listeningHours.goal.toString()}
                                    value={tempListening.goal}
                                    onChange={(e) => setTempListening({ ...tempListening, goal: e.target.value })}
                                />
                            </div>
                            {/* Dynamic Progress Bar inside Dialog */}
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>İlerleme</span>
                                    <span>
                                        %{Math.round(((parseFloat(tempListening.value || listeningHours.value.toString()) / parseFloat(tempListening.goal || listeningHours.goal.toString())) * 100) || 0)}
                                    </span>
                                </div>
                                <Progress
                                    value={((parseFloat(tempListening.value || listeningHours.value.toString()) / parseFloat(tempListening.goal || listeningHours.goal.toString())) * 100) || 0}
                                    className="h-2"
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                onClick={() => {
                                    const newValue = tempListening.value ? parseFloat(tempListening.value) : listeningHours.value
                                    if (newValue !== listeningHours.value) {
                                        addToHistory('listening', listeningHours.value, newValue)
                                    }
                                    setListeningHours({
                                        value: newValue,
                                        goal: tempListening.goal ? parseFloat(tempListening.goal) : listeningHours.goal
                                    })
                                    setTempListening({ value: '', goal: '' })
                                    setIsListeningDialogOpen(false)
                                }}
                            >
                                Kaydet
                            </Button>
                        </DialogFooter>

                        {/* History Section */}
                        <div className="px-6 pb-6 pt-2 border-t">
                            <h4 className="text-sm font-semibold mb-3">Geçmiş Güncellemeler</h4>
                            <ScrollArea className="h-[100px]">
                                <div className="space-y-2">
                                    {progressHistory.filter(h => h.type === 'listening').map((history) => (
                                        <div key={history.id} className="flex justify-between text-xs p-2 bg-muted/50 rounded">
                                            <span className="text-muted-foreground">{history.date}</span>
                                            <span className="font-medium">{history.oldValue} Sa → {history.newValue} Sa</span>
                                        </div>
                                    ))}
                                    {progressHistory.filter(h => h.type === 'listening').length === 0 && (
                                        <p className="text-xs text-muted-foreground text-center py-2">Henüz geçmiş kaydı yok.</p>
                                    )}
                                </div>
                            </ScrollArea>
                        </div>
                    </DialogContent>
                </Dialog>

                {/* Speaking Practice - Editable */}
                <Dialog open={isSpeakingDialogOpen} onOpenChange={setIsSpeakingDialogOpen}>
                    <DialogTrigger asChild>
                        <Card className="cursor-pointer hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Konuşma Pratiği</CardTitle>
                                <Mic className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{speakingMinutes.value} Dk</div>
                                <p className="text-xs text-muted-foreground">Hedef: {speakingMinutes.goal} dk/gün</p>
                                <Progress value={(speakingMinutes.value / speakingMinutes.goal) * 100} className="mt-2 h-2" />
                            </CardContent>
                        </Card>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Konuşma Pratiğini Düzenle</DialogTitle>
                            <DialogDescription>Bugün yaptığınız konuşma pratiğini ve hedefinizi güncelleyin</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="speaking-value">Konuşma Süresi (Dakika)</Label>
                                <Input
                                    id="speaking-value"
                                    type="number"
                                    placeholder={speakingMinutes.value.toString()}
                                    value={tempSpeaking.value}
                                    onChange={(e) => setTempSpeaking({ ...tempSpeaking, value: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="speaking-goal">Günlük Hedef (Dakika)</Label>
                                <Input
                                    id="speaking-goal"
                                    type="number"
                                    placeholder={speakingMinutes.goal.toString()}
                                    value={tempSpeaking.goal}
                                    onChange={(e) => setTempSpeaking({ ...tempSpeaking, goal: e.target.value })}
                                />
                            </div>
                            {/* Dynamic Progress Bar inside Dialog */}
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>İlerleme</span>
                                    <span>
                                        %{Math.round(((parseInt(tempSpeaking.value || speakingMinutes.value.toString()) / parseInt(tempSpeaking.goal || speakingMinutes.goal.toString())) * 100) || 0)}
                                    </span>
                                </div>
                                <Progress
                                    value={((parseInt(tempSpeaking.value || speakingMinutes.value.toString()) / parseInt(tempSpeaking.goal || speakingMinutes.goal.toString())) * 100) || 0}
                                    className="h-2"
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                onClick={() => {
                                    const newValue = tempSpeaking.value ? parseInt(tempSpeaking.value) : speakingMinutes.value
                                    if (newValue !== speakingMinutes.value) {
                                        addToHistory('speaking', speakingMinutes.value, newValue)
                                    }
                                    setSpeakingMinutes({
                                        value: newValue,
                                        goal: tempSpeaking.goal ? parseInt(tempSpeaking.goal) : speakingMinutes.goal
                                    })
                                    setTempSpeaking({ value: '', goal: '' })
                                    setIsSpeakingDialogOpen(false)
                                }}
                            >
                                Kaydet
                            </Button>
                        </DialogFooter>

                        {/* History Section */}
                        <div className="px-6 pb-6 pt-2 border-t">
                            <h4 className="text-sm font-semibold mb-3">Geçmiş Güncellemeler</h4>
                            <ScrollArea className="h-[100px]">
                                <div className="space-y-2">
                                    {progressHistory.filter(h => h.type === 'speaking').map((history) => (
                                        <div key={history.id} className="flex justify-between text-xs p-2 bg-muted/50 rounded">
                                            <span className="text-muted-foreground">{history.date}</span>
                                            <span className="font-medium">{history.oldValue} Dk → {history.newValue} Dk</span>
                                        </div>
                                    ))}
                                    {progressHistory.filter(h => h.type === 'speaking').length === 0 && (
                                        <p className="text-xs text-muted-foreground text-center py-2">Henüz geçmiş kaydı yok.</p>
                                    )}
                                </div>
                            </ScrollArea>
                        </div>
                    </DialogContent>
                </Dialog>

                {/* Language Level - Editable */}
                <Dialog open={isLevelDialogOpen} onOpenChange={setIsLevelDialogOpen}>
                    <DialogTrigger asChild>
                        <Card className="cursor-pointer hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Dil Seviyesi</CardTitle>
                                <Badge variant="secondary" className="bg-blue-100 text-blue-700">{languageLevel.level}</Badge>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold mt-1">%{languageLevel.progress}</div>
                                <Progress value={languageLevel.progress} className="mt-2 h-2" />
                            </CardContent>
                        </Card>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Dil Seviyesini Düzenle</DialogTitle>
                            <DialogDescription>Mevcut dil seviyenizi ve ilerlemenizi güncelleyin</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="level-name">Seviye (Örn: A1, A2, B1, B2, C1, C2)</Label>
                                <Input
                                    id="level-name"
                                    placeholder={languageLevel.level}
                                    value={tempLevel.level}
                                    onChange={(e) => setTempLevel({ ...tempLevel, level: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="level-progress">İlerleme Yüzdesi (0-100)</Label>
                                <Input
                                    id="level-progress"
                                    type="number"
                                    min="0"
                                    max="100"
                                    placeholder={languageLevel.progress.toString()}
                                    value={tempLevel.progress}
                                    onChange={(e) => setTempLevel({ ...tempLevel, progress: e.target.value })}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                onClick={() => {
                                    const newLevel = tempLevel.level || languageLevel.level
                                    const newProgress = tempLevel.progress ? parseInt(tempLevel.progress) : languageLevel.progress

                                    if (newLevel !== languageLevel.level) {
                                        addToHistory('level', languageLevel.level, newLevel)
                                    } else if (newProgress !== languageLevel.progress) {
                                        addToHistory('level', `%${languageLevel.progress}`, `%${newProgress}`)
                                    }

                                    setLanguageLevel({
                                        level: newLevel,
                                        progress: newProgress
                                    })
                                    setTempLevel({ level: '', progress: '' })
                                    setIsLevelDialogOpen(false)
                                }}
                            >
                                Kaydet
                            </Button>
                        </DialogFooter>

                        {/* History Section */}
                        <div className="px-6 pb-6 pt-2 border-t">
                            <h4 className="text-sm font-semibold mb-3">Geçmiş Güncellemeler</h4>
                            <ScrollArea className="h-[100px]">
                                <div className="space-y-2">
                                    {progressHistory.filter(h => h.type === 'level').map((history) => (
                                        <div key={history.id} className="flex justify-between text-xs p-2 bg-muted/50 rounded">
                                            <span className="text-muted-foreground">{history.date}</span>
                                            <span className="font-medium">{history.oldValue} → {history.newValue}</span>
                                        </div>
                                    ))}
                                    {progressHistory.filter(h => h.type === 'level').length === 0 && (
                                        <p className="text-xs text-muted-foreground text-center py-2">Henüz geçmiş kaydı yok.</p>
                                    )}
                                </div>
                            </ScrollArea>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="vocabulary" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="vocabulary">Kelime Defteri</TabsTrigger>
                    <TabsTrigger value="grammar">Grammar Checklist</TabsTrigger>
                    <TabsTrigger value="resources">Kaynaklar & Görevler</TabsTrigger>
                    <TabsTrigger value="writing">Yazma Çalışmaları</TabsTrigger>
                </TabsList>

                {/* Vocabulary Tab */}
                <TabsContent value="vocabulary" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Kelime Listesi</CardTitle>
                            <CardDescription>Öğrendiğin yeni kelimeleri buraya ekle ve işaretle.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-2 mb-4">
                                <Input
                                    placeholder="Yeni Kelime (Örn: Ephemeral)"
                                    value={newWord.word}
                                    onChange={(e) => setNewWord({ ...newWord, word: e.target.value })}
                                />
                                <Input
                                    placeholder="Anlamı"
                                    value={newWord.meaning}
                                    onChange={(e) => setNewWord({ ...newWord, meaning: e.target.value })}
                                />
                                <Button onClick={addWord}><Plus className="h-4 w-4 mr-2" /> Ekle</Button>
                            </div>
                            <ScrollArea className="h-[400px] rounded-md border p-4">
                                <div className="space-y-3">
                                    {words.map((word) => (
                                        <div key={word.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                                            <div className="flex items-center gap-3 flex-1">
                                                <Checkbox
                                                    checked={word.learned}
                                                    onCheckedChange={() => toggleWordLearned(word.id)}
                                                />
                                                <div className="space-y-1">
                                                    <p className={`font-medium leading-none ${word.learned ? 'line-through text-muted-foreground' : ''}`}>
                                                        {word.word}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">{word.meaning}</p>
                                                </div>
                                            </div>
                                            {word.learned && (
                                                <Badge variant="secondary" className="text-green-600 bg-green-100">Öğrenildi</Badge>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Grammar Tab */}
                <TabsContent value="grammar" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Grammar Konuları</CardTitle>
                            <CardDescription>Öğrendiğin grammar konularını işaretle.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[400px] rounded-md border p-4">
                                <div className="space-y-3">
                                    {grammar.map((item) => (
                                        <div key={item.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                                            <div className="flex items-center gap-3 flex-1">
                                                <Checkbox
                                                    checked={item.completed}
                                                    onCheckedChange={() => toggleGrammarCompleted(item.id)}
                                                />
                                                <Label
                                                    htmlFor={`grammar-${item.id}`}
                                                    className={`flex-1 font-medium cursor-pointer ${item.completed ? 'line-through text-muted-foreground' : ''}`}
                                                >
                                                    {item.topic}
                                                </Label>
                                            </div>
                                            {item.completed && (
                                                <Badge variant="secondary" className="text-blue-600 bg-blue-100">Tamamlandı</Badge>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                            <div className="mt-4 p-3 bg-muted/20 rounded-md">
                                <p className="text-sm text-muted-foreground">
                                    <span className="font-semibold text-foreground">{completedGrammar}/{grammar.length}</span> grammar konusu tamamlandı
                                </p>
                                <Progress value={(completedGrammar / grammar.length) * 100} className="mt-2 h-2" />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Resources Tab */}
                <TabsContent value="resources" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Günlük Kaynaklar</CardTitle>
                            <CardDescription>Bugün tamamlaman gereken dil aktiviteleri.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {resources.map((resource) => (
                                    <div key={resource.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                                <PlayCircle className="h-5 w-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="font-medium">{resource.title}</p>
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <Badge variant="outline">{resource.type}</Badge>
                                                    <span>{resource.duration}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm">Başla</Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Writing Tab */}
                <TabsContent value="writing">
                    <Card>
                        <CardHeader>
                            <CardTitle>Günlük Yazma Pratiği</CardTitle>
                            <CardDescription>Bugünün konusu hakkında kısa bir paragraf yaz.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-4 bg-muted/20 rounded-lg border border-dashed">
                                <h4 className="font-semibold mb-2 flex items-center gap-2">
                                    <PenTool className="h-4 w-4" />
                                    Günün Konusu:
                                </h4>
                                <p className="text-sm text-muted-foreground">
                                    "Describe your favorite travel memory and why it is special to you."
                                </p>
                            </div>
                            <textarea
                                className="w-full min-h-[200px] p-4 rounded-md border bg-background resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                                placeholder="Start writing here..."
                            />
                            <div className="flex justify-end">
                                <Button>Kaydet</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
