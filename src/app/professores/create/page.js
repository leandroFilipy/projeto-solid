'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NovoProfessorPage() {
  const router = useRouter();

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    const professorParaEnviar = {
      nome: data.nome,
      cref: data.cref,
      especialidade: data.especialidade,
      sobre: data.sobre,
      avaliacao: parseFloat(data.avaliacao || 0),
      cpf: data.cpf
    };

    try {
      const res = await fetch('http://localhost:8081/professor/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(professorParaEnviar),
      });

      if (res.ok) {
        alert('Professor cadastrado com sucesso!');
        router.push('/professores'); 
        router.refresh(); 
      } else {
        const errorData = await res.json().catch(() => ({}));
        alert(`Erro ao cadastrar: ${errorData.message || 'Verifique os dados.'}`);
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
      alert('Não foi possível conectar ao servidor. O Java está rodando?');
    }
  }

  return (
    <div className="min-h-screen p-8 flex justify-center items-center" style={{ backgroundColor: '#09090b', color: 'white' }}>
      <div className="w-full max-w-2xl bg-[#121214] border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        <header className="mb-8">
          <h1 className="text-3xl font-black text-[#f97316] uppercase tracking-tighter">Novo Professor</h1>
          <p className="text-zinc-500 text-sm">Preencha os dados do instrutor</p>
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
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">CREF</label>
            <input name="cref" required type="text" placeholder="123456-G/SP" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all" />
          </div>

          <div className="col-span-2">
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Especialidade</label>
            <input name="especialidade" required type="text" placeholder="Ex: Musculação, Crossfit" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all" />
          </div>

          <div className="col-span-2">
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Sobre / Experiência</label>
            <textarea name="sobre" required rows="3" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all resize-none"></textarea>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Avaliação (0-5)</label>
            <input name="avaliacao" type="number" step="0.1" min="0" max="5" defaultValue="5.0" className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all" />
          </div>

          <div className="col-span-2 flex gap-4 mt-4">
            <button type="submit" className="flex-1 bg-[#f97316] hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-all uppercase text-sm">
              Salvar Cadastro
            </button>
            <Link href="/professores" className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 font-bold py-3 rounded-xl transition-all uppercase text-sm text-center flex items-center justify-center">
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}