"use client"

import React from 'react'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const rawData = [
    { name: "Pzt", completed: 4, goal: 8 },
    { name: "Sal", completed: 3, goal: 8 },
    { name: "Çar", completed: 7, goal: 8 },
    { name: "Per", completed: 5, goal: 8 },
    { name: "Cum", completed: 2, goal: 8 },
    { name: "Cmt", completed: 6, goal: 8 },
    { name: "Paz", completed: 4, goal: 8 },
]

const data = rawData.map(item => ({
    ...item,
    remaining: item.goal - item.completed
}))

const colors = [
    "#3b82f6", // blue
    "#8b5cf6", // violet
    "#ec4899", // pink
    "#ef4444", // red
    "#f97316", // orange
    "#eab308", // yellow
    "#22c55e", // green
]

export function WeeklyProgress() {
    return (
        <Card className="col-span-4">
            <CardHeader>
                <CardTitle>Haftalık Verimlilik</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={350}>
                    <BarChart
                        layout="vertical"
                        data={data}
                        margin={{ top: 0, right: 20, left: 0, bottom: 0 }}
                        barSize={20}
                    >
                        <XAxis type="number" hide />
                        <YAxis
                            dataKey="name"
                            type="category"
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            width={40}
                        />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            formatter={(value: any, name: string) => {
                                if (name === "remaining") return [null, null] as any
                                return [`${value} Görev`, "Tamamlanan"]
                            }}
                            labelStyle={{ color: "#666" }}
                        />
                        {/* Completed Bar (Colored) */}
                        <Bar dataKey="completed" stackId="a" radius={[0, 0, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                            ))}
                        </Bar>
                        {/* Remaining Bar (Gray Background) */}
                        <Bar dataKey="remaining" stackId="a" fill="#f3f4f6" radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
