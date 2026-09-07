import { useState, useEffect } from "react";
import { useAuth } from "../config/Auth";
import { socket } from "../config/socket";
import { useNavigate } from "react-router-dom";

import TemaActual from "../components/TemaActual";
import AhoraHablando from "../components/AhoraHablando";

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

export default function Estrado() {
  const { account } = useAuth();
  
  const [asamblea, setAsamblea] = useState({
    turnos: [],
    historial: [],
    tema: "",
    archivo: "",
    hayArchivo: false,
    turnoAbierto: true,
    minutos: 0,
  });

  const navigate = useNavigate();

  const handleGoToPage = () => {
    navigate("/");
  };

  const turnosActivos = [];
  let turnosIndex = 1;

  for (let i = 0; i < asamblea.turnos.length; i++) {
    const turnoActual = asamblea.turnos[i];

    if (!turnoActual.hablando && !turnoActual.ejecutado) {
      turnosActivos.push(
        <div
          className="grid grid-cols-6 gap-3 w-full min-h-[40px] justify-between items-stretch"
          key={turnoActual.id}
        >
          <div className="py-2 flex flex-col justify-center items-center font-semibold bg-ceet dark:bg-[#063977] text-white border border-ceet dark:border-[#063977] col-span-1 rounded-sm">
            {turnosIndex}.
          </div>
          <div className="py-2 px-1 text-sm break-words flex flex-col justify-center items-center text-center font-ceet text-ceet dark:text-white font-bold border border-ceet dark:border-[#063977] col-span-2 bg-white dark:bg-[#063977] rounded-sm">
            {turnoActual.nombre} - {turnoActual.delegacion}
          </div>
          <div className="py-2 flex items-center justify-center col-span-1 border border-ceet dark:border-white rounded-sm">
            <img
              src={turnoActual.icono}
              alt={turnoActual.intervencion}
              className="w-6 h-6 object-contain"
            />
          </div>
          <div className="py-2 px-1 text-sm break-words flex flex-col justify-center items-center text-center font-ceet text-ceet dark:text-white border border-ceet dark:border-white col-span-2 rounded-sm">
            {turnoActual.intervencion}
          </div>
        </div>
      );
      turnosIndex++;
    }
  }

  const [tiempo, setTiempo] = useState(0);

  const turnoHablando = asamblea.turnos.find(
    (turno) => turno.hablando == 1 || turno.hablando === true,
  );

  useEffect(() => {
    socket.on("estadoActualizado", (estado) => {
      setAsamblea(estado);
    });

    socket.on("tiempo", (t) => setTiempo(t));

    socket.emit("pedirUpdate");

    return () => {
      socket.off("estadoActualizado");
      socket.off("tiempo");
    };
  }, []);

  return (
    <div className="h-screen overflow-hidden flex flex-col justify-top items-center w-full py-4 gap-2 bg-white dark:bg-[#181818]">
      
      <TemaActual asamblea={asamblea} />

      <div className="w-full flex-1 grid grid-cols-3 gap-6 px-4 overflow-hidden pb-4 mt-4">
        
        <div className="col-span-1 h-full">
          <AhoraHablando
            minutos={asamblea.minutos}
            turnoHablando={turnoHablando}
            tiempo={tiempo}
            formatTime={formatTime}
          />
        </div>

        <div className="col-span-2 h-full flex flex-col gap-4 overflow-hidden">
          <div className="flex-1 w-full overflow-y-auto pr-2 custom-scrollbar">
            <div className="flex flex-col gap-3">
              {turnosActivos}
            </div>
          </div>
        </div>

      </div>

      <button
        className="h-9 w-full bg-white text-ceet font-ceet text-center gap-5 rounded-md transform active:scale-95 transition-transform"
        type="button"
        onClick={handleGoToPage}
      >
        Volver al inicio
      </button>

    </div>
  );
}