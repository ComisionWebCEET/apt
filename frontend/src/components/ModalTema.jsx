import { Dialog } from "@headlessui/react";

export default function ModalTema({
  tema,
  asamblea,
  odd,
  representantes,
  setTema,
  setMinutos,
  agregarTurno,
  isOpen,
  toggleOpen,
  cambiarTema,
  cambiarTiempo,
  minutos,
  filtroRepresentante,
}) {
  return (
    <div>
      <Dialog
        open={isOpen["tema"]}
        onClose={() => toggleOpen("tema")}
        className="relative z-50"
      >
        <div
          className="fixed inset-0 bg-black/30 font-ceet"
          aria-hidden="true"
        />
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <Dialog.Panel className="mx-auto w-500 h-50 max-w-md max-h-md rounded bg-white">
            <form
              onSubmit={(e) => {
                cambiarTema(e);
              }}
              className="flex flex-col justify-center items-center w-full h-full p-5 gap-2"
            >
              <h3 className="font-ceet text-ceet">Cambiar tema</h3>
              <h2 className="font-ceet text-ceet">
                {`Tema actual: ${asamblea.tema}` || "Sin tema seleccionado"}
              </h2>
              <label htmlFor="tema">Escribe o selecciona el tema</label>
              <input
                id="tema"
                type="text"
                list="listaTemas"
                value={tema}
                className="h-15 border border-ceet w-full text-ceet font-ceet text-center gap-5 rounded-md"
                onChange={(e) => setTema(e.target.value)}
                placeholder="1. Aprobación, si procede, del Orden del Día."
              />
              <datalist id="listaTemas">
                {odd.map((t, i) => (
                  <option key={i.id} value={t.titulo} />
                ))}
              </datalist>
              <div className="mt-4 flex flex-row justify-center items-end gap-2">
                <button
                  type="button"
                  onClick={() => toggleOpen("tema")}
                  className="px-4 py-2 text-sm font-ceet text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-ceet text-white bg-ceet rounded-md hover:bg-blue-600"
                >
                  Guardar
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>

      <Dialog
        open={isOpen["tiempo"]}
        onClose={() => toggleOpen("tiempo")}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <Dialog.Panel className="mx-auto w-500 h-50 max-w-md max-h-md rounded bg-white flex flex-col justify-center items-center">
            <h3 className="font-ceet text-ceet" aria-label="Cambiar tiempo">
              Cambiar tiempo
            </h3>
            <form onSubmit={(e) => cambiarTiempo(e)}>
              <label htmlFor="min">Selecciona los minutos:</label>
              <select
                id="min"
                className="font-ceet text-ceet"
                onChange={(e) => setMinutos(e.target.value)}
              >
                <option value="null">Sin duración</option>
                <option value="0.5">30s</option>
                <option value="1">1 min</option>
                <option value="5">5 min</option>
              </select>

              <button className="font-ceet text-ceet" type="submit">
                Enviar
              </button>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>

      <Dialog
        open={isOpen["turnoManual"]}
        onClose={() => toggleOpen("turnoManual")}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <Dialog.Panel className="mx-auto w-500 h-50 max-w-md max-h-md rounded bg-white flex flex-col justify-center items-center">
            <form className="font-ceet text-ceet flex flex-col justify-center items-center gap-2">
              <h3>Agregar manualmente a un representante</h3>
              <label htmlFor="representante">
                Escriba el nombre del representante
              </label>
              <input
                id="representante"
                type="text"
                list="listaRepresentantes"
                onChange={(e) => filtroRepresentante(e.target.value)}
                placeholder="Ana - UCLM"
                className="border border-ceet rounded-md"
              />
              <datalist
                aria-label="Lista de Representantes"
                id="listaRepresentantes"
              >
                {representantes.map((r, i) => (
                  <option key={i.id} value={`${r.nombre} - ${r.delegacion}`} />
                ))}
              </datalist>

              <br />
              <label>
                {" "}
                Selecciona los minutos:
                <select
                  value={minutos}
                  onChange={(e) => setMinutos(Number(e.target.value))}
                  className="border border-ceet rounded-md"
                >
                  <option value="null">Sin duración</option>
                  <option value="0.5">30s</option>
                  <option value="1">1 min</option>
                  <option value="5">5 min</option>
                </select>
              </label>

              <br />
              <div className="flex flex-row justify-center items-center">
                <button
                  type="reset"
                  onClick={() => agregarTurno("Punto de orden")}
                >
                  Punto de orden
                </button>
                <button
                  type="reset"
                  onClick={() => agregarTurno("Apunte técnico")}
                >
                  Apunte técnico
                </button>
                <button
                  type="reset"
                  onClick={() => agregarTurno("Punto de información")}
                >
                  Punto de información
                </button>
                <button
                  type="reset"
                  onClick={() => agregarTurno("Respuesta por alusión directa")}
                >
                  Respuesta por alusión directa
                </button>
                <button
                  type="reset"
                  onClick={() => agregarTurno("Respuesta normal")}
                >
                  Respuesta normal
                </button>
                <button
                  type="reset"
                  onClick={() => agregarTurno("Intervención")}
                >
                  Intervención
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}
