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

  const baseUrl = import.meta.env.DEV ? "http://localhost:8080" : "https://api.pideturno.ceet.org.es";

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
          className="grid grid-cols-4 gap-3 w-full h-10 justify-between items-center"
          key={turnoActual.id}
        >
          <div className="h-full flex flex-col justify-center items-center font-semibold bg-ceet text-white border border-ceet col-span-1 rounded-sm">
            {turnosIndex}.
          </div>
          <div className="h-full flex flex-col justify-center items-center font-ceet text-ceet font-bold border border-ceet col-span-2 bg-white rounded-sm">
            {turnoActual.nombre} - {turnoActual.delegacion}
          </div>
          <div className="h-full flex items-center justify-center col-span-1">
            <img
              src={turnoActual.icono}
              alt={turnoActual.intervencion}
              className="w-6 h-6 object-contain"
            />
          </div>
          <div className="h-full flex flex-col justify-center items-center font-ceet text-ceet border border-ceet col-span-2">
            {turnoActual.intervencion}
          </div>
          <button
            className="border border-red-800 font-ceet text-red-800 h-full col-span-1"
            type="button"
            onClick={() => cortarTurno(turnoActual)}
          >
            Cortar turno
          </button>
        </div>,
      );
      turnosIndex++;
    } else if (!turnoActual.hablando && !turnoActual.ejecutado) {
      turnosActivos.push(
        <div
          className="grid grid-cols-4 gap-3 w-full h-10 justify-between items-center"
          key={turnoActual.id}
        >
          <div className="h-full flex flex-col justify-center items-center font-semibold bg-ceet text-white border border-ceet col-span-1 rounded-sm">
            {turnosIndex}.
          </div>
          <div className="h-full flex flex-col justify-center items-center font-ceet text-ceet font-bold border border-ceet col-span-2 bg-white rounded-sm">
            {turnoActual.nombre} - {turnoActual.delegacion}
          </div>
          <div className="h-full flex items-center justify-center col-span-1">
            <img
              src={turnoActual.icono}
              alt={turnoActual.intervencion}
              className="w-6 h-6 object-contain"
            />
          </div>
          <div className="h-full flex flex-col justify-center items-center font-ceet text-ceet border border-ceet col-span-3">
            {turnoActual.intervencion}
          </div>{" "}
          <button
            className="border border-red-800 font-ceet text-red-800 h-full col-span-1"
            type="button"
            onClick={() => cortarTurno(turnoActual)}
          >
            Cortar turno
          </button>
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
 */    });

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
        credentials: "include"
      });
      setAccount(null);
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
    setAccount(null);
  };

  return (
    <div className="min-h-screen flex flex-col justify-top items-center w-fulls py-4 gap-2 bg-white">
      
      <PerfilActual
        cerrarSesion={cerrarSesion}
      />

      <TemaActual
        asamblea={asamblea}
      />

      <br />

      <AhoraHablando
        turnoHablando={turnoHablando}
        tiempo={tiempo}
        formatTime={formatTime}
      />

      <br />

      <div className="w-screen">
        <div className="flex flex-row justify-center items-center w-full gap-1">
          {asamblea.turnoAbierto ? (
            <>
              <div className="grid grid-cols-6 gap-3 w-full h-10 justify-between items-center px-4">
                <button
                  type="button"
                  className="bg-ceet rounded-md font-ceet text-white h-full col-span-1"
                  onClick={() => pedirTurno("Punto de orden")}
                >
                  Punto de orden
                </button>
                <button
                  type="button"
                  className="bg-ceet rounded-md font-ceet text-white h-full col-span-1"
                  onClick={() => pedirTurno("Apunte técnico")}
                >
                  Apunte técnico
                </button>
                <button
                  type="button"
                  className="bg-ceet rounded-md font-ceet text-white h-full col-span-1"
                  onClick={() => pedirTurno("Punto de información")}
                >
                  Punto de información
                </button>
                <button
                  type="button"
                  className="bg-ceet rounded-md font-ceet text-white h-full col-span-1"
                  onClick={() => pedirTurno("Respuesta por alusión directa")}
                >
                  Respuesta por alusión directa
                </button>
                <button
                  type="button"
                  className="bg-ceet rounded-md font-ceet text-white h-full col-span-1"
                  onClick={() => pedirTurno("Respuesta normal")}
                >
                  Respuesta normal
                </button>
                <button
                  type="button"
                  className="bg-ceet rounded-md font-ceet text-white h-full col-span-1"
                  onClick={() => pedirTurno("Intervención")}
                >
                  Intervención
                </button>
              </div>
            </>
          ) : (
            <span className="font-ceet text-ceet">
              Turno cerrado (womp womp)
            </span>
          )}
        </div>

        <br />

        <div className="flex flex-col gap-5 p-4">{turnosActivos}</div>
      </div>
    </div>
  );
}
