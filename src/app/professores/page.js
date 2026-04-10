'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ProfessoresPage() {
  const [professores, setProfessores] = useState([]);
  const [busca, setBusca] = useState('');
  const router = useRouter();

  async function carregarProfessores() {
    try {
      const res = await fetch('http://localhost:8081/professor/list', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setProfessores(data);
      }
    } catch (error) {
      console.error("Erro ao carregar professores:", error);
    }
  }

  useEffect(() => {
    carregarProfessores();
  }, []);

  async function handleDeletar(e, id) {
    e.stopPropagation(); 
    
    if (confirm("Deseja realmente remover este professor?")) {
      try {
        const res = await fetch(`http://localhost:8081/professor/delete/${id}`, {
          method: 'DELETE',
        });

        if (res.ok) {
          alert("Professor removido!");
          carregarProfessores();
        } else {
          alert("Erro ao remover.");
        }
      } catch (error) {
        console.error("Erro:", error);
      }
    }
  }

  const professoresFiltrados = professores.filter((prof) => {
    const termo = busca.toLowerCase();
    return (
      prof.nome?.toLowerCase().includes(termo) ||
      prof.cpf?.includes(termo)
    );
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8 font-sans">
      <div className="mb-6">
        <button
          onClick={() => router.push('/')}  
          className="flex items-center gap-2 text-zinc-500 hover:text-[#f97316] text-[10px] font-black uppercase tracking-widest transition-all w-fit"
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
            <path fillRule="evenodd" d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5z"/>
          </svg>
          Voltar ao Início
        </button>
      </div>
      {/*  */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-5xl font-black text-[#f97316] tracking-tight uppercase">
            PROFESSORES
          </h1>
          <p className="text-zinc-500 text-sm mt-1">Corpo docente e instrutores</p>
        </div>
        <Link href="/professores/create" className="bg-[#f97316] hover:bg-[#f98100] text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-lg shadow-cyan-900/20">
          + Novo Professor
        </Link>
      </div>

      {/* */}
      <div className="relative mb-8">
        <input 
          type="text" 
          placeholder="Buscar professor por nome ou CPF..." 
          className="w-full bg-[#121212] border border-zinc-800/50 rounded-2xl py-4 px-6 focus:outline-none focus:border-cyan-500 transition-colors text-zinc-300 placeholder:text-zinc-600 shadow-inner"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {}
      <div className="bg-[#0f0f0f] border border-zinc-800/40 rounded-[2rem] overflow-hidden shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-800/60 text-zinc-600 text-[11px] uppercase tracking-[0.2em]">
              <th className="px-8 py-6 font-bold">Professor</th>
              <th className="px-8 py-6 font-bold">CPF</th>
              <th className="px-8 py-6 font-bold">Especialidade</th>
              <th className="px-8 py-6 font-bold text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/40">
            {professoresFiltrados.map((prof) => (
              <tr 
                key={prof.id} 
                onClick={() => router.push(`/professores/${prof.id}`)}
                className="hover:bg-white/[0.05] cursor-pointer transition-colors group"
              >
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 text-[#f97316] flex items-center justify-center font-black border border-bg-orange-500/10 group-hover:bg-orange-500 group-hover:text-black transition-all">
                      {prof.nome?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className="block font-bold text-zinc-200 uppercase text-sm">
                        {prof.nome}
                      </span>
                      <span className="text-[10px] text-zinc-600 font-mono italic">ID: #{prof.id}</span>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5 text-zinc-500 font-mono text-xs">
                  {prof.cpf}
                </td>
                <td className="px-8 py-5">
                  <span className="text-xs font-bold text-zinc-400 bg-zinc-800/50 px-3 py-1 rounded-lg">
                    {prof.especialidade || 'Instrutor'}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-3">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/professores/edit/${prof.id}`);
                      }}
                      className="bg-zinc-800 hover:bg-zinc-700 text-white text-[10px] font-bold py-2 px-4 rounded-lg uppercase transition-all"
                    >
                      Editar
                    </button>
                    <button 
                      onClick={(e) => handleDeletar(e, prof.id)}
                      className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white text-[10px] font-bold py-2 px-4 rounded-lg uppercase transition-all"
                    >
                      Remover
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* */}
        {professoresFiltrados.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-zinc-600 font-medium tracking-widest uppercase text-xs">
              Nenhum professor encontrado.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}