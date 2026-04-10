import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen bg-black">
      
      {/* SIDEBAR PRETA (Exatamente como na referência) */}
      <aside className="w-64 border-r border-zinc-800 bg-black/90 p-6 flex flex-col z-10 shrink-0">
        <div className="flex items-center gap-3 mb-10 px-2">
          {/* LOGO LARANJA */}
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-black bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.4)]">
            H
          </div>
          <span className="font-extrabold text-xl tracking-tighter text-white">GYMHUB</span>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          <p className="text-[10px] text-zinc-600 font-bold mb-3 tracking-widest uppercase">Menu Principal</p>
          <Link href="/" className="flex items-center gap-3 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm font-semibold text-white transition-all">
            <span className="text-sm">□</span> Dashboard
          </Link>
          <Link href="/alunos" className="flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-white hover:bg-zinc-900/50 rounded-xl text-sm font-medium transition-all">
            <span className="text-sm">◯</span> Alunos
          </Link>
          <Link href="/professores" className="flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-white hover:bg-zinc-900/50 rounded-xl text-sm font-medium transition-all">
            <span className="text-sm">☗</span> Corpo Docente
          </Link>
          <Link href="/staff" className="flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-white hover:bg-zinc-900/50 rounded-xl text-sm font-medium transition-all">
             <span className="text-sm">☗</span> Financeiro
          </Link>
        </nav>

        <div className="mt-auto px-4 py-3 bg-zinc-900 rounded-2xl border border-zinc-800">
           <p className="text-[10px] font-bold text-zinc-500 uppercase">Gestão Elite</p>
           <span className="text-xs font-semibold">Protótipo v1</span>
        </div>
      </aside>

      {/* ÁREA PRINCIPAL */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          
          {/* HEADER COM AÇÃO */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs text-zinc-500">BEM-VINDO DE VOLTA</p>
              <h1 className="text-4xl font-black tracking-tight text-white mt-1">Visão Geral</h1>
            </div>
            <button className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-zinc-200 transition-all active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Novo Registro +
            </button>
          </header>

          {/* HERO BANNER COM IMAGEM (Exatamente como na referência) */}
          <div 
            className="w-full h-56 rounded-3xl mb-12 bg-zinc-900 bg-cover bg-center p-8 flex flex-col justify-end relative overflow-hidden group border border-zinc-800"
            style={{ backgroundImage: "url('/gym-background.jpg')" }}
          >
            {/* Camada de Gradiente */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent z-0"></div>
            
            <div className="relative z-10">
              <h2 className="text-5xl font-black text-orange-500 tracking-tighter uppercase mb-1">DASHBOARD</h2>
              <p className="text-zinc-300">Central de comando operacional.</p>
            </div>
          </div>

          {/* KPI CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            
            <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[2rem] hover:border-zinc-700 transition-all duration-300">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6">Membros Totais</p>
              <div className="flex items-baseline gap-3">
                <span className="text-6xl font-black tracking-tighter text-white">1.240</span>
                <span className="text-green-500 text-sm font-bold bg-green-500/10 px-2 py-1 rounded-lg">+12%</span>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[2rem] hover:border-zinc-700 transition-all duration-300">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6">Presenças Agora</p>
              <div className="flex items-baseline gap-3">
                <span className="text-6xl font-black tracking-tighter text-orange-500">84</span>
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
              </div>
            </div>

            <div className="border border-dashed border-zinc-700 p-8 rounded-[2rem] flex flex-col justify-center items-center text-center group hover:bg-zinc-900/20 transition-all">
              <p className="text-zinc-400 text-sm font-medium mb-4 px-4">Relatórios detalhados de performance.</p>
              <button className="text-white text-xs font-bold py-2 px-4 rounded-xl border border-zinc-800 hover:bg-white hover:text-black transition-all uppercase">
                Gerar PDF
              </button>
            </div>
          </div>

          {/* BLOCOS INFERIORES */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* AÇÕES RÁPIDAS */}
            <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[2rem]">
               <h3 className="text-lg font-bold text-white mb-6">Ações Rápidas</h3>
               <div className="space-y-3">
                  <button className="w-full flex justify-between items-center p-5 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-white hover:text-black transition-all">
                     <span className="font-semibold">Gerenciar Alunos</span> <span>→</span>
                  </button>
                  <button className="w-full flex justify-between items-center p-5 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-white hover:text-black transition-all">
                     <span className="font-semibold">Gerenciar Professores</span> <span>→</span>
                  </button>
                  <button className="w-full flex justify-between items-center p-5 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-white hover:text-black transition-all">
                     <span className="font-semibold">Criar Treino</span> <span>→</span>
                  </button>
               </div>
            </div>

            {/* ATIVIDADE RECENTE */}
            <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[2rem]">
                <h3 className="text-lg font-bold text-white mb-6">Atividade Recente</h3>
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex gap-4 items-center p-4 border-b border-zinc-800 last:border-0">
                        <div className="w-10 h-10 rounded-full bg-orange-500/10 text-orange-500 font-bold flex items-center justify-center">J</div>
                        <div className="flex-1">
                            <p className="font-semibold">João Silva</p>
                            <p className="text-xs text-zinc-500">completou o treino de peito</p>
                        </div>
                        <span className="text-[10px] text-zinc-600 font-medium">há 5 min</span>
                    </div>
                  ))}
                </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}