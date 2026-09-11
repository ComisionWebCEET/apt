import { useAuth } from "../config/Auth";

export default function AhoraHablando({
  minutos,
  turnoHablando,
  tiempo,
  terminarTurno,
  formatTime,
}) {
  const { account } = useAuth();
  const isAdmin = account?.admin === 1 || account?.admin === true;

  const esCronometro = minutos === "null" || minutos === null;

  const parsedMinutos = Number(minutos);
  const tiempoTotalSegundos = parsedMinutos && parsedMinutos > 0 ? parsedMinutos * 60 : 300;
  const progreso = esCronometro
    ? 0
    : Math.min(Math.max(tiempo / tiempoTotalSegundos, 0), 1);
  const porcentajeRecorte = esCronometro ? 100 : (1 - progreso) * 100;

  return (
    <div
      id="elemAhoraHablando"
      className="relative col-span-1 w-full h-full min-h-[300px] flex flex-col border border-ceet rounded-md overflow-hidden bg-white dark:bg-gray-900"
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-0">
        <div
          className={`flex flex-col items-center w-full ${isAdmin ? "mb-16" : ""}`}
        >
          {turnoHablando ? (
            <>
              <h2 className="text-ceet dark:text-gray-300 font-ceet text-center animate-pulse mb-2">
                Ahora hablando...
              </h2>
              <h3 className="text-xl text-ceet dark:text-gray-300 font-ceet text-center mb-2">
                {turnoHablando.intervencion}
              </h3>
              <h3 className="text-4xl font-bold text-ceet dark:text-white font-ceet text-center break-words px-4 py-1">
                {turnoHablando.nombre}
              </h3>  
              <h3 className="text-3xl text-ceet dark:text-white font-ceet text-center break-words px-4 py-1">
                {turnoHablando.delegacion}
              </h3>
            </>
          ) : (
            <h3 className="text-3xl font-bold text-ceet dark:text-white font-ceet text-center break-words px-4">No hay nadie hablando</h3>
          )}
          {turnoHablando && (
            <span className="text-7xl font-bold text-ceet font-ceet mt-4">
              {formatTime(tiempo)}
            </span>
          )}
        </div>
      </div>

      <div
        className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-ceet dark:bg-[#063977] pointer-events-none transition-[clip-path] duration-500 ease-linear z-10"
        style={{ clipPath: `inset(${porcentajeRecorte}% 0 0 0)` }}
      >
        <div
          className={`flex flex-col items-center w-full ${isAdmin ? "mb-16" : ""}`}
        >
          {turnoHablando ? (
            <>
              <h2 className="text-white dark:text-gray-300 font-ceet text-center animate-pulse mb-2">
                Ahora hablando...
              </h2>
              <h3 className="text-xl text-white dark:text-gray-300 font-ceet text-center mb-2">
                {turnoHablando.intervencion}
              </h3>
              <h3 className="text-4xl font-bold text-white dark:text-white font-ceet text-center break-words px-4 py-1">
                {turnoHablando.nombre}
              </h3>  
              <h3 className="text-3xl text-white dark:text-white font-ceet text-center break-words px-4 py-1">
                {turnoHablando.delegacion}
              </h3>
            </>
          ) : (
            <h3 className="text-3xl font-bold text-white dark:text-white font-ceet text-center break-words px-4">No hay nadie hablando</h3>
          )}
          {turnoHablando && (
            <span className="text-7xl font-bold text-white font-ceet mt-4">
              {formatTime(tiempo)}
            </span>
          )}
        </div>
      </div>

      {isAdmin && (
        <div
          id="botonTerminarTurno"
          className="absolute bottom-6 left-0 w-full px-6 z-20"
        >
          <button
            onClick={() => terminarTurno()}
            className="w-full py-3 bg-white dark:bg-gray-900 text-ceet dark:text-white border border-ceet dark:border-white rounded-md font-ceet font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            Terminar turno
          </button>
        </div>
      )}
    </div>
  );
}
