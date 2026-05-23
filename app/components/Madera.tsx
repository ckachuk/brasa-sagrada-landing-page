import Image from "next/image";

export default function Madera() {
  return (
    <section id="madera" className="bg-background text-white py-20 px-6 scroll-mt-24">
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* IMAGEN */}
        <div className="relative w-full h-[350px] md:h-[500px] rounded-2xl overflow-hidden">
          <Image
            src="/quebracho.jpg"
            alt="Quebracho Blanco"
            fill
            className="object-cover"
          />

          {/* overlay sutil */}
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* TEXTO */}
        <div>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Quebracho Blanco
          </h2>

          <p className="mt-6 text-gray-300 text-lg leading-relaxed">
            Utilizamos madera de quebracho blanco, reconocida por
            su alta densidad y excelente poder calorífico. Esto permite generar
            brasas más duraderas, con mayor estabilidad térmica y menor
            producción de humo.
          </p>

          <p className="mt-4 text-gray-400 leading-relaxed">
            Esta madera es ideal para asados exigentes, ya que mantiene el calor
            por más tiempo y garantiza una cocción uniforme.
          </p>

          {/* bullets */}
          <div className="mt-6 space-y-2 text-sm text-gray-300">
            <p>🔥 Mayor duración de brasas</p>
            <p>🔥 Menor generación de humo</p>
            <p>🔥 Calor constante y uniforme</p>
          </div>
        </div>

      </div>
    </section>
  );
}