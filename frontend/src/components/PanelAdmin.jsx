import { socket } from "../config/socket";

export default function PanelAdmin({
  toggleOpen,
  asamblea,
  exportarHistorial,
}) {
  return (
    <div className="flex-row gap-3 grid grid-cols-5 px-4">
      <button
        className="col-span-1 border border-ceet font-ceet bg-ceet text-white h-12 rounded-md font-bold"
        type="button"
        onClick={() => {
          toggleOpen("tema");
        }}
      >
        Cambiar tema
      </button>

      <button
        type="button"
        className="col-span-1 border border-ceet font-ceet bg-ceet text-white h-12 rounded-md font-bold"
        onClick={() => {
          toggleOpen("tiempo");
        }}
      >
        Cambiar tiempo
      </button>

      <button
        type="button"
        className="col-span-1 border border-ceet font-ceet bg-ceet text-white h-12 rounded-md font-bold"
        onClick={() => {
          toggleOpen("turnoManual");
        }}
      >
        Añadir turno
      </button>

      <div>
        <span>
          {asamblea.turnoAbierto ? (
            <button
              type="button"
              className="col-span-1 border border-ceet font-ceet bg-ceet text-white h-12 rounded-md font-bold"
              onClick={() => socket.emit("cerrarTurno")}
            >
              Cerrar Turno
            </button>
          ) : (
            <button
              type="button"
              className="col-span-1 border border-ceet font-ceet bg-ceet text-white h-12 rounded-md font-bold"
              onClick={() => socket.emit("abrirTurno")}
            >
              Abrir Turno
            </button>
          )}
        </span>
      </div>
      <button
        type="button"
        className="col-span-1 border border-ceet font-ceet bg-white text-ceet h-12 rounded-md font-bold"
        onClick={exportarHistorial}
      >
        Exportar Historial
      </button>
    </div>
  );
}
