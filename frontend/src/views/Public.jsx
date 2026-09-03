import { useState, useEffect, useRef } from "react";
import { useAuth } from "../config/Auth";
import { socket } from "../config/socket";

import PerfilActual from "../components/PerfilActual";
import TemaActual from "../components/TemaActual";
import AhoraHablando from "../components/AhoraHablando";

const cortarTurno = (datos) => {
  socket.emit("cortarTurno", {
    id: datos.id,
    nombre: datos.nombre,
    delegacion: datos.delegacion,
  });
};

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

export default function Public() {
  const { account, setAccount } = useAuth();

  const baseUrl = import.meta.env.DEV
    ? "http://localhost:8080"
    : "https://api.pideturno.ceet.org.es";

  /*   const conectado = useRef(false);
   */
  const [asamblea, setAsamblea] = useState({
    turnos: [],
    historial: [],
    tema: "",
    archivo: "",
    hayArchivo: false,
    turnoAbierto: true,
    minutos: 0,
  });

  const turnosActivos = [];
  let turnosIndex = 1;

  for (let i = 0; i < asamblea.turnos.length; i++) {
    const turnoActual = asamblea.turnos[i];

    if (
      !turnoActual.hablando &&
      !turnoActual.ejecutado &&
      turnoActual.nombre === account.nombre &&
      turnoActual.delegacion === account.delegacion
    ) {
      turnosActivos.push(
        <div
          className="grid grid-cols-7 gap-3 w-full min-h-[40px] justify-between items-stretch"
          key={turnoActual.id}
        >
          <div className="py-2 flex flex-col justify-center items-center font-semibold bg-ceet dark:bg-[#063977] text-white border border-ceet dark:border-[#063977] col-span-1 rounded-sm">
            {turnosIndex}.
          </div>
          <div className="flex flex-col justify-center items-center text-center font-ceet text-ceet dark:text-white font-bold border border-ceet dark:border-[#063977] col-span-2 bg-white dark:bg-[#063977] rounded-sm py-2 px-1 break-words">
            {turnoActual.nombre} - {turnoActual.delegacion}
          </div>
          <div className="py-2 flex items-center justify-center col-span-1 border border-ceet dark:border-white rounded-sm">
            <img
              src={turnoActual.icono}
              alt={turnoActual.intervencion}
              className="w-6 h-6 object-contain"
            />
          </div>
          <div className="py-2 flex flex-col justify-center items-center font-ceet text-ceet dark:text-white border border-ceet dark:border-white col-span-2 rounded-sm">
            {turnoActual.intervencion}
          </div>
          <button
            className="border border-red-800 dark:border-red-400 font-ceet text-red-800 dark:text-red-400 py-2 col-span-1 rounded-sm"
            type="button"
            onClick={() => cortarTurno(turnoActual)}
          >
            Cortar
          </button>
        </div>,
      );
      turnosIndex++;
    } else if (!turnoActual.hablando && !turnoActual.ejecutado) {
      turnosActivos.push(
        <div
          className="grid grid-cols-7 gap-3 w-full min-h-[40px] justify-between items-stretch"
          key={turnoActual.id}
        >
          <div className="py-2 flex flex-col justify-center items-center font-semibold bg-ceet dark:bg-[#063977] text-white border border-ceet dark:border-[#063977] col-span-1 rounded-sm">
            {turnosIndex}.
          </div>
          <div className="py-2 flex flex-col justify-center items-center font-ceet text-ceet dark:text-white font-bold border border-ceet dark:border-[#063977] col-span-2 bg-white dark:bg-[#063977] rounded-sm">
            {turnoActual.nombre} - {turnoActual.delegacion}
          </div>
          <div className="py-2 flex items-center justify-center col-span-1 border border-ceet dark:border-white rounded-sm">
            <img
              src={turnoActual.icono}
              alt={turnoActual.intervencion}
              className="w-6 h-6 object-contain"
            />
          </div>
          <div className="py-2 flex flex-col justify-center items-center font-ceet text-ceet dark:text-white border border-ceet dark:border-white col-span-3 rounded-sm">
            {turnoActual.intervencion}
          </div>{" "}
        </div>,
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
      /*       conectado.current = true;
       */
    });

    socket.on("tiempo", (t) => setTiempo(t));

    socket.emit("pedirUpdate");

    return () => {
      socket.off("estadoActualizado");
      socket.off("tiempo");
    };
  }, []);

  const pedirTurno = (intervencion) => {
    const prioridades = {
      "Punto de orden": { prioridad: 6, icono: "/fr_apunteTecnico.png" },
      "Apunte técnico": { prioridad: 5, icono: "/fr_apunteTecnico.png" },
      "Punto de información": {
        prioridad: 4,
        icono: "/fr_puntoInformacion.png",
      },
      "Respuesta por alusión directa": {
        prioridad: 3,
        icono: "/fr_respuestaDirecta.png",
      },
      "Respuesta normal": { prioridad: 2, icono: "/fr_respuestaDirecta.png" },
      Intervención: { prioridad: 1, icono: "/fr_intervencionSimple.png" },
    };

    socket.emit("pedirTurno", {
      tema: asamblea.tema,
      nombre: account.nombre,
      delegacion: account.delegacion,
      intervencion: intervencion,
      prioridad: prioridades[intervencion].prioridad,
      minutos: asamblea.minutos,
      icono: prioridades[intervencion].icono,
      solicitud: true,
      hablando: false,
      ejecutado: false,
    });
  };

  const cerrarSesion = async (e) => {
    e.preventDefault();

    try {
      const url = `${baseUrl}/api/logout`;
      const response = await fetch(url, {
        method: "POST",
        credentials: "include",
      });
      setAccount(null);
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
    setAccount(null);
  };

  return (
    <div
      id="todaPantalla"
      className="h-screen overflow-hidden flex flex-col justify-top items-center w-full py-4 gap-2 bg-white dark:bg-[#181818]"
    >
      <PerfilActual cerrarSesion={cerrarSesion} />
      <TemaActual asamblea={asamblea} />

      <div className="w-full flex-1 grid grid-cols-3 gap-6 px-4 overflow-hidden pb-4 mt-4">
        <div className="col-span-1 h-full">
          <AhoraHablando
            turnoHablando={turnoHablando}
            tiempo={tiempo}
            formatTime={formatTime}
            minutos={asamblea.minutos}
          />
        </div>

        <div className="col-span-2 h-full flex flex-col gap-4 overflow-hidden">
          <div className="w-full flex justify-center items-center">
            {asamblea.turnoAbierto ? (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 w-full">
                <button
                  type="button"
                  className="bg-ceet dark:bg-[#063977] rounded-md font-ceet text-white py-2"
                  onClick={() => pedirTurno("Punto de orden")}
                >
                  Punto de orden
                </button>
                <button
                  type="button"
                  className="bg-ceet dark:bg-[#063977] rounded-md font-ceet text-white py-2"
                  onClick={() => pedirTurno("Apunte técnico")}
                >
                  Apunte técnico
                </button>
                <button
                  type="button"
                  className="bg-ceet dark:bg-[#063977] rounded-md font-ceet text-white py-2"
                  onClick={() => pedirTurno("Punto de información")}
                >
                  Punto de información
                </button>
                <button
                  type="button"
                  className="bg-ceet dark:bg-[#063977] rounded-md font-ceet text-white py-2"
                  onClick={() => pedirTurno("Respuesta por alusión directa")}
                >
                  Alusión directa
                </button>
                <button
                  type="button"
                  className="bg-ceet dark:bg-[#063977] rounded-md font-ceet text-white py-2"
                  onClick={() => pedirTurno("Respuesta normal")}
                >
                  Respuesta normal
                </button>
                <button
                  type="button"
                  className="bg-ceet dark:bg-[#063977] rounded-md font-ceet text-white py-2"
                  onClick={() => pedirTurno("Intervención")}
                >
                  Intervención
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 w-full">
                <button
                  type="button"
                  className="bg-ceet dark:bg-[#063977] rounded-md font-ceet text-white py-2"
                  onClick={() => pedirTurno("Punto de orden")}
                >
                  Punto de orden
                </button>
                <button
                  type="button"
                  className="bg-ceet dark:bg-[#063977] rounded-md font-ceet text-white py-2"
                  onClick={() => pedirTurno("Apunte técnico")}
                >
                  Apunte técnico
                </button>
                <button
                  type="button"
                  className="bg-ceet dark:bg-[#063977] rounded-md font-ceet text-white py-2"
                  onClick={() => pedirTurno("Punto de información")}
                >
                  Punto de información
                </button>
                <button
                  type="button"
                  className="bg-ceet dark:bg-[#063977] rounded-md font-ceet text-white py-2"
                  onClick={() => pedirTurno("Respuesta por alusión directa")}
                >
                  Alusión directa
                </button>
                <button
                  type="button"
                  className="bg-[#8a8a8a] dark:bg-[#4e5864] rounded-md font-ceet text-[#c5bfbf] py-2"
                  title="Turno cerrado"
                >
                  Respuesta normal
                </button>
                <button
                  type="button"
                  className="bg-[#8a8a8a] dark:bg-[#4e5864] rounded-md font-ceet text-[#c5bfbf] py-2"
                  title="Turno cerrado"
                >
                  Intervención
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 w-full overflow-y-auto pr-2 custom-scrollbar">
            <div className="flex flex-col gap-3">{turnosActivos}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
