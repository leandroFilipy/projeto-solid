'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DetalhesProfessor() {
  const params = useParams();
  const id = params.id;
  const router = useRouter();
  const [professor, setProfessor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function buscarProfessor() {
      if (!id) return;
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:8081/professor/list/${id}`, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          setProfessor(data);
        } else {
          router.push('/professores');
        }
      } catch (error) {
        console.error("Erro:", error);
      } finally {
        setLoading(false);
      }
    }
    buscarProfessor();
  }, [id, router]);

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Carregando...</div>;
  if (!professor) return null;

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-4 md:p-8 flex justify-center items-start">
      <div className="w-full max-w-3xl bg-[#121214] border border-zinc-800 rounded-3xl p-6 md:p-10 shadow-2xl mt-4">
        
        <header className="flex justify-between items-center mb-10 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-cyan-500 uppercase tracking-tighter">
                {professor.nome}
            </h1>
            <p className="text-zinc-500 font-mono text-sm">
                REGISTRO PROFISSIONAL: <span className="text-zinc-300">#{id}</span>
            </p>
          </div>
          <button onClick={() => router.back()} className="bg-zinc-800 hover:bg-zinc-700 px-6 py-2 rounded-xl text-xs font-bold transition-all uppercase">
            Voltar
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <DataField label="CPF" value={professor.cpf} />
            <DataField label="Especialidade / Cargo" value={professor.especialidade} />
            <DataField label="CREF" value={professor.cref} />
          </div>

          <div className="bg-black/40 p-6 rounded-3xl border border-zinc-800/50">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Sobre / Biografia</label>
            <p className="text-zinc-300 text-sm leading-relaxed">
              {professor.sobre || "Nenhuma biografia informada."}
            </p>
            <div className="mt-6 pt-6 border-t border-zinc-800/50">
               <span className="text-zinc-500 text-xs font-bold uppercase">Avaliação</span>
               <p className="text-2xl font-black text-yellow-500">{professor.avaliacao || '0.0'} ⭐</p>
            </div>
          </div>
        </div>

        <footer className="mt-12 pt-6 border-t border-zinc-800 flex justify-end">
            <Link 
              href={`/professores/edit/${id}`} 
              className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all"
            >
                Editar Perfil
            </Link>
        </footer>
      </div>
    </div>
  );
}

function DataField({ label, value }) {
  return (
    <div>
      <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">{label}</label>
      <p className="text-lg font-medium text-zinc-200">{value || '---'}</p>
    </div>
  );
}