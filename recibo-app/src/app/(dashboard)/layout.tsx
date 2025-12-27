import React from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col p-6 gap-8 shadow-lg">
        <div>
          <h2 className="text-2xl font-bold mb-1">Automações ViniPortServicos</h2>
          <p className="text-slate-400 text-sm">Menu de Serviços</p>
        </div>
        <nav className="flex flex-col gap-4">
          <Link href="/" className="hover:text-blue-400 font-semibold">Home</Link>
          <Link href="/servicos/recibos-vt" className="flex items-center gap-2 hover:text-blue-400">
            <FileText size={18} /> Sistema de Recibos VT
          </Link>
        </nav>
      </aside>
      {/* Main content */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
