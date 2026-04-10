'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function EditarProfessor() {
    const { id } = useParams();
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        nome: '',
        cref: '',
        especialidade: '',
        sobre: '',
        avaliacao: 0,
        cpf: ''
    });

    useEffect(() => {
        async function carregarDados() {
            try {
                const res = await fetch(`http://localhost:8081/professor/list/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setFormData(data);
                } else {
                    alert("Professor não encontrado!");
                    router.push('/professores');
                }
            } catch (error) {
                console.error("Erro ao carregar:", error);
            } finally {
                setLoading(false);
            }
        }
        if (id) carregarDados();
    }, [id, router]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:8081/professor/update/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                alert("Perfil do professor atualizado!");
                router.push(`/professores`); 
            } else {
                alert("Erro ao salvar alterações.");
            }
        } catch (error) {
            alert("Erro de conexão com o servidor.");
        }
    };

    if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-cyan-500 font-bold uppercase tracking-tighter animate-pulse">Carregando...</div>;

    return (
        <div className="min-h-screen bg-[#09090b] text-white p-4 md:p-8 flex justify-center items-start">
            <div className="w-full max-w-2xl bg-[#121214] border border-zinc-800 rounded-3xl p-6 md:p-10 shadow-2xl mt-4 relative">

                {/* */}
                <button
                    type="button"
                    onClick={() => router.push('/professores')}
                    className="absolute top-8 right-8 md:top-10 md:right-10 text-zinc-500 hover:text-zinc-300 text-xs font-bold transition-all uppercase tracking-wider"
                >
                    Cancelar
                </button>

                <header className="mb-8 border-b border-zinc-800 pb-6">
                    <h1 className="text-3xl font-black text-cyan-500 uppercase tracking-tight">Editar Instrutor</h1>
                    <p className="text-zinc-500 text-xs font-mono">REGISTRO: #{id}</p>
                </header>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="md:col-span-2">
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Nome Completo</label>
                        <input
                            value={formData.nome}
                            onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                            className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-cyan-500 outline-none transition-all placeholder:text-zinc-700"
                            placeholder="Nome do professor"
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-2">CPF (Bloqueado)</label>
                        <input
                            value={formData.cpf}
                            disabled
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-zinc-600 cursor-not-allowed font-mono text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">CREF</label>
                        <input
                            value={formData.cref}
                            onChange={(e) => setFormData({ ...formData, cref: e.target.value })}
                            placeholder="Ex: 000000-G/SP"
                            className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-cyan-500 outline-none transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Especialidade</label>
                        <input
                            value={formData.especialidade}
                            onChange={(e) => setFormData({ ...formData, especialidade: e.target.value })}
                            className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-cyan-500 outline-none transition-all"
                            placeholder="Ex: Musculação"
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Avaliação (0-5)</label>
                        <input
                            type="number"
                            step="0.1"
                            min="0"
                            max="5"
                            value={formData.avaliacao}
                            onChange={(e) => setFormData({ ...formData, avaliacao: parseFloat(e.target.value) || 0 })}
                            className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-cyan-500 outline-none transition-all"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Sobre / Biografia Profissional</label>
                        <textarea
                            rows="4"
                            value={formData.sobre}
                            onChange={(e) => setFormData({ ...formData, sobre: e.target.value })}
                            className="w-full bg-black border border-zinc-800 rounded-xl py-3 px-4 focus:border-cyan-500 outline-none transition-all resize-none"
                            placeholder="Descreva a experiência do professor..."
                        />
                    </div>

                    <div className="md:col-span-2 pt-4">
                        <button
                            type="submit"
                            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black py-4 rounded-2xl transition-all uppercase tracking-widest shadow-lg shadow-cyan-900/20 active:scale-[0.98]"
                        >
                            Confirmar Alterações
                        </button>
                    </div>

                </form>
            </div>
        </div >
    );
}