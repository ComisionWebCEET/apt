import { Dialog } from "@headlessui/react";
import { useState } from "react";

export default function ModalTema({
  tema,
  asamblea,
  odd,
  setTema,
  setMinutos,
  agregarTurno,
  isOpen,
  toggleOpen,
  cambiarTema,
  cambiarTiempo,
  minutos,
  setNombreRef,
  setDelegacionRef,
  filtroRepresentante,
  socios,
  driverObj,
}) {
  const inputStyles =
    "w-full px-3 py-2 border border-ceet rounded-md text-ceet font-ceet focus:outline-none focus:ring-2 focus:ring-ceet/50";
  const btnSecundarioStyles =
    "px-4 py-2 text-sm text-ceet font-ceet font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors";
  const btnPrimarioStyles =
    "px-4 py-2 text-sm font-medium font-ceet text-white bg-ceet rounded-md hover:bg-ceet/90 transition-colors";
  const btnAccionStyles =
    "p-2 text-sm font-ceet text-ceet bg-white border border-ceet rounded-md hover:bg-ceet hover:text-white transition-colors flex items-center justify-center text-center h-full";

  const [busquedaTemas, setBusquedaTemas] = useState("");
  const [busquedaSocios, setBusquedaSocios] = useState("");
  const [mostrarTemas, setMostrarTemas] = useState(false);
  const [mostrarSocios, setMostrarSocios] = useState(false);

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
                      setDelegacionRef(e.target.value);
                      setMostrarTemas(true);
                    }}
                    onFocus={() => setMostrarTemas(true)}
                    onBlur={() => setTimeout(() => setMostrarTemas(false), 200)}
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
                            <li
                              key={s}
                              className="px-3 py-2 cursor-pointer text-sm font-ceet text-gray-700 hover:bg-ceet hover:text-white transition-colors"
                              onClick={() => {
                                setBusquedaTemas(s);
                                setTema(s);
                                cambiarTema(s);
                                setMostrarTemas(false);
                              }}
                            >
                              {s}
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
                <button type="submit" className={btnPrimarioStyles}>
                  Guardar
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>

      {/* DONE : Que en el Modal de los Minutos aparezca los minutos permitidos actuales*/}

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
                  className={inputStyles}
                  onChange={(e) => setMinutos(e.target.value)}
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

      {/* DONE : Que en el Modal de Añadir Turno aparezcan 2 inputs, uno para el nombre y otro para el socio para evitar errores de inputs*/}

      {/* DONE : Que en el Modal de Añadir Turno aparezca en el input de Duración del turno una opción "Default" que coge el valor de "minutos" de la Asamblea*/}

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
                    onBlur={() =>
                      setTimeout(() => setMostrarSocios(false), 200)
                    }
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
                            <li
                              key={s}
                              className="px-3 py-2 cursor-pointer text-sm font-ceet text-gray-700 hover:bg-ceet hover:text-white transition-colors"
                              onClick={() => {
                                setBusquedaSocios(s);
                                setDelegacionRef(s);
                                setMostrarSocios(false);
                              }}
                            >
                              {s}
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
                  onChange={(e) => {
                    const valor = e.target.value;
                    setMinutos(valor === "null" ? "null" : Number(valor));
                  }}
                  className={inputStyles}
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
                <p className="text-sm font-medium text-gray-700 mb-2">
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
