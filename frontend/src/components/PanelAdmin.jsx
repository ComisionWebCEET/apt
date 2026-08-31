import { socket } from "../config/socket";

export default function PanelAdmin({
  toggleOpen,
  asamblea,
  exportarHistorial,
  driverObj
}) {
  return (
    <div id="panelAdmin" className="flex-row gap-3 grid grid-cols-6 px-4">
      <button
        id="botonCambiarTema"
        className="col-span-1 px-2 text-sm border border-ceet font-ceet bg-ceet text-white h-12 rounded-md font-bold"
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
        className="col-span-1 px-2 text-sm border border-ceet font-ceet bg-ceet text-white h-12 rounded-md font-bold"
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
        className="col-span-1 px-2 text-sm border border-ceet font-ceet bg-ceet text-white h-12 rounded-md font-bold"
        onClick={() => {
          toggleOpen("turnoManual");
          setTimeout(() => {
            driverObj.moveNext();
          }, 100);
        }}
      >
        Añadir turno
      </button>

      <div>
        <span>
          {asamblea.turnoAbierto ? (
            <button
              id="botonCerralAbrilTurno"
              type="button"
              className="col-span-1 px-2 text-sm border border-ceet font-ceet bg-ceet text-white h-12 rounded-md font-bold"
              onClick={() => {
                socket.emit("cerrarTurno")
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
              className="col-span-1 px-2 text-sm border border-ceet font-ceet bg-ceet text-white h-12 rounded-md font-bold"
              onClick={() => {
                socket.emit("abrirTurno")
                setTimeout(() => {
                  driverObj.moveNext();
                }, 100);
              }}
            >
              Abrir Turno
            </button>
          )}
        </span>
      </div>

      <button
        id="botonExportarHistorial"
        type="button"
        className="col-span-1 px-2 text-sm border border-ceet font-ceet bg-white text-ceet h-12 rounded-md font-bold"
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
        className="col-span-1 px-2 text-sm border border-ceet font-ceet bg-white text-ceet h-12 rounded-md font-bold"
        onClick={() => driverObj.drive()}
      >
        Tutorial
      </button>

    </div>
  );
}
