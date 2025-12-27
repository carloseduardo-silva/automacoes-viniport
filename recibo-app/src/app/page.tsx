import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-start p-4">

      <h1 className="text-3xl font-bold mb-2 text-slate-900 text-center mt-4">Bem-vindo ao Painel de Automações</h1>
      <h2 className="text-lg text-slate-600 mb-8 text-center">Automações ViniPortServicos</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Link href="/recibo-vt" className="block bg-slate-50 rounded-xl  max-w-[320px] shadow p-6 hover:shadow-lg border border-slate-100 transition">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-blue-100 text-blue-600 rounded-full p-2">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 17v-2a4 4 0 0 1 4-4h6" /><path d="M9 5v2a4 4 0 0 0 4 4h6" /><rect width="18" height="18" x="3" y="3" rx="2" /></svg>
            </span>
            <span className="font-bold text-lg text-blue-600">Sistema de Recibos VT</span>
          </div>
          <p className="text-slate-500 text-sm">Gere recibos de vale-transporte para funcionários de forma rápida e automatizada.</p>
        </Link>
      </div>

      <footer className="text-center mt-4 text-slate-400 text-xs absolute bottom-2">
        Desenvolvido para Gestão de Portaria &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}