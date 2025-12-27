export default function Home() {
  return (
    <div className="max-w-4xl mx-auto mt-12">
      <h1 className="text-4xl font-bold mb-2 text-slate-900">Bem-vindo ao Painel de Automações</h1>
      <h2 className="text-lg text-slate-600 mb-8">Automações ViniPortServicos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <a href="/servicos/recibos-vt" className="block bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-blue-100 text-blue-600 rounded-full p-2"><svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 17v-2a4 4 0 0 1 4-4h6"/><path d="M9 5v2a4 4 0 0 0 4 4h6"/><rect width="18" height="18" x="3" y="3" rx="2"/></svg></span>
            <span className="font-bold text-lg">Sistema de Recibos VT</span>
          </div>
          <p className="text-slate-500 text-sm">Gere recibos de vale-transporte para funcionários de forma rápida e automatizada.</p>
        </a>
        {/* Outros cards de serviços podem ser adicionados aqui futuramente */}
      </div>
    </div>
  );
}
