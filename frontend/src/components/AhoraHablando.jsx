import { useAuth } from "../config/Auth";
import Cronometro from "./Cronometro";

export default function AhoraHablando({
  minutos,
  turnoHablando,
  tiempo,
  terminarTurno,
  formatTime,
  isRunning
}) {
  const { account, setAccount } = useAuth();

  if ((account.admin === 1 || account.admin === true) && minutos != 0) {
    return (
      <div id="elemAhoraHablando" className="w-full py-2 flex-col justify-center overflow-hidden px-4 gap-2 rounded-md grid grid-cols-10">
        <div className="py-4 border border-ceet rounded-md col-span-8">
          <h2 className="gap-2 text-ceet font-ceet pl-4 animate-pulse">
            Ahora hablando...
          </h2>
          <div className="flex-row justify-center items-center grid grid-cols-12">
            <div className="w-full overflow-hidden mt-1 @container gap-2 col-span-10">
              <h3 className="text-4xl font-bold text-ceet font-ceet whitespace-nowrap inline-block w-max pl-4 pr-4">
                {turnoHablando ? (
                  <>
                    {turnoHablando.nombre} - {turnoHablando.delegacion}
                  </>
                ) : (
                  <span className="font-ceet text-ceet">
                    No hay nadie hablando
                  </span>
                )}
              </h3>
            </div>

            {turnoHablando ? (
              <>
                <div className="w-full overflow-hidden mt-1 @container gap-2 col-span-2">
                  <h3 className="text-4xl font-bold text-ceet font-ceet whitespace-nowrap inline-block w-max pl-4 pr-4">
                    {formatTime(tiempo)}
                  </h3>
                </div>
              </>
            ) : (
              <> </>
            )}
          </div>
        </div>
        <div id="botonTerminarTurno" className="py-4 border border-ceet rounded-md col-span-2 flex flex-col justify-center items-center">
          <button
            onClick={() => terminarTurno()}
            className="font-ceet text-ceet h-full"
          >
            Terminar turno
          </button>
        </div>
      </div>
    );
  } else if ((account.admin === 1 || account.admin === true) && minutos == 0) {
    return (
      <div className="w-full py-2 flex-col justify-center overflow-hidden px-4 gap-2 rounded-md grid grid-cols-10">
        <div className="py-4 border border-ceet rounded-md col-span-8">
          <h2 className="gap-2 text-ceet font-ceet pl-4 animate-pulse">
            Ahora hablando...
          </h2>
          <div className="flex-row justify-center items-center grid grid-cols-12">
            <div className="w-full overflow-hidden mt-1 @container gap-2 col-span-10">
              <h3 className="text-4xl font-bold text-ceet font-ceet whitespace-nowrap inline-block w-max pl-4 pr-4">
                {turnoHablando ? (
                  <>
                    {turnoHablando.nombre} - {turnoHablando.delegacion}
                  </>
                ) : (
                  <span className="font-ceet text-ceet">
                    No hay nadie hablando
                  </span>
                )}
              </h3>
            </div>

            {turnoHablando ? (
              <>
                <Cronometro 
                  isRunning={isRunning}
                />
              </>
            ) : (
              <> </>
            )}
          </div>
        </div>
        <div id="botonTerminarTurno" className="py-4 border border-ceet rounded-md col-span-2 flex flex-col justify-center items-center">
          <button
            onClick={() => terminarTurno()}
            className="font-ceet text-ceet h-full"
          >
            Terminar turno
          </button>
        </div>
      </div>
    );
  } else {
    return (
      <div className="w-full py-2 flex flex-col justify-center overflow-hidden px-4 rounded-md">
        <div className="py-4 border border-ceet rounded-md">
          <h2 className="gap-2 text-ceet font-ceet pl-4 animate-pulse">
            Ahora hablando...
          </h2>
          <div className="flex-row justify-center items-center grid grid-cols-12">
            <div className="w-full overflow-hidden mt-1 @container gap-2 col-span-10">
              <h3 className="text-4xl font-bold text-ceet font-ceet whitespace-nowrap inline-block w-max pl-4 pr-4">
                {turnoHablando ? (
                  <>
                    {turnoHablando.nombre} - {turnoHablando.delegacion}
                  </>
                ) : (
                  <span className="font-ceet text-ceet">
                    No hay nadie hablando
                  </span>
                )}
              </h3>
            </div>

            {turnoHablando ? (
              <>
                <div className="w-full overflow-hidden mt-1 @container gap-2 col-span-2">
                  <h3 className="text-4xl font-bold text-ceet font-ceet whitespace-nowrap inline-block w-max pl-4 pr-4">
                    {formatTime(tiempo)}
                  </h3>
                </div>
              </>
            ) : (
              <> </>
            )}
          </div>
        </div>
      </div>
    );
  }
}
