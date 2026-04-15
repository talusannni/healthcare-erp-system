import "./globals.css"
import "@fontsource/inter"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100">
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
              <NavItem label="Billing" href="/billing" />
              <NavItem label="Pharmacy" href="/pharmacy" />
              <NavItem label="Lab" href="/lab" />
              <NavItem label="Staff" href="/staff" />
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-10 bg-gray-950 overflow-y-auto">
            {children}
          </main>

        </div>
      </body>
    </html>
  )
}

function NavItem({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition"
    >
      {label}
    </a>
  )
}