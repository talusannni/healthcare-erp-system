import { FlaskConical, FileSearch, CheckCircle, Clock } from "lucide-react"

export default function Lab() {
  const tests = [
    {
      id: "LAB-001",
      patient: "John Doe",
      test: "Blood Test",
      date: "15 Apr 2026",
      status: "Completed",
    },
    {
      id: "LAB-002",
      patient: "Sarah Smith",
      test: "X-Ray",
      date: "15 Apr 2026",
      status: "Processing",
    },
    {
      id: "LAB-003",
      patient: "Ravi Kumar",
      test: "MRI Scan",
      date: "14 Apr 2026",
      status: "Pending",
    },
  ]

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <FlaskConical className="w-6 h-6 text-blue-500" />
          <h1 className="text-3xl font-semibold">Lab Management</h1>
        </div>

        <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm">
          + Add Test
        </button>
      </div>

      {/* Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-800 text-gray-400 uppercase text-xs tracking-wide">
            <tr>
              <th className="text-left p-4">Test ID</th>
              <th className="text-left p-4">Patient</th>
              <th className="text-left p-4">Test</th>
              <th className="text-left p-4">Date</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {tests.map((t) => (
              <tr
                key={t.id}
                className="border-t border-gray-800 hover:bg-gray-800/40 transition"
              >
                <td className="p-4 text-blue-400">{t.id}</td>
                <td className="p-4">{t.patient}</td>
                <td className="p-4">{t.test}</td>
                <td className="p-4 text-gray-400">{t.date}</td>
                <td className="p-4">
                  <StatusBadge status={t.status} />
                </td>
                <td className="p-4">
                  <button className="text-blue-400 hover:underline text-sm">
                    View Report
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    Completed: "bg-green-500/20 text-green-400",
    Processing: "bg-blue-500/20 text-blue-400",
    Pending: "bg-yellow-500/20 text-yellow-400",
  }

  const icons = {
    Completed: <CheckCircle size={14} />,
    Processing: <Clock size={14} />,
    Pending: <FileSearch size={14} />,
  }

  return (
    <span
      className={`px-3 py-1 text-xs rounded-full flex items-center gap-1 w-fit ${
        styles[status as keyof typeof styles]
      }`}
    >
      {icons[status as keyof typeof icons]}
      {status}
    </span>
  )
}