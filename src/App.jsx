import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, CalendarDays, Instagram, Facebook } from "lucide-react";

// Importando os dados e o componente que separamos
import { agendaProjetos } from "./data/agenda";
import ProjetoCard from "./components/ProjetoCard";

export default function App() {
  const [diaSelecionado, setDiaSelecionado] = useState("Hoje");
  const [dataFormatada, setDataFormatada] = useState("");
  const [diaAtualSemana, setDiaAtualSemana] = useState("");

  useEffect(() => {
    const hoje = new Date();
    const opcoesData = { day: "numeric", month: "long" };
    const dataPtBr = hoje.toLocaleDateString("pt-BR", opcoesData);

    const diasSemana = [
      "Domingo",
      "Segunda-feira",
      "Terça-feira",
      "Quarta-feira",
      "Quinta-feira",
      "Sexta-feira",
      "Sábado",
    ];
    const diaSemanaNome = diasSemana[hoje.getDay()];

    setDataFormatada(dataPtBr);
    setDiaAtualSemana(diaSemanaNome);
  }, []);

  const obterProjetosExibicao = () => {
    if (diaSelecionado === "Hoje") {
      const projetosHoje = agendaProjetos.find((a) => a.dia === diaAtualSemana);
      return projetosHoje ? projetosHoje.projetos : [];
    }
    const projetosDia = agendaProjetos.find((a) => a.dia === diaSelecionado);
    return projetosDia ? projetosDia.projetos : [];
  };

  const projetosExibidos = obterProjetosExibicao();

  return (
    <div className="min-h-screen bg-[#f4f4f9] font-sans pb-0 text-[#333] flex flex-col">
      <div className="flex-grow">
        {/* Header */}
        <header className="bg-gradient-to-b from-[#112d75] to-[#1a4099] pt-14 pb-12 px-6 text-center shadow-2xl rounded-a-[3rem] relative border-b-4 border-[#f5b905]">
          <div className="relative z-10 flex flex-col items-center">
            <h1 className="text-white font-black text-4xl uppercase tracking-tighter mb-1">
              Projetos Esportivos
            </h1>
            <p className="text-[#f5b905] font-bold text-sm uppercase tracking-widest mb-6 opacity-90 pt-3">
              Dias e Horários dos Projetos
            </p>
          </div>
        </header>

        <main className="max-w-md mx-auto px-4 mt-8 mb-12">
          {/* Navegação de Abas */}
          <div className="flex overflow-x-auto gap-3 pb-4 mb-2 scrollbar-hide pt-2 px-1">
            <button
              onClick={() => setDiaSelecionado("Hoje")}
              className={`whitespace-nowrap px-6 py-3 rounded-2xl font-black transition-all flex items-center gap-2 shadow-sm ${
                diaSelecionado === "Hoje"
                  ? "bg-[#f5b905] text-[#112d75] scale-105"
                  : "bg-white text-gray-400 border border-gray-100"
              }`}
            >
              <Trophy size={18} />
              HOJE
            </button>

            {agendaProjetos.map((agenda) => (
              <button
                key={agenda.dia}
                onClick={() => setDiaSelecionado(agenda.dia)}
                className={`whitespace-nowrap px-5 py-3 rounded-2xl font-bold transition-all shadow-sm ${
                  diaSelecionado === agenda.dia
                    ? "bg-[#112d75] text-white scale-105"
                    : "bg-white text-gray-400 border border-gray-100"
                }`}
              >
                {agenda.dia.split("-")[0].toUpperCase()}
              </button>
            ))}
          </div>

          {/* Título Dinâmico */}
          <div className="mt-8 mb-6 px-1">
            <motion.div
              key={diaSelecionado}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-[#112d75] font-black text-2xl border-l-8 border-[#f5b905] pl-4 leading-tight uppercase tracking-tight">
                {diaSelecionado === "Hoje"
                  ? `${dataFormatada} — ${diaAtualSemana}`
                  : diaSelecionado}
              </h2>
            </motion.div>
          </div>

          {/* Lista de Projetos */}
          <div className="mt-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={diaSelecionado}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
              >
                {projetosExibidos.length > 0 ? (
                  projetosExibidos.map((projeto) => (
                    <ProjetoCard
                      key={projeto.id}
                      projeto={projeto}
                      ehHoje={diaSelecionado === "Hoje"}
                    />
                  ))
                ) : (
                  <div className="bg-white rounded-[2rem] p-12 text-center border border-gray-100 shadow-sm mt-4">
                    <CalendarDays
                      className="text-gray-200 mx-auto mb-4"
                      size={50}
                    />
                    <h3 className="text-gray-400 font-bold text-lg">
                      Sem atividades para este dia.
                    </h3>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Footer com Redes Sociais e Assinatura */}
      <footer className="bg-[#112d75] pt-12 pb-8 text-center border-t-4 border-[#f5b905]">
        <div className="max-w-md mx-auto px-4">
          <p className="text-white/80 font-bold mb-6 uppercase tracking-[0.2em] text-xs">
            Acompanhe nosso trabalho
          </p>

          <div className="flex justify-center gap-6 mb-10">
            <a
              href="https://www.instagram.com/pedropericar?igsh=c290aDhocHdnNWdx&utm_source=qr"
              target="_blank"
              rel="noreferrer"
              className="bg-[#f5b905] p-3 rounded-full text-[#112d75] hover:scale-110 transition-transform shadow-lg"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://facebook.com/VereadorPedroPericar"
              target="_blank"
              rel="noreferrer"
              className="bg-[#f5b905] p-3 rounded-full text-[#112d75] hover:scale-110 transition-transform shadow-lg"
            >
              <Facebook size={24} />
            </a>
            <a
              href="https://www.tiktok.com/@pedropericar?lang=en"
              target="_blank"
              rel="noreferrer"
              className="bg-[#f5b905] p-3 rounded-full text-[#112d75] hover:scale-110 transition-transform shadow-lg"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
              </svg>
            </a>
          </div>

          <div className="border-t border-white/10 pt-6">
            <p className="text-white/40 text-[10px] font-medium tracking-widest">
              Desenvolvido por{" "}
              <a
                href="https://wcmf-portifolio.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="text-[#f5b905] font-black hover:underline transition-all"
              >
                wcmF0
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
