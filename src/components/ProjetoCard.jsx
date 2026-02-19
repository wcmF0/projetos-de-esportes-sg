import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  User,
  ChevronDown,
  ChevronUp,
  Camera,
} from "lucide-react";

export default function ProjetoCard({ projeto, ehHoje }) {
  const [mapaAberto, setMapaAberto] = useState(false);
  const IconeEsporte = projeto.icone;

  const verificarSeJaAconteceu = () => {
    if (!ehHoje) return false;
    const agora = new Date();
    const [horasProjeto, minutosProjeto] = projeto.horario
      .split(":")
      .map(Number);
    const horarioProjetoDate = new Date();
    horarioProjetoDate.setHours(horasProjeto, minutosProjeto, 0);
    return agora > horarioProjetoDate;
  };

  const jaAconteceu = verificarSeJaAconteceu();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl shadow-lg mb-5 overflow-hidden border border-gray-100"
    >
      {/* Container Visual (Aplica opacidade/grayscale apenas aqui) */}
      <div className={jaAconteceu ? "grayscale-[0.8] opacity-60" : ""}>
        {/* Header do Card */}
        <div
          className={`p-5 flex justify-between items-center relative overflow-hidden ${
            jaAconteceu
              ? "bg-gray-400"
              : "bg-gradient-to-r from-[#112d75] to-[#1a4099]"
          }`}
        >
          <div className="absolute -right-4 -top-4 opacity-10">
            <IconeEsporte size={100} />
          </div>

          <div className="flex items-center gap-3 relative z-10">
            <div
              className={`${jaAconteceu ? "bg-gray-300" : "bg-[#f5b905]"} p-2 rounded-lg`}
            >
              <IconeEsporte
                className={jaAconteceu ? "text-gray-500" : "text-[#112d75]"}
                size={24}
              />
            </div>
            <h3 className="text-white font-black uppercase text-xl tracking-wide">
              {projeto.esporte}
            </h3>
          </div>

          {ehHoje && (
            <span
              className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full relative z-10 ${
                jaAconteceu
                  ? "bg-gray-200 text-gray-500"
                  : "bg-[#f5b905] text-[#112d75] animate-pulse"
              }`}
            >
              {jaAconteceu ? "Já aconteceu" : "Acontece Hoje!"}
            </span>
          )}
        </div>

        {/* Informações do Projeto */}
        <div className="p-5 space-y-4">
          <div
            className={`flex items-center p-3 rounded-lg ${jaAconteceu ? "bg-gray-50 text-gray-400" : "bg-gray-50 text-gray-700"}`}
          >
            <Clock
              className={
                jaAconteceu ? "text-gray-300 mr-3" : "text-[#f5b905] mr-3"
              }
              size={22}
            />
            <span className="font-bold text-lg">{projeto.horario}</span>
          </div>

          <div className="flex items-center text-gray-700 px-3">
            <User
              className={
                jaAconteceu ? "text-gray-300 mr-3" : "text-[#112d75] mr-3"
              }
              size={20}
            />
            <span className="font-medium">
              Prof.{" "}
              <strong
                className={jaAconteceu ? "text-gray-400" : "text-[#112d75]"}
              >
                {projeto.professor}
              </strong>
            </span>
          </div>

          <div className="flex items-center text-gray-700 px-3">
            <MapPin
              className={
                jaAconteceu ? "text-gray-300 mr-3" : "text-[#112d75] mr-3"
              }
              size={20}
            />
            <span className="font-medium">{projeto.local}</span>
          </div>

          <button
            onClick={() => setMapaAberto(!mapaAberto)}
            className="mt-2 w-full flex items-center justify-center gap-2 bg-gray-100 text-[#112d75] py-3.5 rounded-xl font-bold hover:bg-gray-200 transition-colors border border-gray-200"
          >
            <Camera size={20} />
            {mapaAberto ? "Fechar Street View" : "Ver Fachada do Local"}
            {mapaAberto ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </div>

      {/* Street View (Sempre Colorido - Fora do filtro grayscale) */}
      <AnimatePresence>
        {mapaAberto && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-gray-900 border-t-2 border-[#f5b905]"
          >
            {projeto.linkStreetView ? (
              <iframe
                src={projeto.linkStreetView}
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            ) : (
              <div className="h-[200px] flex flex-col items-center justify-center text-gray-400 p-6 text-center">
                <p>Fachada do local disponível em breve.</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
