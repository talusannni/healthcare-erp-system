import { FileText, IndianRupee, CheckCircle, AlertCircle } from "lucide-react"

export default function Billing() {
  const invoices = [
    {
      id: "INV-001",
      patient: "John Doe",
      amount: "₹5,000",
      status: "Paid",
      date: "12 Apr 2026",
    },
    {
      id: "INV-002",
      patient: "Sarah Smith",
      amount: "₹8,500",
      status: "Pending",
      date: "13 Apr 2026",
    },
    {
      id: "INV-003",
      patient: "Ravi Kumar",
      amount: "₹3,200",
      status: "Overdue",
      date: "10 Apr 2026",
    },
  ]

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-blue-500" />
          <h1 className="text-3xl font-semibold">Billing</h1>
        </div>

        <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <IndianRupee size={16} />
          Create Invoice
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6">
        <SummaryCard title="Total Revenue" value="₹1,25,000" />
        <SummaryCard title="Pending Payments" value="₹22,500" />
        <SummaryCard title="Overdue" value="₹8,200" />
      </div>

      {/* Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-800 text-gray-400 uppercase text-xs tracking-wide">
            <tr>
              <th className="text-left p-4">Invoice ID</th>
              <th className="text-left p-4">Patient</th>
              <th className="text-left p-4">Amount</th>
              <th className="text-left p-4">Date</th>
              <th className="text-left p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {invoices.map((inv) => (
              <tr
                key={inv.id}
                className="border-t border-gray-800 hover:bg-gray-800/40 transition"
              >
                <td className="p-4 text-blue-400">{inv.id}</td>
                <td className="p-4">{inv.patient}</td>
                <td className="p-4">{inv.amount}</td>
                <td className="p-4 text-gray-400">{inv.date}</td>
                <td className="p-4">
                  <StatusBadge status={inv.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}

function SummaryCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
      <p className="text-sm text-gray-400">{title}</p>
      <h2 className="text-2xl font-semibold mt-2">{value}</h2>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    Paid: "bg-green-500/20 text-green-400",
    Pending: "bg-yellow-500/20 text-yellow-400",
    Overdue: "bg-red-500/20 text-red-400",
  }

  return (
    <span className={`px-3 py-1 text-xs rounded-full ${styles[status as keyof typeof styles]}`}>
      {status}
    </span>
  )
}