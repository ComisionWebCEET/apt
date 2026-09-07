import { Dialog } from "@headlessui/react";

const inputStyles =
  "w-full px-3 py-2 border border-ceet rounded-md text-ceet font-ceet focus:outline-none focus:ring-2 focus:ring-ceet/50";
const btnSecundarioStyles =
  "px-4 py-2 text-sm text-ceet font-ceet font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors";
const btnPrimarioStyles =
  "px-4 py-2 text-sm font-medium font-ceet text-white bg-ceet rounded-md hover:bg-ceet/90 transition-colors";

export default function ModalTiempo({
  asamblea,
  setMinutos,
  isOpen,
  toggleOpen,
  cambiarTiempo,
  minutos,
  driverObj,
}) {
  return (
    <div>
      <Dialog
        open={isOpen["tiempo"]}
        onClose={() => toggleOpen("tiempo")}
        className="relative z-50"
      >
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          aria-hidden="true"
        />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel
            id="panelCambiarTiempo"
            className="w-full max-w-sm bg-white rounded-xl shadow-xl p-6"
          >
            <form onSubmit={cambiarTiempo} className="flex flex-col gap-4">
              <Dialog.Title className="text-xl font-bold font-ceet text-ceet text-center">
                Cambiar tiempo
              </Dialog.Title>
              <Dialog.Description className="text-sm text-gray-500 mt-1 font-ceet text-center">
                {`Minutos permitidos: ${asamblea?.minutos} min` ||
                  "Sin duración"}
              </Dialog.Description>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="min"
                  className="text-sm font-medium font-ceet text-ceet"
                >
                  Selecciona los minutos:
                </label>
                <select
                  id="min"
                  name="minutos"
                  value={minutos === null ? "null" : minutos}
                  className={inputStyles}
                  onChange={(e) => {
                    const valor = e.target.value;
                    setMinutos(valor === "null" ? null : Number(valor));
                  }}
                >
                  {/* DONE : EN LA OPCIÓN DURACIÓN, PREGUNTAR SI CUANDO SE CAMBIA EL TIEMPO, APLICA A LOS QUE YA ESTÁN ESPERANDO TAMBIÉN O SOLAMENTE A LOS QUE SOLICITAN INTERVENCIÓN DESPUÉS*/}
                  <option value="null">Sin duración</option>
                  <option value="0.5">30s</option>
                  <option value="1">1 min</option>
                  <option value="5">5 min</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => {
                    toggleOpen("tiempo");
                    setTimeout(() => {
                      driverObj.moveNext();
                    }, 100);
                  }}
                  className={btnSecundarioStyles}
                >
                  Cancelar
                </button>
                <button type="submit" className={btnPrimarioStyles}>
                  Aplicar
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}
