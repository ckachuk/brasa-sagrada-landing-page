import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="w-full border-b sticky top-0 bg-background z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">
        <div className="flex items-center gap-1 group cursor-pointer">
          <Link href="#" className="nav-link">
          <Image src="/logo.png" alt="logo" width={40} height={40} className="logo-fire h-15 w-auto"/>
            
          </Link>
          <span className="brand-fire">
              Brasa Sagrada
            </span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="#" className="nav-link">
            HOME
          </Link>
          <Link href="#producto" className="nav-link">
            PRODUCTO
          </Link>
          <Link href="#elaboracion" className="nav-link">
            ELABORACION
          </Link>
          <Link href="#madera" className="nav-link">
            QUE MADERA USAMOS
          </Link>
          <Link href="#contacto" className="nav-link">
            CONTACTO
          </Link>
      </div>
      </nav>
    </header>
  );
}