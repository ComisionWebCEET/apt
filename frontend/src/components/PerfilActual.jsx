import { useAuth } from "../config/Auth";
import ModoOscuro from "./ModoOscuro";

export default function PerfilActual({ cerrarSesion }) {
  const { account, setAccount } = useAuth();

  return (
    <div className="w-full flex-row justify-between px-4 grid grid-cols-8">
      {/* DONE : ARREGLAR EL PERFIL NULL - NULL*/}
      <span className="text-gray-400 font-bold font-ceet py-2 col-span-6 justify-between items-center">
        {account.rol !== null
          ? `Has iniciado sesión como: ${account.nombre} - ${account.delegacion}`
          : `Has iniciado sesión como: ${account.nombre} - ${account.delegacion} (${account.rol})`}
      </span>

      <ModoOscuro />
      
      <button
        className="border font-ceet text-white border-red-700 bg-red-700 rounded-md col-span-1 transform active:scale-95 transition-transform"
        type="button"
        onClick={cerrarSesion}
      >
        Cerrar sesión
      </button>
    </div>
  );
}
