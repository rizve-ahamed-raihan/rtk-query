// import type { ReactNode } from "react";

import type { ReactNode } from "react";

interface AppLayoutProps {
  title?: string;
  children: ReactNode;
}

export default function AppLayout({
  title = "User Management",
  children,
}: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 to-white text-gray-800">
      {/* 🔹 Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">{title}</h1>

          {/* Navigation */}
          <nav className="space-x-4">
            <button className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition">
              Dashboard
            </button>
            <button className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition">
              Users
            </button>
          </nav>
        </div>
      </header>

      {/* 🔹 Main Content */}
      <main className="flex-grow w-full flex justify-center items-center px-4 py-10">
        <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg p-8">
          {children}
        </div>
      </main>

      {/* 🔹 Footer */}
      <footer className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Rayhan CRUD App. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
