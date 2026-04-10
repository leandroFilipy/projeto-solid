'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DetalhesAluno() {
  const params = useParams();
  const id = params.id;
  const router = useRouter();
  const [aluno, setAluno] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function buscarAluno() {
      if (!id) return;
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:8081/client/list/${id}`, { cache: 'no-store' });

        if (res.ok) {
          const data = await res.json();
          setAluno(data);
        } else {
          alert("Aluno não encontrado!");
          router.push('/alunos');
        }
      } catch (error) {
        console.error("Erro de conexão:", error);
      } finally {
        setLoading(false);
      }
    }
    buscarAluno();
  }, [id, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-white gap-4">
        <div className="w-12 h-12 border-4 border-[#f97316] border-t-transparent rounded-full animate-spin"></div>
        <p className="font-bold tracking-widest uppercase text-xs text-zinc-500">Buscando Atleta...</p>
      </div>
    );
  }

  if (!aluno) return null;

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-4 md:p-8 flex justify-center items-start">
      <div className="w-full max-w-3xl bg-[#121214] border border-zinc-800 rounded-3xl p-6 md:p-10 shadow-2xl mt-4 md:mt-10">

        <header className="flex justify-between items-center mb-10 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-[#f97316] uppercase tracking-tighter">
              {aluno.nome}
            </h1>
            <p className="text-zinc-500 font-mono text-sm">
              MATRÍCULA: <span className="text-zinc-300">#{id?.toString().padStart(4, '0')}</span>
            </p>
          </div>
          <button
            onClick={() => router.push('/alunos')}
            className="bg-zinc-800 hover:bg-zinc-700 px-6 py-2 rounded-xl text-xs font-bold transition-all uppercase"
          >
            Voltar
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* */}
          <div className="space-y-6">
            <DataField label="CPF" value={aluno.cpf} />
            <DataField
              label="Data de Nascimento"
              value={aluno.nascimento ? new Date(aluno.nascimento).toLocaleDateString('pt-BR') : '---'}
            />
          </div>

          {/*  */}
          <div className="bg-black/40 p-6 rounded-3xl border border-zinc-800/50 flex flex-col justify-center">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Data de Cadastro</label>
            <p className="text-xl font-mono text-zinc-200">
              {aluno.dataCadastro ? new Date(aluno.dataCadastro).toLocaleDateString('pt-BR') : '---'}
            </p>
            <p className="text-[10px] text-zinc-600 uppercase mt-2 font-bold italic">Registro ativo no sistema</p>
          </div>
        </div>

        <footer className="mt-12 pt-6 border-t border-zinc-800 flex justify-end">
          <Link
            href={`/alunos/edit/${id}`}
            className="px-8 py-3 bg-[#f97316] hover:bg-[#ea580c] text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-orange-900/20"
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