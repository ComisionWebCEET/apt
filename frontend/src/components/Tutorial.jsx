import { driver } from "driver.js";
import { socket } from "../config/socket";
import { createContext, useContext, useState } from "react";

const TutorialContext = createContext();

export const TutorialProvider = ({ children }) => {
  const [driverObj] = useState(() => {
    const instance = driver({
      showProgress: true,
      popoverClass: "driverjs-theme",
      showButtons: ["next", "previous", "close"],
      nextBtnText: "Siguiente",
      prevBtnText: "Anterior",
      doneBtnText: "Terminar",
      steps: [
        {
          popover: {
            title: "¡Bienvenido/a!",
            description:
              "Este es el panel del admin. Tu función será orquestrar las asambleas y asegurarse de que todo funciona correctamente. Enseguida veremos las funcionalidades, pero primero te enseñaré la estructura de la página!",
            side: "left",
            align: "start",
          },
        },
        {
          element: "#elemTemaActual",
          popover: {
            title: "Tema Actual",
            description:
              "Los/as participantes podrán ver cuál es el tema actual que se está tratando, así como descargar la documentación asociada en caso de que esté disponible.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#elemAhoraHablando",
          popover: {
            title: "Ahora Hablando",
            description:
              'Esto es como un "estrado", aquí aparecerá quién tiene el turno de palabra y cuánto tiempo le queda.',
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#botonTerminarTurno",
          popover: {
            title: "Terminar Turno",
            description:
              "Si un representante ha finalizado su intervención, puedes terminar su turno, haya o no haya acabado su tiempo.<br><br>Es decir, si se acaba el tiempo, no terminará su turno ni se dará la palabra a la siguiente persona; el ritmo lo controlas tú.<br><br>Cabe mencionar que terminar un turno no da automáticamente la palabra a la siguiente persona, ahora lo veremos!",
            side: "bottom",
            align: "start",
            onNextClick: () => {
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
              instance.moveNext();
            },
          },
        },
        {
          element: "#elemTurnosActivos",
          popover: {
            title: "Cola",
            description:
              "Aquí están los y las representantes esperando su turno para poder intervenir, responder o hacer un apunte técnico.",
            side: "bottom",
            align: "start",
            waitForElement: 10000,
          },
        },
        {
          element: "#botonDarPalabra",
          popover: {
            title: "Dar la Palabra",
            description:
              'Al darle a este botón, finalizará el turno de la persona que estaba hablando y pondrá la siguiente en el "estrado".<br><br>¡Cuidado!: Esta acción comenzará el tiempo automáticamente',
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#botonEliminarTurno",
          popover: {
            title: "Cortar Turno",
            description:
              "El público podrá cortar sus propias intervenciones desde sus pantallas, pero en caso de que tengan algún problema, siempre podrás eliminar manualmente su turno si así lo solicitan (o por decisión de Vocalía o Equipo Directivo, las razones no son relevantes para el público general).<br><br>Para seguir con el tutorial, elimina este turno.",
            side: "bottom",
            align: "start",
            disableButtons: ["next", "previous", "close"],
          },
        },
        {
          element: "#panelAdmin",
          popover: {
            title: "Herramientas",
            description:
              "Estas son las herramientas para controlar el ritmo de la asamblea, veamos cada una de ellas!",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#botonCambiarTema",
          popover: {
            title: "Cambiar Tema",
            description:
              "El título habla por si sólo: utiliza este botón para cambiar el tema del orden del día actual.<br><br>Dale click para continuar y conocer más.",
            side: "bottom",
            align: "start",
            disableButtons: ["next", "previous", "close"],
          },
        },
        {
          element: "#panelCambiarTema",
          popover: {
            title: "Ajustes del Tema",
            description:
              'Aquí podrás ver cuál es el tema actual y cambiar al nuevo tema: puedes elegir uno de los predeterminados (recomendado) o escribir el tuyo propio!<br><br>Dale a "Cancelar" para seguir con el tour.',
            side: "bottom",
            align: "start",
            disableButtons: ["next", "previous", "close"],
          },
        },
        {
          element: "#botonCambiarTiempo",
          popover: {
            title: "Cambiar el tiempo",
            description:
              "¿Consideras que el tema a debatir se está alargando demasiado (o quizá necesita más tiempo)?<br><br>Dale click para cambiar los minutos permitidos!",
            side: "bottom",
            align: "start",
            disableButtons: ["next", "previous", "close"],
          },
        },
        {
          element: "#panelCambiarTiempo",
          popover: {
            title: "Ajustes del Tiempo",
            description:
              'Aquí puedes ver los minutos permitidos actualmente y cambiar los minutos a las siguientes intervenciones aún no solicitadas.<br><br>Dale a "Cancelar" para seguir con el tour.',
            side: "bottom",
            align: "start",
            disableButtons: ["next", "previous", "close"],
          },
        },
        {
          element: "#botonAnadirTurno",
          popover: {
            title: "Añadir un turno manualmente",
            description:
              "A veces un representante, por causas varias, no puede acceder a la App Pide Turno. De esta forma, si desea intervenir, se puede añadir el turno manualmente y asegurar que siga formando parte de la conversación.",
            side: "bottom",
            align: "start",
            disableButtons: ["next", "previous", "close"],
          },
        },
        {
          element: "#panelAnadirTurno",
          popover: {
            title: "Añadir un turno manualmente",
            description:
              "Aquí podrás especificar el nombre del representante, su socio, la duración de su turno (o dejarlo por defecto) y el tipo de intervención.<br><br>Cabe mencionar que dar click a uno de los 6 botones de abajo manda la solicitud, por lo que evita hacerlo sin introducir los datos primero.<br><br>Añade un representante para continuar!",
            side: "right",
            align: "start",
            disableButtons: ["next", "previous", "close"],
          },
        },
        {
          element: "#elemTurnosActivos",
          popover: {
            title: "Cola",
            description:
              "¡Perfecto! Has añadido un turno manualmente correctamente (no dudábamos de ti :D).<br><br>Dado que esto es una prueba, vamos a eliminarla para poder continuar!",
            side: "bottom",
            align: "start",
            waitForElement: 5000,
            disableButtons: ["next", "previous", "close"],
          },
        },
        {
          element: "#botonCerralAbrilTurno",
          popover: {
            title: "Abrir y cerrar (abril... cerral)",
            description:
              "Con este botón puedes cerrar turnos para evitar que los representantes puedan solicitar intervención; o, al contrario, abrirlos para empezar la conversación.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#turnoAbiertoCerrado",
          popover: {
            title: "Estado del turno",
            description:
              "Aquí podrás ver si el turno actual está abierto o cerrado",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#botonExportarHistorial",
          popover: {
            title: "El punto final a la Asamblea",
            description:
              "Cuando ya se hayan tratado todos los puntos del ODD, podrás exportar el historial para descargar un Excel con la intervención de todos los representantes, el tema que se trató, el tipo de intervención, su duración y la hora.<br><br>¡Adelante, puedes descargarlo una copia para ver su formato! O,... pasar de ella :(",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#botonTutorial",
          popover: {
            title: "Fin",
            description:
              '¡Esto es todo! Si quieres volver a ver el "tour" de APT, dale a este botón. ¡Mucha suerte y espero que la aplicación te sea de mucha ayuda! :D',
            side: "bottom",
            align: "start",
            showButtons: ["previous", "close"],
          },
        },
      ],
    });

    return instance;
  });

  return (
    <TutorialContext.Provider value={driverObj}>
      {children}
    </TutorialContext.Provider>
  );
};

export const useTutorial = () => {
  const context = useContext(TutorialContext);
  if (context === undefined) {
    console.error("useTutorial debe usarse dentro de un TutorialProvider");
  }
  return context;
};
