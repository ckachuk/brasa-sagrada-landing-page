import { FaWhatsapp } from "react-icons/fa";
import Hero from "./components/Hero";
import Madera from "./components/Madera";
import Producto from "./components/Producto";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import Elaboracion from "./components/Elaboracion";



export default function Home() {
  const mensaje = encodeURIComponent(
  "Hola! Quiero consultar por carbón premium"
);

const url = `https://wa.me/5493644155220?text=${mensaje}`;
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero/>
      <Producto/>
      <Elaboracion/>
      <Madera/>
      <Contacto/>
      <Footer/>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-button"
      >
        <FaWhatsapp size={28} />
      </a>
     
    </main>
  );
}