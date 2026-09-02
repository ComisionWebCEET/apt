import { useState, useEffect, useRef, useId } from "react";
import { useAuth } from "../config/Auth";
import { socket } from "../config/socket";

import { useTutorial } from "../components/Tutorial";
import "driver.js/dist/driver.css";
import "../driver.css";

import PerfilActual from "../components/PerfilActual";
import PanelAdmin from "../components/PanelAdmin";
import TemaActual from "../components/TemaActual";
import AhoraHablando from "../components/AhoraHablando";
import ModalTema from "../components/ModalTema";
import * as XLSX from "xlsx";

{
  /* DONE : Preguntar a David si cuando se cierran turnos, debemos permitir los puntos de orden (solo junta), los apuntes técnicos (este si) y los puntos de información (este tmb) (y, opcionalmente, los chistes)*/
}

{
  /* DONE : COMPLETAR LA ODD ACTUALIZADA A LA CEET 2026*/
}

const odd = [
  "1. Aprobación, si procede, del orden del día",
  "2. Aprobación, si procede, del acta de la Asamblea General anterior",
  "3. Ratificación, si procede, de los nuevos socios de la Asociación",
  "4. Aprobación, si procede, de las enmiendas a los posicionamientos",
  "5. Puesta en conocimiento, si procede, de documentación relevante",
  "6. Informes de la Junta Directiva",
  "7. Informes de las Comisiones de la Organización",
  "8. Ratificación, si procede, de los nuevos convenios",
  "9. Aprobación, si procede, de las modificaciones de los Reglamentos de la Asociación",
  "10. Punto de información sobre el cambio de Banco",
  "11. Aprobación, si procede, de Mociones Internas",
  "12. Elección, si procede, de la sede del próximo XXXVIII C.EE.T.",
  "13. Aprobación, si procede, de las propuestas de Socios de Honor de la Asociación",
  "14. Elecciones, si procede, a Junta Directiva",
  "15. Aprobación, si procede, de los nuevos apoderados de la cuenta de la Asociación",
  "16. Elección, si procede, a las comisiones de la Asociación",
  "17. Aprobación, si procede, de Resoluciones",
  "18. Ruegos y preguntas",
  "19. Turno de Intervenciones",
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

  const driverObj = useTutorial();

  const [tema, setTema] = useState("");
  const nombre = useRef("");
  const delegacion = useRef("");
  const [minutos, setMinutos] = useState(3);

  const [isRunning, setIsRunning] = useState(false);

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

  const socios = [
    "CE-CUMe-UEx",
    "CE-EINA-UniZar",
    "CE-EI-UPF",
    "CE-EPCC-UEx",
    "CE-EPS-UAM",
    "DA-ETSIIT-UC",
    "DA-ETSIT-UVA",
    "DAT-ETSETB-UPC",
    "DAT-ETSIT-UPM",
    "DE-CG-UPV",
    "DE-EIF-URJC",
    "DE-EPC-UCLM",
    "DE-EPSE-UMH",
    "DE-EPS-UAH",
    "DE-EPS-UC3M",
    "DE-EPS-UPSCEU",
    "DE-ETSIT-UPCT",
    "DE-ETSIT-UPV",
    "DE-ETSI-US",
    "DEIIT-ETSIIT-UGR",
    "DEIT-EET-UVigo",
    "DET-EITE-ULPGC",
    "DET-ETSIT-UMA",
    "JE-EPSL-UJA",
    "Presidencia",
    "Vicepresidencia",
    "Secretaría",
    "Vocalía",
    "Tesorería",
    "Socio de honor",
  ];

  const turnosActivos = [];
  let turnosIndex = 1;

  for (let i = 0; i < asamblea.turnos.length; i++) {
    const turnoActual = asamblea.turnos[i];

    if (!turnoActual.hablando && !turnoActual.ejecutado) {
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
          <div className="py-2 flex flex-col justify-center items-center font-ceet text-ceet dark:text-white border border-ceet dark:border-white col-span-2 rounded-sm">
            {turnoActual.intervencion}
          </div>
          <button
            id="botonDarPalabra"
            className="border border-ceet font-ceet text-black py-2 col-span-1 rounded-sm dark:border-white dark:text-white"
            type="button"
            onClick={() => {
              socket.emit("darPalabra", turnoActual.id);
              setIsRunning(!isRunning);
            }}
          >
            Dar la palabra
          </button>
          <button
            id="botonEliminarTurno"
            className="border border-red-800 dark:border-red-400 font-ceet text-red-800 dark:text-red-400 py-2 col-span-1 rounded-sm"
            type="button"
            onClick={() => {
              socket.emit("eliminarTurno", turnoActual.id);
              setTimeout(() => {
                driverObj.moveNext();
              }, 100);
            }}
          >
            Eliminar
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
       */
    });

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
        "Fecha/Hora de Petición": item.tiempo_peticion
          ? new Date(item.tiempo_peticion).toLocaleString("es-ES")
          : "",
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
      XLSX.writeFile(workbook, `HistorialAsamblea_XXXVII_CEET_${fecha}.xlsx`);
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

    setMinutos(3);
    toggleOpen("tiempo");
  };

  const setNombreRef = (valor) => {
    nombre.current = valor;
  };

  const setDelegacionRef = (valor) => {
    delegacion.current = valor;
  };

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

  const agregarTurno = (intervencion) => {
    if (
      !nombre.current ||
      !delegacion.current ||
      !nombre.current.trim() ||
      !delegacion.current.trim()
    ) {
      return alert("Falta nombre o delegación");
    }

    const prioridades = {
      "Punto de orden": 6,
      "Apunte técnico": 5,
      "Punto de información": 4,
      "Respuesta por alusión directa": 3,
      "Respuesta normal": 2,
      Intervención: 1,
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
        credentials: "include",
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
    <div
      id="todaPantalla"
      className="h-screen overflow-hidden flex flex-col justify-top items-center w-full py-4 gap-2 bg-white dark:bg-[#181818]"
    >
      <PerfilActual cerrarSesion={cerrarSesion} />

      <PanelAdmin
        toggleOpen={toggleOpen}
        asamblea={asamblea}
        exportarHistorial={exportarHistorial}
        driverObj={driverObj}
      />

      <ModalTema
        tema={tema}
        isOpen={isOpen}
        toggleOpen={toggleOpen}
        nombre={nombre}
        delegacion={delegacion}
        asamblea={asamblea}
        representantes={representantes}
        odd={odd}
        setTema={setTema}
        setMinutos={setMinutos}
        agregarTurno={agregarTurno}
        cambiarTema={cambiarTema}
        cambiarTiempo={cambiarTiempo}
        minutos={minutos}
        setNombreRef={setNombreRef}
        setDelegacionRef={setDelegacionRef}
        socios={socios}
        driverObj={driverObj}
      />

      <TemaActual asamblea={asamblea} />

      <div className="w-full flex-1 grid grid-cols-3 gap-6 px-4 overflow-hidden pb-4 mt-4">
        <div className="col-span-1 h-full">
          <AhoraHablando
            minutos={turnoHablando?.minutos ?? null}
            turnoHablando={turnoHablando}
            tiempo={tiempo}
            terminarTurno={terminarTurno}
            formatTime={formatTime}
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
                  className="bg-[#8a8a8a] dark:bg-[#4e5864] rounded-md font-ceet text-[#c5bfbf] py-2"
                  title="Turno cerrado"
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

          <div
            id="elemTurnosActivos"
            className="flex-1 w-full overflow-y-auto pr-2 custom-scrollbar"
          >
            <div className="flex flex-col gap-3">{turnosActivos}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
