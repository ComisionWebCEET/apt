import { Dialog } from "@headlessui/react";
import { useState } from "react";

const inputStyles =
  "w-full px-3 py-2 border border-ceet rounded-md text-ceet font-ceet focus:outline-none focus:ring-2 focus:ring-ceet/50";
const btnSecundarioStyles =
  "px-4 py-2 text-sm text-ceet font-ceet font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors";
const btnPrimarioStyles =
  "px-4 py-2 text-sm font-medium font-ceet text-white bg-ceet rounded-md hover:bg-ceet/90 transition-colors";

export default function ModalTema({
  tema,
  asamblea,
  odd,
  setTema,
  isOpen,
  toggleOpen,
  cambiarTema,
  driverObj,
}) {
  const [busquedaTemas, setBusquedaTemas] = useState("");
  const [mostrarTemas, setMostrarTemas] = useState(false);

  return (
    <div>
      <Dialog
        open={isOpen["tema"]}
        onClose={() => toggleOpen("tema")}
        className="relative z-50"
      >
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          aria-hidden="true"
        />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel
            id="panelCambiarTema"
            className="w-full max-w-md bg-white rounded-xl shadow-xl p-6"
          >
            <form onSubmit={cambiarTema} className="flex flex-col gap-4">
              <div className="text-center mb-2">
                <Dialog.Title className="text-xl font-bold font-ceet text-ceet">
                  Cambiar tema
                </Dialog.Title>
                <Dialog.Description className="text-sm text-gray-500 mt-1">
                  {`Tema actual: ${asamblea?.tema || "Sin tema seleccionado"}`}
                </Dialog.Description>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="tema"
                  className="text-sm font-medium font-ceet text-ceet"
                >
                  Escribe o selecciona el tema
                </label>
                <div className="relative">
                  <input
                    id="tema"
                    type="text"
                    value={tema}
                    onChange={(e) => {
                      setBusquedaTemas(e.target.value);
                      setTema(e.target.value);
                      setMostrarTemas(true);
                    }}
                    onFocus={() => setMostrarTemas(true)}
                    onBlur={() => setMostrarTemas(false)}
                    placeholder="Ej: 1. Aprobación del Orden del Día."
                    className={inputStyles}
                    autoComplete="off"
                  />
                  {mostrarTemas && (
                    <ul className="absolute z-10 w-full mt-1 bg-white border border-ceet rounded-md shadow-lg max-h-48 overflow-y-auto">
                      {odd.reduce((acc, s) => {
                        if (
                          s.toLowerCase().includes(busquedaTemas.toLowerCase())
                        ) {
                          acc.push(
                            <li key={s}>
                              <button
                                type="button"
                                className="w-full text-left px-3 py-2 cursor-pointer text-sm font-ceet text-gray-700 hover:bg-ceet hover:text-white transition-colors"
                                onMouseDown={() => {
                                  setBusquedaTemas(s);
                                  setTema(s);
                                  setMostrarTemas(false);
                                }}
                              >
                                {s}
                              </button>
                            </li>,
                          );
                        }
                        return acc;
                      }, [])}
                    </ul>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => {
                    toggleOpen("tema");
                    setTimeout(() => {
                      driverObj.moveNext();
                    }, 100);
                  }}
                  className={btnSecundarioStyles}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={btnPrimarioStyles}
                  onClick={() => {
                    setTimeout(() => {
                      driverObj.moveNext();
                    }, 100);
                  }}
                >
                  Guardar
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}
