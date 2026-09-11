import { Dialog } from "@headlessui/react";
import { useState } from "react";

const inputStyles =
  "w-full px-3 py-2 border border-ceet rounded-md text-ceet font-ceet focus:outline-none focus:ring-2 focus:ring-ceet/50";
const btnSecundarioStyles =
  "px-4 py-2 text-sm text-ceet font-ceet font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors";
const btnAccionStyles =
  "p-2 text-sm font-ceet text-ceet bg-white border border-ceet rounded-md hover:bg-ceet hover:text-white transition-colors flex items-center justify-center text-center h-full";

export default function ModalTurno({
  asamblea,
  setMinutos,
  agregarTurno,
  isOpen,
  toggleOpen,
  minutos,
  setNombreRef,
  setDelegacionRef,
  socios,
  driverObj,
}) {
  const [busquedaSocios, setBusquedaSocios] = useState("");
  const [mostrarSocios, setMostrarSocios] = useState(false);

  return (
    <div>
      <Dialog
        open={isOpen["turnoManual"]}
        onClose={() => toggleOpen("turnoManual")}
        className="relative z-50"
      >
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          aria-hidden="true"
        />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel
            id="panelAnadirTurno"
            className="w-full max-w-lg bg-white rounded-xl shadow-xl p-6"
          >
            <div className="flex flex-col gap-5">
              <Dialog.Title className="text-xl font-bold font-ceet text-ceet text-center mb-2">
                Agregar representante manual
              </Dialog.Title>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="representante"
                  className="text-sm font-medium font-ceet text-ceet"
                >
                  Nombre del representante
                </label>
                <input
                  id="representante"
                  type="text"
                  onChange={(e) => setNombreRef(e.target.value)}
                  placeholder="Ej: Ana"
                  className={inputStyles}
                />
                <label
                  htmlFor="socio"
                  className="text-sm font-medium font-ceet text-ceet mt-2"
                >
                  Socio
                </label>
                <div className="relative">
                  <input
                    id="socio"
                    type="text"
                    value={busquedaSocios}
                    onChange={(e) => {
                      setBusquedaSocios(e.target.value);
                      setDelegacionRef(e.target.value);
                      setMostrarSocios(true);
                    }}
                    onFocus={() => setMostrarSocios(true)}
                    onBlur={() => setMostrarSocios(false)}
                    placeholder="Ej: DAT-ETSIT-UPM"
                    className={inputStyles}
                    autoComplete="off"
                  />
                  {mostrarSocios && (
                    <ul className="absolute z-10 w-full mt-1 bg-white border border-ceet rounded-md shadow-lg max-h-48 overflow-y-auto">
                      {socios.reduce((acc, s) => {
                        if (
                          s.toLowerCase().includes(busquedaSocios.toLowerCase())
                        ) {
                          acc.push(
                            <li key={s}>
                              <button
                                type="button"
                                className="w-full text-left px-3 py-2 cursor-pointer text-sm font-ceet text-gray-700 hover:bg-ceet hover:text-white transition-colors"
                                onMouseDown={() => {
                                  setBusquedaSocios(s);
                                  setDelegacionRef(s);
                                  setMostrarSocios(false);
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

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="mins"
                  className="text-sm font-medium font-ceet text-ceet"
                >
                  Duración del turno:
                </label>
                <select
                  id="mins"
                  value={minutos === null ? "null" : minutos}
                  className={inputStyles}
                  onChange={(e) => {
                    const valor = e.target.value;
                    setMinutos(valor === "null" ? "null" : Number(valor));
                  }}
                >
                  <option value={asamblea?.minutos ?? "null"}>
                    Por defecto
                  </option>
                  <option value="null">Sin duración</option>
                  <option value="0.5">30s</option>
                  <option value="1">1 min</option>
                  <option value="5">5 min</option>
                </select>
              </div>

              <div className="mt-2">
                <p className="text-sm font-medium font-ceet text-ceet mb-2">
                  Tipo de intervención:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    className={btnAccionStyles}
                    onClick={() => {
                      agregarTurno("Punto de orden");
                      setTimeout(() => {
                        driverObj.moveNext();
                      }, 100);
                    }}
                  >
                    Punto de orden
                  </button>
                  <button
                    type="button"
                    className={btnAccionStyles}
                    onClick={() => {
                      agregarTurno("Apunte técnico");
                      setTimeout(() => {
                        driverObj.moveNext();
                      }, 100);
                    }}
                  >
                    Apunte técnico
                  </button>
                  <button
                    type="button"
                    className={btnAccionStyles}
                    onClick={() => {
                      agregarTurno("Punto de información");
                      setTimeout(() => {
                        driverObj.moveNext();
                      }, 100);
                    }}
                  >
                    Punto de inf.
                  </button>
                  <button
                    type="button"
                    className={btnAccionStyles}
                    onClick={() => {
                      agregarTurno("Respuesta por alusión directa");
                      setTimeout(() => {
                        driverObj.moveNext();
                      }, 100);
                    }}
                  >
                    Alusión directa
                  </button>
                  <button
                    type="button"
                    className={btnAccionStyles}
                    onClick={() => {
                      agregarTurno("Respuesta normal");
                      setTimeout(() => {
                        driverObj.moveNext();
                      }, 100);
                    }}
                  >
                    Respuesta
                  </button>
                  <button
                    type="button"
                    className={btnAccionStyles}
                    onClick={() => {
                      agregarTurno("Intervención");
                      setTimeout(() => {
                        driverObj.moveNext();
                      }, 100);
                    }}
                  >
                    Intervención
                  </button>
                </div>
              </div>

              <div className="flex justify-end mt-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleOpen("turnoManual");
                  }}
                  className={btnSecundarioStyles}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}
