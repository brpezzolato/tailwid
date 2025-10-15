export default function Home() {
  return (
    <>
      <button
        type="button"
        className="bg-red-500 text-white text-md font-bold rounded px-4 py-2"
      >
        Entrar
      </button>

      <div className="w-full bg-[#00C9A8]">
        <p className="text-center">Tailwind eh top</p>
      </div>

      <div className="w-full bg-[var(--color-verde)]">
        <p className="text-center text-lindinha">Utilizando variaveis</p>
      </div>

      <div className="flex flex-row gap-4 flex-wrap mb-10">
        <div className="h-44 w-44 bg-blue-300"></div>
        <div className="h-44 w-44 bg-blue-300"></div>
        <div className="h-44 w-44 bg-blue-300"></div>
        <div className="h-44 w-44 bg-blue-300"></div>
      </div>

      {/* <div className="grid grid-cols-2 gap-2">
        <div className="h-44 w-44 bg-blue-300"></div>
        <div className="h-44 w-44 bg-blue-300"></div>
        <div className="h-44 w-44 bg-blue-300"></div>
        <div className="h-44 w-44 bg-blue-300"></div>
        <div className="h-44 min-w-44 bg-blue-300 col-span-2"></div>
      </div> */}

      <div className="grid grid-cols-1 md:grid-cols-2 md:bg-red-400 gap-2">
        <div className="h-44 w-44 bg-blue-300"></div>
        <div className="h-44 w-44 bg-blue-300"></div>
        <div className="h-44 w-44 bg-blue-300"></div>
        <div className="h-44 w-44 bg-blue-300"></div>
      </div>

      <button type="button" className="bg-blue-500 rounded p-3 m-4 text-black hover:bg-blue-950 hover:duration-[0.5s]">
        Testar
      </button>
    </>
  );
}
