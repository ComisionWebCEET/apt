import { useAuth } from "../config/Auth";
import Cronometro from "./Cronometro";

export default function AhoraHablando({
  minutos,
  turnoHablando,
  tiempo,
  terminarTurno,
  formatTime,
}) {
  const { account, setAccount } = useAuth();

  const radio = 90;
  const circunferencia = 2 * Math.PI * radio;
  const tiempoTotalSegundos = minutos > 0 ? minutos * 60 : 300;
  const progreso = Math.min(tiempo / tiempoTotalSegundos, 1);
  const offset = circunferencia - progreso * circunferencia;

  if ((account?.admin === 1 || account?.admin === true) && minutos != 0) {
    return (
      <div
        id="elemAhoraHablando"
        className="col-span-1 w-full h-full p-6 border border-ceet rounded-md flex flex-col justify-between items-center text-center gap-6"
      >
        <div className="w-full flex flex-col items-center py-4">
          <h2 className="gap-2 text-ceet dark:text-white font-ceet pl-4 animate-pulse">
            Ahora hablando...
          </h2>
          <div className="flex flex-col justify-center items-center w-full gap-4">
            <div className="w-full px-4 mt-1 text-center">
              <h3 className="text-3xl font-bold text-ceet dark:text-white font-ceet text-center break-words">
                {turnoHablando ? (
                  <>
                    {turnoHablando.nombre} - {turnoHablando.delegacion}
                  </>
                ) : (
                  <span className="font-ceet text-ceet dark:text-white">
                    No hay nadie hablando
                  </span>
                )}
              </h3>
            </div>

            {turnoHablando && (
              <div className="relative w-full max-w-[150px] aspect-square flex justify-center items-center">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-auto transform -rotate-90"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r={radio}
                    fill="none"
                    className="stroke-gray-200"
                    strokeWidth="12"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r={radio}
                    fill="none"
                    className="stroke-ceet transition-colors duration-500 ease-linear"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circunferencia}
                    strokeDashoffset={offset}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold text-ceet font-ceet">
                    {formatTime(tiempo)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
        <div
          id="botonTerminarTurno"
          className="py-3 border border-ceet dark:border-white rounded-md w-full flex flex-col justify-center items-center hover:bg-ceet/10 transition-colors cursor-pointer"
        >
          <button
            onClick={() => terminarTurno()}
            className="font-ceet font-bold text-ceet dark:text-white w-full h-full"
          >
            Terminar turno
          </button>
        </div>
      </div>
    );
  } else if ((account?.admin === 1 || account?.admin === true) && minutos == 0) {
    return (
      <div
        id="elemAhoraHablando"
        className="col-span-1 w-full h-fit p-6 border border-ceet rounded-md overflow-hidden flex flex-col justify-center items-center text-center gap-6"
      >
        <div className="w-full flex flex-col items-center py-4">
          <h2 className="gap-2 text-ceet dark:text-white font-ceet pl-4 animate-pulse">
            Ahora hablando...
          </h2>
          <div className="flex flex-col justify-center items-center w-full gap-4">
            <div className="w-full px-4 mt-1 text-center">
              <h3 className="text-3xl font-bold text-ceet dark:text-white font-ceet text-center break-words">
                {turnoHablando ? (
                  <>
                    {turnoHablando.nombre} - {turnoHablando.delegacion}
                  </>
                ) : (
                  <span className="font-ceet text-ceet dark:text-white">
                    No hay nadie hablando
                  </span>
                )}
              </h3>
            </div>

            {turnoHablando && (
              <div className="relative w-full max-w-[150px] aspect-square flex justify-center items-center">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-auto transform -rotate-90"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r={radio}
                    fill="none"
                    className="stroke-gray-200"
                    strokeWidth="12"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r={radio}
                    fill="none"
                    className="stroke-ceet transition-colors duration-500 ease-linear"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circunferencia}
                    strokeDashoffset={offset}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold text-ceet font-ceet">
                    {formatTime(tiempo)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
        <div
          id="botonTerminarTurno"
          className="py-3 border border-ceet dark:border-white rounded-md w-full flex flex-col justify-center items-center hover:bg-ceet/10 transition-colors cursor-pointer"
        >
          <button
            onClick={() => terminarTurno()}
            className="font-ceet font-bold text-ceet dark:text-white w-full h-full"
          >
            Terminar turno
          </button>
        </div>
      </div>
    );
  } else {
    return (
      <div className="col-span-1 w-full h-full p-6 border border-ceet rounded-md flex flex-col justify-center items-center text-center gap-6">
        <div className="py-4 w-full flex flex-col items-center">
          <h2 className="gap-2 text-ceet dark:text-white font-ceet animate-pulse mb-2">
            Ahora hablando...
          </h2>
          <div className="flex flex-col justify-center items-center w-full gap-4">
            <div className="w-full px-4 mt-1 text-center">
              <h3 className="text-3xl font-bold text-ceet dark:text-white font-ceet text-center break-words">
                {turnoHablando ? (
                  <>
                    {turnoHablando.nombre} <br /> {turnoHablando.delegacion}
                  </>
                ) : (
                  <span className="font-ceet text-ceet dark:text-white">
                    No hay nadie hablando
                  </span>
                )}
              </h3>
            </div>
            {turnoHablando && (
              <div className="relative w-full max-w-[150px] aspect-square flex justify-center items-center">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-auto transform -rotate-90"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r={radio}
                    fill="none"
                    className="stroke-gray-200"
                    strokeWidth="12"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r={radio}
                    fill="none"
                    className="stroke-ceet transition-colors duration-500 ease-linear"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circunferencia}
                    strokeDashoffset={offset}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold text-ceet font-ceet">
                    {formatTime(tiempo)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}
