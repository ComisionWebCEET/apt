import { useState, useEffect, useRef, useId } from "react";
import { useAuth } from "../config/Auth";
import { socket } from "../config/socket";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import "../driver.css"

import PerfilActual from "../components/PerfilActual";
import PanelAdmin from "../components/PanelAdmin";
import TemaActual from "../components/TemaActual";
import AhoraHablando from "../components/AhoraHablando";

import ModalTema from "../components/ModalTema";
import * as XLSX from "xlsx";

const driverObj = driver({
  showProgress: true,
  popoverClass: 'driverjs-theme',
  showButtons: ['next', 'previous', 'close'],
  nextBtnText: 'Siguiente',
  prevBtnText: 'Anterior',
  doneBtnText: 'Terminar tutorial',
  steps: [
    { popover: { title: '¡Bienvenido/a!', description: 'Este es el panel del admin! Tu función será orquestrar las asambleas y asegurarse de que todo funciona correctamente. Enseguida veremos las funcionalidades, pero primero te enseñaré la estructura de la página!', side: "left", align: 'start' }},
    { element: '#elemTemaActual', popover: { title: 'Tema Actual', description: 'Los asamblearios podrán ver cuál es el tema actual que se está tratando, así como descargar la documentación asociada en caso de que esté disponible.', side: "bottom", align: 'start'}},
    { element: '#elemAhoraHablando', popover: { title: 'Ahora Hablando', description: 'Esto es como un "estrado", podrán ver quién tiene el turno de palabra y cuánto tiempo le queda.', side: "bottom", align: 'start'}},
    { element: '#botonTerminarTurno', popover: { title: 'Terminar Turno', description: 'Si un representante ha finalizado su intervención, puedes terminar su turno para darle la palabra a la siguiente persona, haya o no haya acabado su tiempo; es decir, no se dará la palabra al o a la siguiente cuando acabe el tiempo.', side: "bottom", align: 'start', onNextClick: () => {
      socket.emit("agregarTurno", {
        tema: "1. Aprobación, si procede, del orden del día",
        nombre: "Pepito",
        delegacion: "DAT-ETSIT-UPM",
        intervencion: "Intervención",
        prioridad: 1,
        minutos: 3,
        solicitud: false,
        hablando: false,
        ejecutado: false,
      });
      driverObj.moveNext();
    }}},
    { element: '#elemTurnosActivos', popover: { title: 'Cola', description: 'Aquí están los representantes esperando su turno para poder intervenir, responder o hacer un apunte técnico.', side: "bottom", align: 'start', waitForElement: 5000}},
    { element: '#botonDarPalabra', popover: { title: 'Dar la Palabra', description: 'Al darle a este botón, finalizará el turno de la persona que estaba hablando y pondrá la siguiente en el "estrado". ¡Esta acción comenzará el tiempo automáticamente!', side: "bottom", align: 'start'}},
    { element: '#botonEliminarTurno', popover: { title: 'Cortar Turno', description: 'Lxs asamblearixs podrán cortar su propia intervención desde sus pantallas, pero en caso de que tengan algún problema, siempre podrás eliminar manualmente su turno si así lo solicitan (o por decisión de Vocalía o Equipo Directivo, las razones no son relevantes para el público general). Para este tutorial, por favor, elimina este turno.', side: "bottom", align: 'start', disableButtons: ['next', 'previous', 'close']}},
    { element: '#panelAdmin', popover: { title: 'Herramientas', description: 'Estas son las herramientas para controlar el ritmo de la asamblea, veamos cada una de ellas!', side: "bottom", align: 'start'}},
    { element: '#botonCambiarTema', popover: { title: 'Cambiar Tema', description: 'El título habla por si sólo: utiliza este botón para cambiar el tema del orden del día actual. Dale click para conocer más', side: "bottom", align: 'start', disableButtons: ['next', 'previous', 'close']}},
    { element: '#panelCambiarTema', popover: { title: 'Ajustes del Tema', description: 'Aquí podrás ver cuál es el tema actual y cambiar al nuevo tema: puedes elegir uno de los predeterminados o escribir el tuyo propio! Dale a "Cancelar" para seguir con el tour.', side: "bottom", align: 'start', disableButtons: ['next', 'previous', 'close']}},
    { element: '#botonCambiarTiempo', popover: { title: 'Cambiar el tiempo', description: '¿Consideras que el tema a debatir se está alargando demasiado (o necesita más tiempo)? Dale click para cambiar los minutos permitidos!', side: "bottom", align: 'start', disableButtons: ['next', 'previous', 'close']}},
    { element: '#panelCambiarTiempo', popover: { title: 'Ajustes del Tiempo', description: 'Aquí puedes ver los minutos permitidos actualmente y cambiar los minutos a: <br><br> 1. los que estén esperando su turno + los siguientes que quieran intervenir, o; <br> 2. solamente a los siguientes. Dale a "Cancelar" para seguir con el tour.', side: "bottom", align: 'start', disableButtons: ['next', 'previous', 'close']}},
    { element: '#botonAnadirTurno', popover: { title: 'Añadir un turno manualmente', description: 'A veces un representante, por causas varias, no puede acceder a la App Pide Turno. De esta forma, si desea intervenir, se puede añadir el turno manualmente y asegurar que siga formando parte de la conversación.', side: "bottom", align: 'start', disableButtons: ['next', 'previous', 'close']}},
    { element: '#panelAnadirTurno', popover: { title: 'Añadir un turno manualmente', description: 'Aquí podrás especificar el nombre del representante, su socio, la duración de su turno (o dejarlo por defecto) y el tipo de intervención. Cabe mencionar que dar click a uno de los 6 botones de abajo manda la solicitud, por lo que evita hacerlo sin introducir los datos primero!', side: "right", align: 'start', disableButtons: ['next', 'previous', 'close']}},
    { element: '#botonCerralAbrilTurno', popover: { title: 'Abril o Cerral', description: 'Con este botón puedes cerrar turnos para evitar que los representantes puedan solicitar intervención; o, al contrario, abrirlos para empezar la conversación.', side: "bottom", align: 'start'}},
    { element: '#turnoAbiertoCerrado', popover: { title: 'Estado del turno', description: 'Aquí podrás ver si el turno actual está abierto o cerrado', side: "bottom", align: 'start'}},
    { element: '#botonExportarHistorial', popover: { title: 'El punto final a la Asamblea', description: 'Cuando ya se hayan tratado todos los puntos del ODD, podrás exportar el historial para descargar un Excel con la intervención de todos los representantes, el tema que se trató, el tipo de intervención, su duración y la hora. ¡Adelante, puedes descargarlo una copia para ver su formato!', side: "bottom", align: 'start'}},
    { element: '#botonTutorial', popover: { title: 'Fin', description: 'Esto es todo! Si quieres volver a ver el "tour" de APT, dale a este botón. ¡Mucha suerte y espero que la aplicación te sea de mucha ayuda! :D', side: "bottom", align: 'start', showButtons: ['previous', 'close'],}},
  ]
}
);

{/* TODO : Preguntar a David si cuando se cierran turnos, debemos permitir los puntos de orden, los apuntes técnicos y los puntos de información (y, opcionalmente, los chistes)*/}

{/* DONE : COMPLETAR LA ODD ACTUALIZADA A LA CEET 2026*/}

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

  const [tema, setTema] = useState("");
  const nombre = useRef("");
  const delegacion = useRef("");
  const [minutos, setMinutos] = useState(3);

  const [isRunning, setIsRunning] = useState(false);
  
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

  const socios = ["CE-CUMe-UEx", "CE-EINA-UniZar", "CE-EI-UPF", "CE-EPCC-UEx", "CE-EPS-UAM", "DA-ETSIIT-UC", "DA-ETSIT-UVA", "DAT-ETSETB-UPC", "DAT-ETSIT-UPM", "DE-CG-UPV", "DE-EIF-URJC", "DE-EPC-UCLM", "DE-EPSE-UMH", "DE-EPS-UAH", "DE-EPS-UC3M", "DE-EPS-UPSCEU", "DE-ETSIT-UPCT", "DE-ETSIT-UPV", "DE-ETSI-US", "DEIIT-ETSIIT-UGR", "DEIT-EET-UVigo", "DET-EITE-ULPGC", "DET-ETSIT-UMA", "JE-EPSL-UJA"];

  const turnosActivos = [];
  let turnosIndex = 1;

  for (let i = 0; i < asamblea.turnos.length; i++) {
    const turnoActual = asamblea.turnos[i];

    {/* TODO : AÑADIR OPCIÓN DE CAMBIAR TIEMPO DE UNA PERSONA UNICAMENTE, Y DESPUES QUE APAREZCA EN LA MISMA COLA SU TIEMPO*/}

    if (!turnoActual.hablando && !turnoActual.ejecutado) {
      turnosActivos.push(
        <div className="flex flex-row w-full gap-1" key={turnoActual.id}>
              <div className="grid grid-cols-9 gap-3 w-full h-10 justify-between items-center">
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
                  Cambiar tiempo
                </button>
                <button
                  id="botonDarPalabra"
                  className="border border-ceet font-ceet text-black h-full col-span-1 rounded-sm"
                  type="button"
                  onClick={() => {
                      socket.emit("darPalabra", turnoActual.id)
                      setIsRunning(!isRunning);
                    }
                  }
                >
                  Dar la palabra
                </button>
                <button
                  id="botonEliminarTurno"
                  className="border border-red-800 font-ceet text-red-800 h-full col-span-1 rounded-sm"
                  type="button"
                  onClick={() => {
                    socket.emit("eliminarTurno", turnoActual.id)
                    setTimeout(() => {
                      driverObj.moveNext();
                    }, 100);
                  }}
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
        "Fecha/Hora de Petición": item.tiempo_peticion ? new Date(item.tiempo_peticion).toLocaleString("es-ES") : "",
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

    setMinutos(0);
    toggleOpen("tiempo");
  };

  const setNombreRef = (valor) => {
    nombre.current = valor;
  };

  const setDelegacionRef = (valor) => {
    delegacion.current = valor;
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
    <div id="todaPantalla" className="min-h-screen flex flex-col justify-top items-center w-fulls py-4 gap-2 bg-white">

      <PerfilActual
        cerrarSesion={cerrarSesion}
      />

      <PanelAdmin
        toggleOpen={toggleOpen}
        asamblea={asamblea}
        exportarHistorial={exportarHistorial}
        driverObj={driverObj}
      />

      {/* <Transition show={isOpen} enter="transition duration-100 ease-out" enterFrom="transform scale-95 opacity-0" enterTo="transform scale-100 opacity-100" leave="transition duration-75 ease-out" leaveFrom="transform scale-100 opacity-100" leaveTo="transform scale-95 opacity-0" as={Fragment}> */}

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
        driverObj={driverObj}
        socios={socios}
      />
      
      {/* </Transition> */}

      <TemaActual
        asamblea={asamblea}
      />

      <AhoraHablando
        minutos={minutos}
        turnoHablando={turnoHablando}
        tiempo={tiempo}
        terminarTurno={terminarTurno} 
        formatTime={formatTime}
        isRunning={isRunning}
      />

      <div id="turnoAbiertoCerrado" className=" flex flex-col gap-3 w-full h-10 justify-between items-center px-4">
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

      <div id="elemTurnosActivos" className="flex flex-col gap-5 p-4 w-full">{turnosActivos}</div>
    </div>
  );
}
