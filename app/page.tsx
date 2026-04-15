"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

export default function Dashboard() {
  const data = [
    { name: "Mon", patients: 30 },
    { name: "Tue", patients: 45 },
    { name: "Wed", patients: 60 },
    { name: "Thu", patients: 50 },
    { name: "Fri", patients: 70 },
  ]

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1">
          Overview of system activity
        </p>
      </div>

      <div className="h-px bg-gray-800" />

      {/* Chart */}
      <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-2xl p-6">
        <h2 className="text-lg font-medium mb-4">Patient Visits</h2>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Line type="monotone" dataKey="patients" stroke="#3b82f6" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  )
}