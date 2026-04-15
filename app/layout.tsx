"use client"

import "./globals.css"
import { useState } from "react"
import { usePathname } from "next/navigation"

function NavItem({ label, href }: { label: string; href: string }) {
  const pathname = usePathname()
  const active = pathname === href

  return (
    <a
      href={href}
      className={`px-3 py-2 rounded-lg text-sm transition ${
        active
          ? "bg-gray-800 text-white"
          : "text-gray-400 hover:text-white hover:bg-gray-800"
      }`}
    >
      {label}
    </a>
  )
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [role, setRole] = useState("Admin")

  return (
    <html lang="en">
      <body className="bg-gray-950 text-white antialiased">
        <div className="flex h-screen">

          {/* Sidebar */}
          <aside className="w-64 bg-black border-r border-gray-800 p-6">
            <h1 className="text-xl font-semibold mb-8 tracking-tight">
              Healthcare ERP
            </h1>

            <nav className="flex flex-col gap-1 text-sm">
              <NavItem label="Dashboard" href="/" />
              <NavItem label="Patients" href="/patients" />
              <NavItem label="Appointments" href="/appointments" />

              {role === "Admin" && <NavItem label="Billing" href="/billing" />}
              {role !== "Receptionist" && <NavItem label="Lab" href="/lab" />}
              {role === "Admin" && <NavItem label="Staff" href="/staff" />}
              <NavItem label="Pharmacy" href="/pharmacy" />
            </nav>
          </aside>

          {/* Main */}
          <main className="flex-1 px-10 py-8 bg-gray-950 overflow-y-auto">

            {/* Role Switch */}
            <div className="flex justify-end items-center mb-6 gap-2">
              <span className="text-xs text-gray-400">Role</span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-gray-900 border border-gray-800 px-3 py-2 rounded-lg text-sm hover:border-gray-700 transition"
              >
                <option>Admin</option>
                <option>Doctor</option>
                <option>Receptionist</option>
              </select>
            </div>

            {children}
          </main>

        </div>
      </body>
    </html>
  )
}