import { CalendarDays, Clock, User } from "lucide-react"

export default function Appointments() {
  const appointments = [
    {
      id: 1,
      patient: "John Doe",
      doctor: "Dr. Sharma",
      time: "10:00 AM",
      status: "Scheduled",
    },
    {
      id: 2,
      patient: "Sarah Smith",
      doctor: "Dr. Reddy",
      time: "11:30 AM",
      status: "Completed",
    },
    {
      id: 3,
      patient: "Ravi Kumar",
      doctor: "Dr. Khan",
      time: "02:00 PM",
      status: "Cancelled",
    },
  ]

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <CalendarDays className="w-6 h-6 text-blue-500" />
          <h1 className="text-3xl font-semibold">Appointments</h1>
        </div>

        <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <CalendarDays size={16} />
          Book Appointment
        </button>
      </div>

      {/* Layout */}
      <div className="grid grid-cols-3 gap-6">

        {/* LEFT */}
        <div className="col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <h2 className="text-lg font-medium mb-4 text-gray-300">Today</h2>

          <div className="space-y-3">
            {appointments.map((a) => (
              <div
                key={a.id}
                className="p-4 rounded-xl bg-gray-800 hover:bg-gray-700 transition flex justify-between items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <User size={16} className="text-gray-400" />
                    <p className="font-medium">{a.patient}</p>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span>{a.doctor}</span>

                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      {a.time}
                    </div>
                  </div>
                </div>

                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <h2 className="text-lg font-medium mb-4 text-gray-300">Schedule</h2>

          <div className="grid grid-cols-7 gap-2 text-center text-xs text-gray-500 mb-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2 text-sm">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="p-2 rounded-lg bg-gray-800 hover:bg-blue-600 hover:text-white transition cursor-pointer"
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    Scheduled: "bg-yellow-500/20 text-yellow-400",
    Completed: "bg-green-500/20 text-green-400",
    Cancelled: "bg-red-500/20 text-red-400",
  }

  return (
    <span
      className={`px-3 py-1 text-xs rounded-full ${
        styles[status as keyof typeof styles]
      }`}
    >
      {status}
    </span>
  )
}