import { Users, Stethoscope, UserCheck } from "lucide-react"

export default function Staff() {
  const staff = [
    {
      id: 1,
      name: "Dr. Sharma",
      role: "Doctor",
      department: "Cardiology",
      status: "Available",
    },
    {
      id: 2,
      name: "Nurse Anjali",
      role: "Nurse",
      department: "Emergency",
      status: "Busy",
    },
    {
      id: 3,
      name: "Dr. Khan",
      role: "Doctor",
      department: "Radiology",
      status: "Off Duty",
    },
  ]

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6 text-blue-500" />
          <h1 className="text-3xl font-semibold">Staff Management</h1>
        </div>

        <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm">
          + Add Staff
        </button>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-3 gap-6">
        {staff.map((s) => (
          <div
            key={s.id}
            className="bg-gray-900 border border-gray-800 p-5 rounded-2xl hover:border-gray-700 transition"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-medium">{s.name}</h2>
              <StatusBadge status={s.status} />
            </div>

            <div className="space-y-2 text-sm text-gray-400">
              <p className="flex items-center gap-2">
                <Stethoscope size={14} />
                {s.role}
              </p>

              <p>{s.department}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    Available: "bg-green-500/20 text-green-400",
    Busy: "bg-yellow-500/20 text-yellow-400",
    "Off Duty": "bg-gray-500/20 text-gray-400",
  }

  return (
    <span className={`px-3 py-1 text-xs rounded-full ${styles[status as keyof typeof styles]}`}>
      {status}
    </span>
  )
}