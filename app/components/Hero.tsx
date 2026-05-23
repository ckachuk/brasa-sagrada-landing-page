// app/page.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ImagenDinamica from "./ImagenDinamica";


const mensaje = encodeURIComponent(
  "Hola! Quiero consultar por carbón premium"
);

const url = `https://wa.me/5493644155220?text=${mensaje}`;

export default function Hero() {
  return (
    <section className="bg-black">
        <section className="flex flex-col items-center justify-center text-center py-24 px-6">
        <h1 className="text-5xl font-bold tracking-tight mb-6">
          Carbón vegetal 100% de Quebracho Blanco🪵
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mb-8">
          Sin chispas. Larga duración de brasas. Alto poder calorico.
        </p>
        <div className="flex gap-4">
          <Link href="#producto">
            <Button size="lg">Ver producto</Button>
          </Link>
                        <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                >
            <Button size="lg" variant="outline">Contactar</Button>
          </a>
        </div>
      </section>
      <ImagenDinamica image = "/Charcoal.jpg" title="Brasa Sagrada" description="Fuego que perdura en el tiempo"/>
      <section className="grid md:grid-cols-3 gap-6 px-6 py-16 max-w-6xl mx-auto">
        {["Calidad Premium", "Diseño Artesanal", "Durabilidad"].map((item, i) => (
          <Card key={i} className="rounded-2xl shadow-md">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">{item}</h3>
              <p className="text-muted-foreground">
                Productos hechos con precisión y materiales seleccionados.
              </p>
            </CardContent>
          </Card>
        ))}
      </section>
    </section>
    
  )
}