"use client";

export default function Contacto() {
  return (
    <section
      id="contacto"
      className="bg-black text-white py-20 px-6 scroll-mt-24" 
    >
      <div className="max-w-4xl mx-auto">

        {/* Título */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Contacto</h2>
          <p className="text-gray-400 mt-2">
            Consultanos por precios, envíos y disponibilidad
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* FORMULARIO */}
          <form
            action="https://formspree.io/f/xykbqzww"
            method="POST"
            className="flex flex-col gap-4"
          >
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              required
              className="p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:border-primary"
            />

            <input
              type="email"
              name="email"
              placeholder="Tu email"
              required
              className="p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:border-primary"
            />

            <textarea
              name="mensaje"
              placeholder="Mensaje"
              rows={5}
              required
              className="p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:border-primary"
            />

            <button
              type="submit"
              className="bg-primary text-black py-3 rounded-lg font-semibold hover:scale-105 transition"
            >
              Enviar mensaje
            </button>
            <input type="hidden" name="_next" value="https://tusitio.com/gracias" />
          </form>

          {/* INFO CONTACTO */}
          <div className="flex flex-col justify-center gap-6">

            <div>
              <h3 className="text-xl font-semibold">Teléfono</h3>
              <a
                href="tel:+5493731000000"
                className="text-gray-300 hover:text-primary"
              >
                +54 9 3731 00-0000
              </a>
            </div>

            <div>
              <h3 className="text-xl font-semibold">Email</h3>
              <a
                href="mailto:brasasagradachaco@gmail.com"
                className="text-gray-300 hover:text-primary"
              >
                brasasagradachaco@gmail.com
              </a>
            </div>

            <div>
              <h3 className="text-xl font-semibold">WhatsApp</h3>
              <a
                href="https://wa.me/5493731000000?text=Hola%20quiero%20consultar%20por%20carbón"
                target="_blank"
                className="text-green-400 hover:underline"
              >
                Escribinos directamente
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}