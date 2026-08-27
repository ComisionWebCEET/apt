import { useState, useEffect, useRef, useId } from "react";
import { useAuth } from "../config/Auth";
import { socket } from "../config/socket";

import PerfilActual from "../components/PerfilActual";
import PanelAdmin from "../components/PanelAdmin";
import TemaActual from "../components/TemaActual";
import AhoraHablando from "../components/AhoraHablando";

import ModalTema from "../components/ModalTema";
import * as XLSX from "xlsx";

const odd = [
    {
      titulo: "1. Aprobación, si procede, del orden del día.",
    },
    {
      titulo:
        "2. Aprobación, si procede, del acta de la asamblea general anterior.",
    },
    {
      titulo: "3. Lectura y puesta en conocimiento de documentación relevante.",
    },
    {
      titulo:
        "4. Ratificación, si procede, del nuevo modelo de acreditaciones.",
    },
    {
      titulo:
        "5. Punto de información sobre el estado de las cuentas de la asociación.",
    },
    {
      titulo: "6. Informe de la Presidencia",
    },
];

const representantes = [
    { nombre: "Olga", delegacion: "UPV" },
    { nombre: "David", delegacion: "Secretaría" },
    { nombre: "Susi", delegacion: "UC3M" },
    { nombre: "Marcos", delegacion: "UEx" },
    { nombre: "José Antonio", delegacion: "UEx" },
    { nombre: "Julio", delegacion: "UC" },
    { nombre: "Vera", delegacion: "UPV" },
    { nombre: "Raúl", delegacion: "UPM" },
];

const formatTime = (secs) => {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
};

const terminarTurno = () => {
  socket.emit("terminarTurno");
};

const exportarHistorial = () => {
  socket.emit("exportarHistorial");
};

export default function Admin() {
  const { account, setAccount } = useAuth();

  const [tema, setTema] = useState("");
  const nombre = useRef("");
  const delegacion = useRef("");
  const [minutos, setMinutos] = useState(3);
  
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

    if (!turnoActual.hablando && !turnoActual.ejecutado) {
      turnosActivos.push(
        <div className="flex flex-row w-full gap-1" key={turnoActual.id}>
              <div className="grid grid-cols-8 gap-3 w-full h-10 justify-between items-center">
                <div className="h-full flex flex-col justify-center items-center font-semibold bg-ceet text-white border border-ceet col-span-1 rounded-sm">
                  {turnosIndex}.
                </div>
                <div className="h-full flex flex-col justify-center items-center font-ceet text-ceet font-bold border border-ceet col-span-2 rounded-sm">
                  {turnoActual.nombre} - {turnoActual.delegacion}
                </div>
                <div className="h-full flex flex-col justify-center items-center font-ceet text-ceet border border-ceet col-span-3 rounded-sm">
                  {turnoActual.intervencion}
                </div>
                <button
                  className="border border-ceet font-ceet text-black h-full col-span-1 rounded-sm"
                  type="button"
                  onClick={() => socket.emit("darPalabra", turnoActual.id)}
                >
                  Dar la palabra
                </button>
                <button
                  className="border border-red-800 font-ceet text-red-800 h-full col-span-1 rounded-sm"
                  type="button"
                  onClick={() => socket.emit("eliminarTurno", turnoActual.id)}
                >
                  Eliminar
                </button>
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
/*       conectado.current = true;
 */    });

    socket.on("tiempo", (t) => setTiempo(t));

    socket.on("recibirExportacion", (data) => {
      if (!data || data.length === 0) {
        alert("No hay turnos ejecutados para exportar.");
        return;
      }

      const datosExcel = data.map((item) => ({
        Nombre: item.nombre || "",
        Delegación: item.delegacion || "",
        Tema: item.tema || "",
        Intervención: item.intervencion || "",
        Minutos: item.minutos || 0,
        "Fecha/Hora de Petición": item.tiempo_peticion || "",
      }));

      const worksheet = XLSX.utils.json_to_sheet(datosExcel);

      worksheet["!cols"] = [
        { wch: 20 }, // Ancho para Nombre
        { wch: 15 }, // Ancho para Delegación
        { wch: 50 }, // para Tema
        { wch: 35 }, // para Intervención
        { wch: 10 }, // Minutos
        { wch: 25 }, // Fecha/Hora
      ];

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Historial");

      const fecha = new Date().toISOString().slice(0, 10);
      XLSX.writeFile(workbook, `HistorialAsamblea_${fecha}.xlsx`);
    });

    socket.emit("pedirUpdate");

    return () => {
      socket.off("estadoActualizado");
      socket.off("tiempo");
      socket.off("recibirExportacion");
    };
  }, []);

  const cambiarTema = (e) => {
    e.preventDefault();
    if (!tema.trim()) return;

    socket.emit("actualizarTema", {
      tema: tema,
      archivo: null,
    });

    setTema("");
    toggleOpen("tema");
  };

  const cambiarTiempo = (e) => {
    e.preventDefault();

    socket.emit("cambiarTiempo", {
      minutos: minutos === "null" ? null : Number(minutos),
    });

    setMinutos(0);
    toggleOpen("tiempo");
  };

  const filtroRepresentante = (e) => {
    let representante = e.split(" - ");
    nombre.current = representante[0];
    delegacion.current = representante[1];
  };

  const agregarTurno = (intervencion) => {
    if (!nombre.current || !delegacion.current || !nombre.current.trim() || !delegacion.current.trim()) {
      return alert("Falta nombre o delegación");
    }

    const prioridades = {
      "Punto de orden": 6,
      "Apunte técnico": 5,
      "Punto de información": 4,
      "Respuesta por alusión directa": 3,
      "Respuesta normal": 2,
      "Intervención": 1,
    };

    socket.emit("agregarTurno", {
      tema: tema,
      nombre: nombre.current,
      delegacion: delegacion.current,
      intervencion: intervencion,
      prioridad: prioridades[intervencion],
      minutos: minutos === "null" ? null : Number(minutos),
      solicitud: false,
      hablando: false,
      ejecutado: false,
      // que hay de los demás atributos???
    });
    
    nombre.current = "";
    delegacion.current = "";

    toggleOpen("turnoManual");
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

  const [isOpen, setIsOpen] = useState({
    tema: false,
    tiempo: false,
    turnoManual: false,
  });

  const MinutosSelectId = useId();

  const toggleOpen = (id) => {
    setIsOpen((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="min-h-screen flex flex-col justify-top items-center w-fulls py-4 gap-2 bg-white">

      <PerfilActual
        cerrarSesion={cerrarSesion}
      />

      <PanelAdmin
        toggleOpen={toggleOpen}
        asamblea={asamblea}
        exportarHistorial={exportarHistorial}
      />

      {/* <Transition show={isOpen} enter="transition duration-100 ease-out" enterFrom="transform scale-95 opacity-0" enterTo="transform scale-100 opacity-100" leave="transition duration-75 ease-out" leaveFrom="transform scale-100 opacity-100" leaveTo="transform scale-95 opacity-0" as={Fragment}> */}

      <ModalTema
        tema={tema}
        isOpen={isOpen}
        toggleOpen={toggleOpen}
        asamblea={asamblea}
        representantes={representantes}
        odd={odd}
        setTema={setTema} 
        setMinutos={setMinutos} 
        agregarTurno={agregarTurno}
        cambiarTema={cambiarTema}
        cambiarTiempo={cambiarTiempo}
        minutos={minutos}
        filtroRepresentante={filtroRepresentante}
      />
      
      {/* </Transition> */}

      <TemaActual
        asamblea={asamblea}
      />

      <AhoraHablando
        turnoHablando={turnoHablando}
        tiempo={tiempo}
        terminarTurno={terminarTurno} 
        formatTime={formatTime}
      />

      <div className=" flex flex-col gap-3 w-full h-10 justify-between items-center px-4">
        {asamblea.turnoAbierto ? (
          <h2 className="font-ceet text-ceet flex flex-col justify-center items-center">
            Turnos (ABIERTO)
          </h2>
        ) : (
          <h2 className="font-ceet text-ceet flex flex-col justify-center items-center">
            Turnos (CERRADO)
          </h2>
        )}
      </div>

      <div className="flex flex-col gap-5 p-4 w-full">{turnosActivos}</div>
    </div>
  );
}
