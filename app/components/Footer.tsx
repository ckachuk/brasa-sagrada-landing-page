// app/components/Footer.tsx
import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        
        {/* Marca */}
        <div>
          <div className="flex items-center gap-2 group cursor-pointer">
            <Image
              src="/logo.png"
              alt="Brasa Sagrada"
              width={40}
              height={40}
              className="
                h-10 w-auto 
                transition-all duration-300 
                group-hover:scale-105 
                group-hover:drop-shadow-[0_0_6px_rgba(214,40,40,0.3)]
              "
            />

            <span className="
              text-white font-semibold tracking-wide
              transition-all duration-300
              group-hover:text-primary
              group-hover:drop-shadow-[0_0_4px_rgba(214,40,40,0.2)]
            ">
              Brasa Sagrada
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Productos de madera premium pensados para durar.
          </p>
        </div>

        {/* Navegación */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-white">Navegación</h3>

          <Link href="/" className="footer-link">Home</Link>
          <Link href="/producto" className="footer-link">Producto</Link>
          <Link href="/madera" className="footer-link">Madera</Link>
          <Link href="/ubicacion" className="footer-link">Ubicación</Link>
          <Link href="/contacto" className="footer-link">Contacto</Link>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="font-semibold mb-3">Contacto</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span>brasasagradachaco@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+54 364 4155220</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t text-center py-4 text-xs text-muted-foreground">
        © {new Date().getFullYear()} Brasa Sagrada. Todos los derechos reservados.
      </div>
    </footer>
  );
}


