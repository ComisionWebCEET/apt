import { socket } from "../config/socket";

export default function PanelAdmin({
  toggleOpen,
  asamblea,
  exportarHistorial,
  driverObj,
}) {
  return (
    <div id="panelAdmin" className="flex flex-wrap items-center justify-between gap-6 px-4">
      <div className="flex gap-3">
      <button
        id="botonCambiarTema"
        className="px-4 text-sm border border-ceet dark:border-[#063977] font-ceet bg-ceet dark:bg-[#063977] text-white h-12 rounded-md font-bold whitespace-nowrap"
        type="button"
        onClick={() => {
          toggleOpen("tema");
          setTimeout(() => {
            driverObj.moveNext();
          }, 100);
        }}
      >
        Cambiar tema
      </button>

      <button
        id="botonCambiarTiempo"
        type="button"
        className="px-4 text-sm border border-ceet dark:border-[#063977] font-ceet bg-ceet dark:bg-[#063977] text-white h-12 rounded-md font-bold whitespace-nowrap"
        onClick={() => {
          toggleOpen("tiempo");
          setTimeout(() => {
            driverObj.moveNext();
          }, 100);
        }}
      >
        Cambiar tiempo
      </button>

      <button
        id="botonAnadirTurno"
        type="button"
        className="px-4 text-sm border border-ceet dark:border-[#063977] font-ceet bg-ceet dark:bg-[#063977] text-white h-12 rounded-md font-bold whitespace-nowrap"
        onClick={() => {
          toggleOpen("turnoManual");
          setTimeout(() => {
            driverObj.moveNext();
          }, 100);
        }}
      >
        Añadir turno
      </button>
      </div>

      <div className="flex gap-3">
      {asamblea.turnoAbierto ? (
        <button
          id="botonCerralAbrilTurno"
          type="button"
          className="px-4 text-sm border border-ceet dark:border-[#063977] font-ceet bg-ceet dark:bg-[#063977] text-white h-12 rounded-md font-bold whitespace-nowrap"
          onClick={() => {
            socket.emit("cerrarTurno");
            setTimeout(() => {
              driverObj.moveNext();
            }, 100);
          }}
        >
          Cerrar Turno
        </button>
      ) : (
        <button
          id="botonCerralAbrilTurno"
          type="button"
          className="px-4 text-sm border border-ceet dark:border-[#063977] font-ceet bg-ceet dark:bg-[#063977] text-white h-12 rounded-md font-bold whitespace-nowrap"
          onClick={() => {
            socket.emit("abrirTurno");
            setTimeout(() => {
              driverObj.moveNext();
            }, 100);
          }}
        >
          Abrir Turno
        </button>
      )}

      <div
        id="turnoAbiertoCerrado"
        className="flex items-center justify-center text-center text-sm px-4 h-12 font-ceet text-ceet font-bold bg-gray-100 dark:bg-gray-900 border dark:border-[#063977] rounded-md whitespace-nowrap"
        >
        {asamblea.turnoAbierto ? "Turno abierto" : "Turno cerrado"}
      </div>

      </div>

      <div className="flex gap-3">
      <button
        id="botonExportarHistorial"
        type="button"
        className="px-4 text-sm border border-ceet font-ceet bg-white dark:bg-transparent dark:border-white dark:text-white text-ceet h-12 rounded-md font-bold whitespace-nowrap"
        onClick={() => {
          exportarHistorial();
          setTimeout(() => {
            driverObj.moveNext();
          }, 100);
        }}
      >
        Exportar Historial
      </button>

      <button
        id="botonTutorial"
        type="button"
        className="px-4 text-sm border border-ceet font-ceet bg-white dark:bg-transparent dark:border-white dark:text-white text-ceet h-12 rounded-md font-bold whitespace-nowrap"
        onClick={() => driverObj.drive()}
      >
        Tutorial
      </button>
      </div>
    </div>
  );
}
