'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditarAlunoPage() {
  const { id } = useParams();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    altura: '',
    massaCorporal: '',
    nascimento: '',
    user: '',
    senha: ''
  });

  useEffect(() => {
    async function carregarDados() {
      try {
        const res = await fetch(`http://localhost:8081/client/${id}`);
        if (res.ok) {
          const data = await res.json();
          const dataFormatada = data.nascimento ? data.nascimento.split('T')[0] : '';
          
          setFormData({
            ...data,
            nascimento: dataFormatada
          });
        }
      } catch (error) {
        console.error("Erro ao carregar:", error);
      }
    }
    if (id) carregarDados();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:8081/client/update/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Dados atualizados com sucesso!");
        router.push(`/alunos/${id}`); 
      } else {
        alert("Erro ao atualizar.");
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8 flex justify-center">
      <div className="w-full max-w-2xl bg-[#121214] border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        <header className="mb-10 border-b border-zinc-800 pb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-[#f97316] uppercase">Editar Aluno</h1>
            <p className="text-zinc-500 text-sm">Atualize as informações de {formData.nome}</p>
          </div>
          <Link href={`/alunos/${id}`} className="text-zinc-500 hover:text-white text-xs font-bold uppercase">
            Cancelar
          </Link>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
          <div className="col-span-2">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Nome Completo</label>
            <input 
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-[#f97316] outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">CPF (Não editável)</label>
            <input 
              value={formData.cpf}
              disabled
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-zinc-500 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Data de Nascimento</label>
            <input 
              type="date"
              name="nascimento"
              value={formData.nascimento}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-[#f97316] outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Altura (m)</label>
            <input 
              name="altura"
              type="number"
              step="0.01"
              value={formData.altura}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-[#f97316] outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Peso (kg)</label>
            <input 
              name="massaCorporal"
              type="number"
              step="0.1"
              value={formData.massaCorporal}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-[#f97316] outline-none"
            />
          </div>

          <div className="col-span-2 bg-orange-500/5 p-6 rounded-2xl border border-orange-500/10 mt-4">
             <h3 className="text-[#f97316] text-xs font-bold uppercase mb-4 tracking-widest">Credenciais de Acesso</h3>
             <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-[10px] text-zinc-500 uppercase mb-1">Usuário</label>
                    <input 
                      name="user"
                      value={formData.user}
                      onChange={handleChange}
                      className="w-full bg-black border border-zinc-800 rounded-lg py-2 px-3 focus:border-[#f97316] outline-none"
                    />
                </div>
                <div>
                    <label className="block text-[10px] text-zinc-500 uppercase mb-1">Nova Senha</label>
                    <input 
                      name="senha"
                      type="password"
                      placeholder="Deixe em branco para manter"
                      onChange={handleChange}
                      className="w-full bg-black border border-zinc-800 rounded-lg py-2 px-3 focus:border-[#f97316] outline-none"
                    />
                </div>
             </div>
          </div>

          <button 
            type="submit"
            className="col-span-2 bg-[#f97316] hover:bg-orange-600 text-white font-black py-4 rounded-2xl transition-all uppercase tracking-widest shadow-lg mt-4"
          >
            Salvar Alterações
          </button>
        </form>
      </div>
    </div>
  );
}