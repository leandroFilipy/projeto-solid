'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NovoAlunoPage() {
  const router = useRouter();

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    const data = Object.fromEntries(formData);
    
    const alunoParaEnviar = {
      ...data,
      altura: parseFloat(data.altura),
      massaCorporal: parseFloat(data.massaCorporal),
      dataCadastro: new Date().toISOString(),
      imc: (parseFloat(data.massaCorporal) / (parseFloat(data.altura) * parseFloat(data.altura))).toFixed(2)
    };

    try {
      const res = await fetch('http://localhost:8081/client/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(alunoParaEnviar),
      });

      if (res.ok) {
        alert('Aluno cadastrado com sucesso!');
        router.push('/alunos'); 
        router.refresh(); 
      } else {
        alert('Erro ao cadastrar aluno.');
      }
    } catch (error) {
      console.error("Erro:", error);
      alert('Não foi possível conectar ao servidor.');
    }
  }

  return (
    <div className="min-h-screen p-8 flex justify-center items-center" style={{ backgroundColor: '#09090b', color: 'white' }}>
      <div className="w-full max-w-2xl bg-[#121214] border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        <header className="mb-8">
          <h1 className="text-3xl font-black text-[#f97316] uppercase tracking-tighter">Novo Aluno</h1>
          <p className="text-zinc-500 text-sm">Preencha os dados para matrícula</p>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
          <div className="col-span-2">
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Nome Completo</label>
            <input name="nome" required type="text" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all" />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">CPF</label>
            <input name="cpf" required type="text" placeholder="000.000.000-00" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all" />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Nascimento</label>
            <input name="nascimento" required type="date" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all" />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Altura (m)</label>
            <input name="altura" required type="number" step="0.01" placeholder="1.75" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all" />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Peso (kg)</label>
            <input name="massaCorporal" required type="number" step="0.1" placeholder="70.5" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all" />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Usuário</label>
            <input name="user" required type="text" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all" />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Senha</label>
            <input name="senha" required type="password" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all" />
          </div>

          <div className="col-span-2 flex gap-4 mt-4">
            <button type="submit" className="flex-1 bg-[#f97316] hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-all uppercase text-sm">
              Salvar Matrícula
            </button>
            <Link href="/alunos" className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 font-bold py-3 rounded-xl transition-all uppercase text-sm text-center">
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}