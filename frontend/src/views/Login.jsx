import { useRef, useState } from "react";
import { useAuth } from "../config/Auth";
import { useNavigate } from "react-router-dom";

const socios = [
  "CE-CUME-UEx",
  "CE-EI-UPF",
  "CE-EINA-UNIZAR",
  "CE-EPCC-UEx",
  "CE-EPS-UAM",
  "CE-ETSE-URV",
  "CE-ETSIII-UPNA",
  "DA-EPSG-UPV",
  "DA-ETSI-US",
  "DA-ETSIIT-UC",
  "DA-ETSIT-UPV",
  "DE-EIF-URJC",
  "DA-ETSIT-UVA",
  "DAT-ETSIT-UPM",
  "DE-EPC-UCLM",
  "DE-EPS-UA",
  "DE-EPS-UAH",
  "DE-EPS-UC3M",
  "DE-EPS-USPCEU",
  "DE-EPSE-UMH",
  "DE-ETSIT-UPCT",
  "DEIIT-ETSIIT-UGR",
  "DEIT-EET-UVigo",
  "DE-EPI-UniOvi",
  "DET-EITE-ULPGC",
  "LaSalle URL",
  "Presidencia",
  "Vicepresidencia",
  "Secretaría",
  "Vocalía",
  "Tesorería",
  "Socio de honor",
];

export default function Login() {
  const { account, setAccount } = useAuth();

  const [usuarioTemp, setUsuarioTemp] = useState("");
  const [password, setPassword] = useState("");

  const [nombre, setNombre] = useState("");
  const delegacion = useRef("");

  const baseUrl = import.meta.env.DEV
    ? "http://localhost:8080"
    : "https://api.pideturno.ceet.org.es";

  const [busquedaSocios, setBusquedaSocios] = useState("");
  const [mostrarSocios, setMostrarSocios] = useState(false);

  const inputStyles =
    "h-9 px-3 border border-ceet w-full text-ceet font-ceet text-center rounded-md focus:outline-none focus:ring-2 focus:ring-ceet/50";

  const navigate = useNavigate();

  const handleGoToPage = () => {
    alert(
      "Esta modalidad no está optimizada para dispositivos móviles :< ¡Próximamente!",
    );
    navigate("/estrado");
  };

  const enviarPublic = async (e) => {
    e.preventDefault();
    if (nombre.trim() === "" || delegacion.current.trim() === "") {
      return alert("Por favor, rellena todos los campos");
    }

    const payload = {
      nombre: nombre,
      delegacion: delegacion.current,
      admin: false,
      usuario: null,
      password: null,
    };

    try {
      const url = `${baseUrl}/api/login`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      if (response.ok) {
        const datos = await response.json();
        setAccount(datos.userData);
      } else {
        alert("Usuario o contraseña incorrectos");
      }
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
    }
  };

  const enviarAdmin = async (e) => {
    e.preventDefault();
    if (usuarioTemp.trim() === "") return;
    if (password.trim() === "") return;

    const payload = {
      nombre: null,
      delegacion: null,
      admin: true,
      usuario: usuarioTemp,
      password: password,
    };

    try {
      const url = `${baseUrl}/api/login`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      if (response.ok) {
        const datos = await response.json();
        setAccount(datos.userData);
      } else {
        alert("Usuario o contraseña incorrectos");
      }
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
    }
  };

  const [isHidden, setIsHidden] = useState({
    inicio: true,
    admin: false,
    public: false,
  });

  const toggleHidden = (id) => {
    setIsHidden((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="bg-ceet min-h-screen w-full flex justify-center items-center p-4">
      <div
        className={
          isHidden["inicio"] ? "w-full max-w-md" : "hidden w-full max-w-md"
        }
      >
        <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col gap-6 w-full max-w-md">
          <h2 className="text-2xl text-ceet font-ceet font-bold text-center">
            ¡Bienvenido/a!
          </h2>
          <button
            className="h-9 border border-ceet w-full bg-ceet text-white font-ceet text-center gap-5 rounded-md transform active:scale-95 transition-transform"
            type="button"
            onClick={() => {
              toggleHidden("inicio");
              toggleHidden("public");
            }}
          >
            Entrar como representante
          </button>
          <button
            className="h-9 border border-ceet w-full bg-white text-ceet font-ceet text-center gap-5 rounded-md transform active:scale-95 transition-transform"
            type="button"
            onClick={() => {
              toggleHidden("inicio");
              toggleHidden("admin");
            }}
          >
            Entrar como administrador/a
          </button>
          <button
            className="h-9 w-full bg-white text-ceet font-ceet text-center gap-5 rounded-md transform active:scale-95 transition-transform"
            type="button"
            onClick={handleGoToPage}
          >
            Pantalla del estrado
          </button>
        </div>
        <h5 className="text-sm font-bold text-white dark:text-white font-ceet text-center py-4">
          ❤️ Gracias UVigo por hostear el backend de esta aplicación ❤️
        </h5>
      </div>

      <div
        className={
          isHidden["admin"] ? "w-full max-w-md" : "hidden w-full max-w-md"
        }
      >
        <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col gap-6 w-full max-w-md">
          <h2 className="text-2xl text-ceet font-ceet font-bold text-center">
            Entrar como administrador/a
          </h2>
          <form className="flex flex-col gap-3" onSubmit={enviarAdmin}>
            <label
              htmlFor="usuario"
              className="text-ceet font-ceet flex justify-center items-center"
            >
              Nombre de usuario
            </label>
            <input
              id="usuario"
              className="h-9 border border-ceet w-full text-ceet font-ceet text-center gap-5 rounded-md"
              type="text"
              placeholder="imissher"
              value={usuarioTemp}
              onChange={(e) => setUsuarioTemp(e.target.value)}
            />
            <label
              htmlFor="password"
              className="text-ceet font-ceet flex justify-center items-center"
            >
              Contraseña
            </label>
            <input
              id="password"
              autoComplete="current-password"
              className="h-9 border border-ceet w-full text-ceet font-ceet text-center gap-5 rounded-md"
              type="password"
              placeholder="contraseña..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              className="h-9 border border-ceet w-full bg-ceet text-white font-ceet text-center gap-5 rounded-md transform active:scale-95 transition-transform"
              type="submit"
            >
              Entrar
            </button>
            <button
              className="h-9 border border-ceet w-full bg-white text-ceet font-ceet text-center gap-5 rounded-md transform active:scale-95 transition-transform"
              type="button"
              onClick={() => {
                toggleHidden("inicio");
                toggleHidden("admin");
              }}
            >
              Volver
            </button>
          </form>
        </div>
      </div>

      <div
        className={
          isHidden["public"] ? "w-full max-w-md" : "hidden w-full max-w-md"
        }
      >
        <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col gap-6 w-full max-w-md">
          <h2 className="text-2xl text-ceet font-ceet font-bold text-center">
            Entrar como representante
          </h2>
          <form className="flex flex-col gap-3" onSubmit={enviarPublic}>
            <label
              htmlFor="nombre"
              className="text-ceet font-ceet flex justify-center items-center"
            >
              Introduce tu nombre
            </label>
            <input
              id="nombre"
              className="h-9 border border-ceet w-full text-ceet font-ceet text-center gap-5 rounded-md"
              type="text"
              placeholder="Ana"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            <label
              htmlFor="delegacion"
              className="text-ceet font-ceet flex justify-center items-center"
            >
              Introduce tu socio
            </label>
            {/* DONE : AÑADIR UN DATALIST PARA PONER TODAS LAS DELEGACIONES, AUNQUE EL USUARIO DESPUÉS AUTOCOMPLETE EL SUYO */}
            <div className="relative">
              <input
                id="delegacion"
                type="text"
                value={busquedaSocios}
                onChange={(e) => {
                  setBusquedaSocios(e.target.value);
                  delegacion.current = e.target.value;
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
                              delegacion.current = s;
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
            <button
              className="h-9 border border-ceet w-full bg-ceet text-white font-ceet text-center gap-5 rounded-md transform active:scale-95 transition-transform"
              type="submit"
            >
              Entrar
            </button>
            <button
              className="h-9 border border-ceet w-full bg-white text-ceet font-ceet text-center gap-5 rounded-md transform active:scale-95 transition-transform"
              type="button"
              onClick={() => {
                toggleHidden("inicio");
                toggleHidden("public");
              }}
            >
              Volver
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
