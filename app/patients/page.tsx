export default function Patients() {
  const patients = [
    { id: 1, name: "John Doe", age: 32, status: "Active" },
    { id: 2, name: "Sarah Smith", age: 45, status: "Inactive" },
    { id: 3, name: "Ravi Kumar", age: 29, status: "Active" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Patients</h1>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm transition shadow">
          + Add Patient
        </button>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-800 text-gray-400 uppercase text-xs tracking-wide">
            <tr className="border-t border-gray-800 hover:bg-gray-800/50 transition">
              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Age</th>
              <th className="text-left p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((p) => (
              <tr
                key={p.id}
                className="border-t border-gray-800 hover:bg-gray-800/40 transition"
              >
                <td className="p-4">{p.name}</td>
                <td className="p-4">{p.age}</td>
                <td className="p-4">
                  <span className="px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-400">
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}