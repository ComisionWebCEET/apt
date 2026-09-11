export default function TemaActual({ asamblea }) {
  return (
    <div id="elemTemaActual" className="w-full py-4 flex flex-col justify-center overflow-hidden px-4 rounded-md">
      <div className="py-4 bg-ceet text-white rounded-md dark:bg-[#063977]">
        <h2 className="gap-2 text-white font-ceet pl-4">Tema actual</h2>
        <div className="w-full overflow-hidden mt-1 @container gap-2">
          <h3 className="text-4xl font-bold text-white font-ceet whitespace-nowrap inline-block animate-reveal w-max pl-4 pr-4">
            {asamblea.tema || "Sin tema seleccionado"}
          </h3>
        </div>
      </div>
      {asamblea.hayArchivo ? (
        <a
          className="py-2 text-ceet font-ceet pl-4 hover:underline dark:text-white"
          href={asamblea.archivo}
          target="_blank"
          download
        >
          Descargar la documentación de este punto
        </a>
      ) : (
        <h2 className="py-2 text-ceet font-ceet pl-4 dark:text-white">
          Documentación no disponible. Entra a la <a className="hover:underline" href={"https://sites.google.com/ceet.org.es/intranet/asambleas/congreso-de-estudios-de-telecomunicaci%C3%B3n-ago/xxxvii-c-ee-t?authuser=1"} target="_blank">Intranet</a> para acceder a ella
        </h2>
      )}
    </div>
  );
}
