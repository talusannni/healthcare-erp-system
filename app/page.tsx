import { Users, CalendarDays, IndianRupee, Activity } from "lucide-react"

export default function Dashboard() {
  return (
    <div className="space-y-8">
<p className="text-xs text-gray-500">
  Last updated: Just now
</p>
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Dashboard
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Overview of hospital operations
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <Card icon={<Users />} title="Patients" value="1,240" />
        <Card icon={<CalendarDays />} title="Appointments" value="86" />
        <Card icon={<IndianRupee />} title="Revenue" value="₹4,20,000" />
        <Card icon={<Activity />} title="Lab Tests" value="32" />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-2 gap-6">

        {/* Recent Activity */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-medium mb-4">Recent Activity</h2>

          <div className="space-y-4 text-sm text-gray-400">
            <ActivityItem text="New patient registered" />
            <ActivityItem text="Invoice generated for ₹5,000" />
            <ActivityItem text="Lab report completed" />
            <ActivityItem text="Appointment booked" />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-medium mb-4">Quick Actions</h2>

          <div className="grid grid-cols-2 gap-4">
            <ActionButton label="Add Patient" />
            <ActionButton label="Book Appointment" />
            <ActionButton label="Create Invoice" />
            <ActionButton label="Add Test" />
          </div>
        </div>

      </div>
    </div>
  )
}

function Card({ icon, title, value }: any) {
  return (
    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl flex items-center gap-4">
      <div className="p-3 bg-gray-800 rounded-xl text-blue-500">
        {icon}
      </div>

      <div>
        <p className="text-sm text-gray-400">{title}</p>
        <h2 className="text-2xl font-semibold">{value}</h2>
      </div>
    </div>
  )
}

function ActivityItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-2 h-2 bg-blue-500 rounded-full" />
      <p>{text}</p>
    </div>
  )
}

function ActionButton({ label }: { label: string }) {
  return (
    <button className="bg-gray-800 hover:bg-gray-700 p-4 rounded-xl text-sm text-left transition">
      {label}
    </button>
  )
}