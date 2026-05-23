"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export default function Elaboracion() {
  const data_elaboracion = [
      {
        title: "1. Recolección de Madera 🌳",
        text: "Seleccionamos quebracho blanco de alta densidad, asegurando calidad desde el origen.",
      },
      {
        title: "2. Hornos de Barro 🔥",
        text: "Carbonización lenta y controlada que garantiza mayor duración y mejor rendimiento.",
      },
      {
        title: "3. Procesamiento  🏭",
        text: "Clasificación manual para obtener piezas uniformes ideales para parrilla.",
      },
      {
        title: "4. Envasado 📦",
        text: "Protección contra humedad para mantener la calidad del carbón.",
      },
      {
        title: "5. Distribución 🚚",
        text: "Desde el Impenetrable Chaqueño directo a tu parrilla.",
      },
    ]
  return (
    <div  className="bg-black text-white">

      {/* INTRO */}
      <section id="elaboracion" className="max-w-5xl mx-auto px-6 py-5 text-center scroll-mt-24">
        <h2 className="text-4xl md:text-5xl font-bold">
          Elaboracion del carbón 
        </h2>

        <p className="mt-6 text-gray-300 text-lg leading-relaxed">
         
        </p>
      </section>

      {/* INFOGRAFÍA */}
      <section className="max-w-6xl mx-auto px-6 pb-5">
        <div className="relative w-full h-[500px] md:h-[700px]">
          <Image
            src="/infograma.jpg"
            alt="Proceso del carbón"
            fill
            className="object-contain rounded-xl"
          />
        </div>
        {/* ETAPAS */}
      
      </section>
<section className="px-6 py-16 max-w-6xl mx-auto">

  {/* FILA 1 */}
  <div className="grid md:grid-cols-3 gap-6 mb-6">
    {data_elaboracion.slice(0, 3).map((item, i) => (
      <Card key={i} className="rounded-2xl shadow-md">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
          <p className="text-muted-foreground">
            {item.text}
          </p>
        </CardContent>
      </Card>
    ))}
  </div>

  {/* FILA 2 CENTRADA */}
  <div className="flex justify-center gap-6 flex-wrap">
    {data_elaboracion.slice(3, 5).map((item, i) => (
      <div key={i} className="w-full md:w-[300px]">
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-muted-foreground">
              {item.text}
            </p>
          </CardContent>
        </Card>
      </div>
    ))}
  </div>

</section>
      
     

    </div>
  );
}