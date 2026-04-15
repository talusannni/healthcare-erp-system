import { Pill, AlertTriangle, Plus } from "lucide-react"

export default function Pharmacy() {
  const medicines = [
    {
      id: 1,
      name: "Paracetamol",
      stock: 120,
      price: "₹50",
      status: "In Stock",
    },
    {
      id: 2,
      name: "Amoxicillin",
      stock: 20,
      price: "₹120",
      status: "Low Stock",
    },
    {
      id: 3,
      name: "Insulin",
      stock: 0,
      price: "₹500",
      status: "Out of Stock",
    },
  ]

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Pill className="w-6 h-6 text-blue-500" />
          <h1 className="text-3xl font-semibold">Pharmacy</h1>
        </div>

        <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <Plus size={16} />
          Add Medicine
        </button>
      </div>

      {/* Alert */}
      <div className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-xl flex items-center gap-3">
        <AlertTriangle className="text-yellow-400" size={18} />
        <p className="text-sm text-yellow-300">
          2 medicines are low or out of stock
        </p>
      </div>

      {/* Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-800 text-gray-400 uppercase text-xs tracking-wide">
            <tr>
              <th className="text-left p-4">Medicine</th>
              <th className="text-left p-4">Stock</th>
              <th className="text-left p-4">Price</th>
              <th className="text-left p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {medicines.map((m) => (
              <tr
                key={m.id}
                className="border-t border-gray-800 hover:bg-gray-800/40 transition"
              >
                <td className="p-4 font-medium">{m.name}</td>
                <td className="p-4">{m.stock}</td>
                <td className="p-4">{m.price}</td>
                <td className="p-4">
                  <StatusBadge status={m.status} />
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
    "In Stock": "bg-green-500/20 text-green-400",
    "Low Stock": "bg-yellow-500/20 text-yellow-400",
    "Out of Stock": "bg-red-500/20 text-red-400",
  }

  return (
    <span className={`px-3 py-1 text-xs rounded-full ${styles[status as keyof typeof styles]}`}>
      {status}
    </span>
  )
}