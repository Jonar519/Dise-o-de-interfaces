export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg flex overflow-hidden">
        
        {/* Lado izquierdo con ilustración */}
        <div className="hidden md:flex w-1/2 items-center justify-center bg-gray-50">
          <img
            src="/images/illustration.webp"
            alt="Ilustración"
            className="w-4/5 h-auto"
          />
        </div>

        {/* Lado derecho con formulario */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Iniciar sesión</h2>

          {/* Botones sociales */}
          <div className="flex gap-3 mb-6">
            <button className="flex-1 border rounded-lg py-2 px-4 flex items-center justify-center hover:bg-gray-50">
              <img src="/images/google.webp" alt="Google" className="w-5 h-5 mr-2" />
              Google
            </button>
            <button className="flex-1 border rounded-lg py-2 px-4 flex items-center justify-center hover:bg-gray-50">
              <img src="/images/apple.svg" alt="Apple" className="w-5 h-5 mr-2" />
              Apple ID
            </button>
          </div>

          <div className="flex items-center mb-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-2 text-gray-400 text-sm">O continúa con correo electrónico</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* Formulario */}
          <form className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="correo@ejemplo.com"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="***********"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium"
            >
              Comenzar
            </button>
          </form>

          <p className="text-center text-gray-500 mt-6 text-sm">
            ¿No tienes una cuenta?{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Regístrate
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
