import { useAuth } from "../config/Auth";
import ModoOscuro from "./ModoOscuro";

export default function PerfilActual({ cerrarSesion }) {
  const { account, setAccount } = useAuth();

  if (!account) return null;

  return (
    <div className="w-full flex justify-between items-center px-4 py-2">
      {/* DONE : ARREGLAR EL PERFIL NULL - NULL*/}
      <span className="text-gray-400 font-bold font-ceet">
        {account.rol !== null
          ? `Has iniciado sesión como: ${account.nombre} - ${account.delegacion} (${account.rol})`
          : `Has iniciado sesión como: ${account.nombre} - ${account.delegacion}`}
      </span>

      <div className="flex items-center gap-3">
        <ModoOscuro />

        <button
          className="border font-ceet text-white border-red-700 bg-red-700 rounded-md transform active:scale-95 transition-transform px-5 py-2.5" 
          type="button"
          onClick={cerrarSesion}
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
