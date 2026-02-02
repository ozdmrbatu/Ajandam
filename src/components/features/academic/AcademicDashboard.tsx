"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Checkbox } from "@/components/ui/checkbox"
import { BookOpen, Calendar, CheckCircle2, Clock, GraduationCap, Plus, TrendingUp, AlertCircle } from "lucide-react"

interface Course {
    id: number
    name: string
    code: string
    credits: number
    grade: number
    letterGrade: string
    semester: string
    color: string
}

interface CourseTopic {
    id: number
    courseId: number
    topic: string
    completed: boolean
}

interface Assignment {
    id: number
    title: string
    course: string
    dueDate: string
    completed: boolean
    priority: "high" | "medium" | "low"
}

interface Exam {
    id: number
    title: string
    course: string
    date: string
    time: string
    location: string
}

export default function AcademicDashboard() {
    // Courses State
    const [courses, setCourses] = useState<Course[]>([
        { id: 1, name: "Sprachwissenschaft", code: "GER402", credits: 8, grade: 92, letterGrade: "A", semester: "2023/2024 Güz", color: "bg-purple-500" },
        { id: 2, name: "Übersetzung", code: "GER305", credits: 6, grade: 88, letterGrade: "A-", semester: "2023/2024 Güz", color: "bg-blue-500" },
        { id: 3, name: "Literarische Textanalyse", code: "LIT401", credits: 6, grade: 90, letterGrade: "A", semester: "2023/2024 Güz", color: "bg-green-500" },
        { id: 4, name: "Aufsatz", code: "GER301", credits: 4, grade: 85, letterGrade: "B+", semester: "2023/2024 Güz", color: "bg-orange-500" },
        { id: 5, name: "Grammatik", code: "GER201", credits: 6, grade: 87, letterGrade: "A-", semester: "2023/2024 Güz", color: "bg-pink-500" },
        { id: 6, name: "Übersetzungswissenschaft", code: "GER501", credits: 8, grade: 91, letterGrade: "A", semester: "2023/2024 Güz", color: "bg-indigo-500" },
        { id: 7, name: "Deutsche Literaturgeschichte", code: "LIT302", credits: 6, grade: 89, letterGrade: "A-", semester: "2023/2024 Güz", color: "bg-cyan-500" },
    ])

    // Course Topics State
    const [courseTopics, setCourseTopics] = useState<CourseTopic[]>([
        // Sprachwissenschaft topics (courseId: 1)
        { id: 1, courseId: 1, topic: "Phonetik und Phonologie", completed: true },
        { id: 2, courseId: 1, topic: "Morphologie", completed: true },
        { id: 3, courseId: 1, topic: "Syntax", completed: false },
        { id: 4, courseId: 1, topic: "Semantik und Pragmatik", completed: false },
        // Übersetzung topics (courseId: 2)
        { id: 5, courseId: 2, topic: "Übersetzungsstrategien", completed: true },
        { id: 6, courseId: 2, topic: "Fachübersetzung", completed: false },
        { id: 7, courseId: 2, topic: "Literarische Übersetzung", completed: false },
        { id: 8, courseId: 2, topic: "Kulturelle Adaptation", completed: false },
        // Literarische Textanalyse topics (courseId: 3)
        { id: 9, courseId: 3, topic: "Narratologie", completed: true },
        { id: 10, courseId: 3, topic: "Lyrik-Analyse", completed: true },
        { id: 11, courseId: 3, topic: "Drama-Analyse", completed: false },
        { id: 12, courseId: 3, topic: "Interpretationsmethoden", completed: false },
        // Aufsatz topics (courseId: 4)
        { id: 13, courseId: 4, topic: "Argumentationsstruktur", completed: true },
        { id: 14, courseId: 4, topic: "Stilistik", completed: false },
        { id: 15, courseId: 4, topic: "Akademisches Schreiben", completed: false },
        // Grammatik topics (courseId: 5)
        { id: 16, courseId: 5, topic: "Tempus und Modus", completed: true },
        { id: 17, courseId: 5, topic: "Satzbau und Wortstellung", completed: true },
        { id: 18, courseId: 5, topic: "Kasus und Deklination", completed: false },
        { id: 19, courseId: 5, topic: "Konjunktiv und Modalverben", completed: false },
        // Übersetzungswissenschaft topics (courseId: 6)
        { id: 20, courseId: 6, topic: "Übersetzungstheorien", completed: true },
        { id: 21, courseId: 6, topic: "Äquivalenzkonzepte", completed: false },
        { id: 22, courseId: 6, topic: "Translationskritik", completed: false },
        { id: 23, courseId: 6, topic: "Computergestützte Übersetzung", completed: false },
        // Deutsche Literaturgeschichte topics (courseId: 7)
        { id: 24, courseId: 7, topic: "Aufklärung und Sturm und Drang", completed: true },
        { id: 25, courseId: 7, topic: "Klassik und Romantik", completed: true },
        { id: 26, courseId: 7, topic: "Realismus und Naturalismus", completed: false },
        { id: 27, courseId: 7, topic: "Expressionismus und Moderne", completed: false },
    ])

    // New Topic State
    const [newTopic, setNewTopic] = useState<{ courseId: number | null; topic: string }>({
        courseId: null,
        topic: ""
    })
    const [isTopicDialogOpen, setIsTopicDialogOpen] = useState(false)

    // New Course Dialog State
    const [newCourse, setNewCourse] = useState({ name: "", code: "", credits: "", grade: "", semester: "" })

    // Assignments State
    const [assignments, setAssignments] = useState<Assignment[]>([
        { id: 1, title: "Phonologie Übungsblatt", course: "Sprachwissenschaft", dueDate: "2026-01-28", completed: false, priority: "high" },
        { id: 2, title: "Literarische Übersetzung: Kafka", course: "Übersetzung", dueDate: "2026-01-30", completed: false, priority: "high" },
        { id: 3, title: "Gedichtanalyse: Goethe", course: "Literarische Textanalyse", dueDate: "2026-02-05", completed: false, priority: "medium" },
        { id: 4, title: "Essay über Romantik", course: "Aufsatz", dueDate: "2026-01-26", completed: true, priority: "low" },
        { id: 5, title: "Grammatiktest Vorbereitung", course: "Grammatik", dueDate: "2026-02-02", completed: false, priority: "medium" },
    ])

    // New Assignment Dialog State
    const [newAssignment, setNewAssignment] = useState<{
        title: string;
        course: string;
        dueDate: string;
        priority: "high" | "medium" | "low";
    }>({ title: "", course: "", dueDate: "", priority: "medium" })

    // Exams State
    const [exams, setExams] = useState<Exam[]>([
        { id: 1, title: "Sprachwissenschaft Final", course: "Sprachwissenschaft", date: "2026-02-15", time: "14:00", location: "B-205" },
        { id: 2, title: "Übersetzung Prüfung", course: "Übersetzung", date: "2026-02-12", time: "10:00", location: "C-101" },
        { id: 3, title: "Literaturgeschichte Vize", course: "Deutsche Literaturgeschichte", date: "2026-02-18", time: "13:00", location: "A-302" },
    ])

    // New Exam Dialog State
    const [newExam, setNewExam] = useState({ title: "", course: "", date: "", time: "", location: "" })

    // Calculate GPA
    const calculateGPA = () => {
        if (courses.length === 0) return 0
        const totalPoints = courses.reduce((sum, course) => sum + (course.grade * course.credits), 0)
        const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0)
        return (totalPoints / totalCredits / 25).toFixed(2) // Convert to 4.0 scale
    }

    // Calculate semester credits
    const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0)

    // Count pending assignments
    const pendingAssignments = assignments.filter(a => !a.completed).length

    // Add new course
    const addCourse = () => {
        if (newCourse.name && newCourse.code && newCourse.credits && newCourse.grade) {
            const grade = parseFloat(newCourse.grade)
            const credits = parseInt(newCourse.credits)
            let letterGrade = ""

            if (grade >= 90) letterGrade = "A"
            else if (grade >= 85) letterGrade = "A-"
            else if (grade >= 80) letterGrade = "B+"
            else if (grade >= 75) letterGrade = "B"
            else if (grade >= 70) letterGrade = "B-"
            else if (grade >= 65) letterGrade = "C+"
            else if (grade >= 60) letterGrade = "C"
            else letterGrade = "F"

            const colors = ["bg-blue-500", "bg-purple-500", "bg-green-500", "bg-orange-500", "bg-pink-500", "bg-indigo-500"]
            const color = colors[Math.floor(Math.random() * colors.length)]

            setCourses([...courses, {
                id: Date.now(),
                name: newCourse.name,
                code: newCourse.code,
                credits,
                grade,
                letterGrade,
                semester: newCourse.semester || "2023/2024 Bahar",
                color
            }])
            setNewCourse({ name: "", code: "", credits: "", grade: "", semester: "" })
        }
    }

    // Add new assignment
    const addAssignment = () => {
        if (newAssignment.title && newAssignment.course && newAssignment.dueDate) {
            setAssignments([...assignments, {
                id: Date.now(),
                title: newAssignment.title,
                course: newAssignment.course,
                dueDate: newAssignment.dueDate,
                completed: false,
                priority: newAssignment.priority
            }])
            setNewAssignment({ title: "", course: "", dueDate: "", priority: "medium" })
        }
    }

    // Toggle assignment completion
    const toggleAssignment = (id: number) => {
        setAssignments(assignments.map(a =>
            a.id === id ? { ...a, completed: !a.completed } : a
        ))
    }

    // Add new exam
    const addExam = () => {
        if (newExam.title && newExam.course && newExam.date && newExam.time) {
            setExams([...exams, {
                id: Date.now(),
                title: newExam.title,
                course: newExam.course,
                date: newExam.date,
                time: newExam.time,
                location: newExam.location
            }])
            setNewExam({ title: "", course: "", date: "", time: "", location: "" })
        }
    }

    // Add new topic to a course
    const addTopicToCourse = () => {
        if (newTopic.courseId && newTopic.topic) {
            setCourseTopics([...courseTopics, {
                id: Date.now(),
                courseId: newTopic.courseId,
                topic: newTopic.topic,
                completed: false
            }])
            setNewTopic({ courseId: null, topic: "" })
            setIsTopicDialogOpen(false)
        }
    }

    // Toggle topic completion
    const toggleTopicCompleted = (id: number) => {
        setCourseTopics(courseTopics.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        ))
    }

    // Get topics for a specific course
    const getTopicsForCourse = (courseId: number) => {
        return courseTopics.filter(t => t.courseId === courseId)
    }

    // Priority badge colors
    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high": return "bg-red-500"
            case "medium": return "bg-yellow-500"
            case "low": return "bg-green-500"
            default: return "bg-gray-500"
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold mb-2">Akademik Takip</h1>
                <p className="text-muted-foreground">Derslerinizi, notlarınızı ve görevlerinizi takip edin.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">GPA</CardTitle>
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{calculateGPA()}</div>
                        <p className="text-xs text-muted-foreground">4.0 üzerinden</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Toplam Kredi</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalCredits}</div>
                        <p className="text-xs text-muted-foreground">Bu dönem</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Bekleyen Görevler</CardTitle>
                        <AlertCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{pendingAssignments}</div>
                        <p className="text-xs text-muted-foreground">Tamamlanmamış</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Yaklaşan Sınav</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{exams.length}</div>
                        <p className="text-xs text-muted-foreground">Planlanmış sınav</p>
                    </CardContent>
                </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="courses" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="courses">Dersler</TabsTrigger>
                    <TabsTrigger value="assignments">Görevler</TabsTrigger>
                    <TabsTrigger value="exams">Sınavlar</TabsTrigger>
                </TabsList>

                {/* Courses Tab */}
                <TabsContent value="courses" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Derslerim</CardTitle>
                                    <CardDescription>Aldığınız dersler ve notlarınız</CardDescription>
                                </div>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button size="sm">
                                            <Plus className="h-4 w-4 mr-2" />
                                            Ders Ekle
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Yeni Ders Ekle</DialogTitle>
                                            <DialogDescription>Yeni bir ders ve notunu ekleyin</DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-4 py-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="course-name">Ders Adı</Label>
                                                <Input
                                                    id="course-name"
                                                    placeholder="Örn: İş Hukuku"
                                                    value={newCourse.name}
                                                    onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="course-code">Ders Kodu</Label>
                                                <Input
                                                    id="course-code"
                                                    placeholder="Örn: HUK301"
                                                    value={newCourse.code}
                                                    onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="course-credits">Kredi</Label>
                                                    <Input
                                                        id="course-credits"
                                                        type="number"
                                                        placeholder="6"
                                                        value={newCourse.credits}
                                                        onChange={(e) => setNewCourse({ ...newCourse, credits: e.target.value })}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="course-grade">Not (0-100)</Label>
                                                    <Input
                                                        id="course-grade"
                                                        type="number"
                                                        placeholder="85"
                                                        value={newCourse.grade}
                                                        onChange={(e) => setNewCourse({ ...newCourse, grade: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="course-semester">Dönem</Label>
                                                <Input
                                                    id="course-semester"
                                                    placeholder="2023/2024 Bahar"
                                                    value={newCourse.semester}
                                                    onChange={(e) => setNewCourse({ ...newCourse, semester: e.target.value })}
                                                />
                                            </div>
                                            <Button onClick={addCourse} className="w-full">Ders Ekle</Button>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[500px] pr-4">
                                <div className="space-y-4">
                                    {courses.map((course) => {
                                        const topics = getTopicsForCourse(course.id)
                                        const completedTopics = topics.filter(t => t.completed).length
                                        const topicProgress = topics.length > 0 ? (completedTopics / topics.length) * 100 : 0

                                        return (
                                            <div key={course.id} className="border rounded-lg p-4 space-y-3 hover:shadow-md transition-shadow">
                                                <div className="flex items-start justify-between">
                                                    <div className="space-y-1 flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <div className={`w-3 h-3 rounded-full ${course.color}`} />
                                                            <h3 className="font-semibold">{course.name}</h3>
                                                        </div>
                                                        <p className="text-sm text-muted-foreground">{course.code} • {course.credits} Kredi</p>
                                                        <p className="text-xs text-muted-foreground">{course.semester}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-2xl font-bold">{course.letterGrade}</div>
                                                        <p className="text-sm text-muted-foreground">{course.grade}/100</p>
                                                    </div>
                                                </div>
                                                <Progress value={course.grade} className="h-2" />

                                                {/* Study Topics Section */}
                                                <div className="mt-4 pt-4 border-t">
                                                    <div className="flex items-center justify-between mb-3">
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <h4 className="font-semibold text-sm">Çalışılacak Konular</h4>
                                                                {/* Achievement Badge based on progress */}
                                                                {topicProgress === 100 && (
                                                                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                                                                        ✨ Tamamlandı!
                                                                    </Badge>
                                                                )}
                                                                {topicProgress >= 75 && topicProgress < 100 && (
                                                                    <Badge className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white">
                                                                        🎯 İyi Gidiyor
                                                                    </Badge>
                                                                )}
                                                                {topicProgress >= 50 && topicProgress < 75 && (
                                                                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                                                                        🚀 İlerliyor
                                                                    </Badge>
                                                                )}
                                                                {topicProgress > 0 && topicProgress < 50 && (
                                                                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                                                                        💪 Başlangıç
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                            <p className="text-xs text-muted-foreground">
                                                                {completedTopics}/{topics.length} konu tamamlandı •
                                                                <span className={`font-semibold ml-1 ${topicProgress === 100 ? 'text-green-600' :
                                                                    topicProgress >= 75 ? 'text-blue-600' :
                                                                        topicProgress >= 50 ? 'text-yellow-600' :
                                                                            topicProgress >= 25 ? 'text-orange-600' :
                                                                                'text-red-600'
                                                                    }`}>
                                                                    %{Math.round(topicProgress)}
                                                                </span>
                                                            </p>
                                                            {/* Motivational message */}
                                                            {topics.length > 0 && (
                                                                <p className="text-xs mt-1 italic text-muted-foreground">
                                                                    {topicProgress === 100 && "🎉 Harika! Tüm konuları tamamladınız!"}
                                                                    {topicProgress >= 75 && topicProgress < 100 && "💪 Az kaldı! Son spurt zamanı!"}
                                                                    {topicProgress >= 50 && topicProgress < 75 && "🔥 Yarı yoldasınız, devam edin!"}
                                                                    {topicProgress >= 25 && topicProgress < 50 && "📚 İyi başlangıç, momentum kazandınız!"}
                                                                    {topicProgress > 0 && topicProgress < 25 && "🌱 Her büyük yolculuk bir adımla başlar!"}
                                                                    {topicProgress === 0 && "🎯 Hadi başlayalım! İlk konuyu işaretleyin."}
                                                                </p>
                                                            )}
                                                        </div>
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    onClick={() => setNewTopic({ ...newTopic, courseId: course.id })}
                                                                >
                                                                    <Plus className="h-3 w-3 mr-1" />
                                                                    Konu Ekle
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent>
                                                                <DialogHeader>
                                                                    <DialogTitle>{course.name} - Yeni Konu Ekle</DialogTitle>
                                                                    <DialogDescription>Bu derse çalışmak istediğiniz yeni bir konu ekleyin</DialogDescription>
                                                                </DialogHeader>
                                                                <div className="space-y-4 py-4">
                                                                    <div className="space-y-2">
                                                                        <Label htmlFor="new-topic">Konu Adı</Label>
                                                                        <Input
                                                                            id="new-topic"
                                                                            placeholder="Örn: Kıdem ve İhbar Tazminatı"
                                                                            value={newTopic.topic}
                                                                            onChange={(e) => setNewTopic({ ...newTopic, topic: e.target.value })}
                                                                        />
                                                                    </div>
                                                                </div>
                                                                <DialogFooter>
                                                                    <Button onClick={addTopicToCourse}>Konu Ekle</Button>
                                                                </DialogFooter>
                                                            </DialogContent>
                                                        </Dialog>
                                                    </div>

                                                    {topics.length > 0 ? (
                                                        <div className="space-y-2">
                                                            {/* Enhanced Progress Bar with Color Coding */}
                                                            <div className="relative">
                                                                <div className="h-2.5 w-full bg-gray-200 rounded-full overflow-hidden">
                                                                    <div
                                                                        className={`h-full transition-all duration-500 ease-out ${topicProgress === 100
                                                                            ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                                                                            : topicProgress >= 75
                                                                                ? 'bg-gradient-to-r from-blue-500 to-cyan-600'
                                                                                : topicProgress >= 50
                                                                                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                                                                                    : topicProgress >= 25
                                                                                        ? 'bg-gradient-to-r from-orange-500 to-red-500'
                                                                                        : 'bg-gradient-to-r from-red-500 to-pink-500'
                                                                            }`}
                                                                        style={{ width: `${topicProgress}%` }}
                                                                    />
                                                                </div>
                                                                {/* Milestone markers */}
                                                                <div className="absolute top-0 left-1/4 w-0.5 h-2.5 bg-white/50" />
                                                                <div className="absolute top-0 left-1/2 w-0.5 h-2.5 bg-white/50" />
                                                                <div className="absolute top-0 left-3/4 w-0.5 h-2.5 bg-white/50" />
                                                            </div>
                                                            <div className="space-y-2 max-h-32 overflow-y-auto">
                                                                {topics.map((topic) => (
                                                                    <div
                                                                        key={topic.id}
                                                                        className="flex items-center gap-2 p-2 rounded hover:bg-muted/50 transition-colors"
                                                                    >
                                                                        <Checkbox
                                                                            checked={topic.completed}
                                                                            onCheckedChange={() => toggleTopicCompleted(topic.id)}
                                                                        />
                                                                        <span className={`text-sm flex-1 ${topic.completed ? 'line-through text-muted-foreground' : ''}`}>
                                                                            {topic.topic}
                                                                        </span>
                                                                        {topic.completed && (
                                                                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                                                                        )}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <p className="text-sm text-muted-foreground text-center py-3">
                                                            Henüz konu eklenmemiş. Yukarıdaki butona tıklayarak konu ekleyin.
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Assignments Tab */}
                <TabsContent value="assignments" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Görevlerim</CardTitle>
                                    <CardDescription>Ödevler ve projeleriniz</CardDescription>
                                </div>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button size="sm">
                                            <Plus className="h-4 w-4 mr-2" />
                                            Görev Ekle
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Yeni Görev Ekle</DialogTitle>
                                            <DialogDescription>Yeni bir ödev veya proje ekleyin</DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-4 py-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="assignment-title">Görev Adı</Label>
                                                <Input
                                                    id="assignment-title"
                                                    placeholder="Örn: Vaka Analizi"
                                                    value={newAssignment.title}
                                                    onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="assignment-course">Ders</Label>
                                                <Input
                                                    id="assignment-course"
                                                    placeholder="Örn: İş Hukuku"
                                                    value={newAssignment.course}
                                                    onChange={(e) => setNewAssignment({ ...newAssignment, course: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="assignment-date">Teslim Tarihi</Label>
                                                <Input
                                                    id="assignment-date"
                                                    type="date"
                                                    value={newAssignment.dueDate}
                                                    onChange={(e) => setNewAssignment({ ...newAssignment, dueDate: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="assignment-priority">Öncelik</Label>
                                                <select
                                                    id="assignment-priority"
                                                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                                    value={newAssignment.priority}
                                                    onChange={(e) => setNewAssignment({ ...newAssignment, priority: e.target.value as "high" | "medium" | "low" })}
                                                >
                                                    <option value="low">Düşük</option>
                                                    <option value="medium">Orta</option>
                                                    <option value="high">Yüksek</option>
                                                </select>
                                            </div>
                                            <Button onClick={addAssignment} className="w-full">Görev Ekle</Button>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[400px] pr-4">
                                <div className="space-y-3">
                                    {assignments
                                        .sort((a, b) => {
                                            // Sort by completion status, then by priority, then by date
                                            if (a.completed !== b.completed) return a.completed ? 1 : -1
                                            const priorityOrder = { high: 0, medium: 1, low: 2 }
                                            if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                                                return priorityOrder[a.priority] - priorityOrder[b.priority]
                                            }
                                            return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
                                        })
                                        .map((assignment) => (
                                            <div
                                                key={assignment.id}
                                                className={`border rounded-lg p-4 flex items-start gap-3 hover:shadow-md transition-shadow ${assignment.completed ? "opacity-60 bg-muted/50" : ""
                                                    }`}
                                            >
                                                <Checkbox
                                                    checked={assignment.completed}
                                                    onCheckedChange={() => toggleAssignment(assignment.id)}
                                                    className="mt-1"
                                                />
                                                <div className="flex-1 space-y-1">
                                                    <div className="flex items-center gap-2">
                                                        <h3 className={`font-semibold ${assignment.completed ? "line-through" : ""}`}>
                                                            {assignment.title}
                                                        </h3>
                                                        <Badge variant="outline" className={`${getPriorityColor(assignment.priority)} text-white text-xs`}>
                                                            {assignment.priority === "high" ? "Yüksek" : assignment.priority === "medium" ? "Orta" : "Düşük"}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground">{assignment.course}</p>
                                                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                                        <Clock className="h-3 w-3" />
                                                        <span>
                                                            {new Date(assignment.dueDate).toLocaleDateString("tr-TR", {
                                                                day: "numeric",
                                                                month: "long",
                                                                year: "numeric"
                                                            })}
                                                        </span>
                                                    </div>
                                                </div>
                                                {assignment.completed && (
                                                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                                                )}
                                            </div>
                                        ))}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Exams Tab */}
                <TabsContent value="exams" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Sınavlarım</CardTitle>
                                    <CardDescription>Yaklaşan vize ve final sınavları</CardDescription>
                                </div>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button size="sm">
                                            <Plus className="h-4 w-4 mr-2" />
                                            Sınav Ekle
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Yeni Sınav Ekle</DialogTitle>
                                            <DialogDescription>Yaklaşan bir sınavı takvime ekleyin</DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-4 py-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="exam-title">Sınav Adı</Label>
                                                <Input
                                                    id="exam-title"
                                                    placeholder="Örn: Vize Sınavı"
                                                    value={newExam.title}
                                                    onChange={(e) => setNewExam({ ...newExam, title: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="exam-course">Ders</Label>
                                                <Input
                                                    id="exam-course"
                                                    placeholder="Örn: İş Hukuku"
                                                    value={newExam.course}
                                                    onChange={(e) => setNewExam({ ...newExam, course: e.target.value })}
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="exam-date">Tarih</Label>
                                                    <Input
                                                        id="exam-date"
                                                        type="date"
                                                        value={newExam.date}
                                                        onChange={(e) => setNewExam({ ...newExam, date: e.target.value })}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="exam-time">Saat</Label>
                                                    <Input
                                                        id="exam-time"
                                                        type="time"
                                                        value={newExam.time}
                                                        onChange={(e) => setNewExam({ ...newExam, time: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="exam-location">Konum</Label>
                                                <Input
                                                    id="exam-location"
                                                    placeholder="Örn: A-101"
                                                    value={newExam.location}
                                                    onChange={(e) => setNewExam({ ...newExam, location: e.target.value })}
                                                />
                                            </div>
                                            <Button onClick={addExam} className="w-full">Sınav Ekle</Button>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[400px] pr-4">
                                <div className="space-y-4">
                                    {exams
                                        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                                        .map((exam) => {
                                            const examDate = new Date(exam.date)
                                            const today = new Date()
                                            const daysUntil = Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
                                            const isUrgent = daysUntil <= 7 && daysUntil >= 0

                                            return (
                                                <div
                                                    key={exam.id}
                                                    className={`border rounded-lg p-4 space-y-3 hover:shadow-md transition-shadow ${isUrgent ? "border-red-500 bg-red-50 dark:bg-red-950/20" : ""
                                                        }`}
                                                >
                                                    <div className="flex items-start justify-between">
                                                        <div className="space-y-1 flex-1">
                                                            <div className="flex items-center gap-2">
                                                                <h3 className="font-semibold">{exam.title}</h3>
                                                                {isUrgent && (
                                                                    <Badge variant="destructive" className="text-xs">
                                                                        {daysUntil === 0 ? "Bugün" : `${daysUntil} gün kaldı`}
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                            <p className="text-sm font-medium text-muted-foreground">{exam.course}</p>
                                                            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                                                                <div className="flex items-center gap-1">
                                                                    <Calendar className="h-4 w-4" />
                                                                    <span>
                                                                        {examDate.toLocaleDateString("tr-TR", {
                                                                            day: "numeric",
                                                                            month: "long",
                                                                            year: "numeric"
                                                                        })}
                                                                    </span>
                                                                </div>
                                                                <div className="flex items-center gap-1">
                                                                    <Clock className="h-4 w-4" />
                                                                    <span>{exam.time}</span>
                                                                </div>
                                                            </div>
                                                            {exam.location && (
                                                                <p className="text-sm text-muted-foreground">📍 {exam.location}</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
