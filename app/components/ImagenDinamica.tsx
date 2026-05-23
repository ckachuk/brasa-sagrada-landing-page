"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

type Props = {
  image: string;
  title: string;
  description: string;
};

export default function ImagenDinamica({image, title, description}: Props) {
  const { scrollY } = useScroll();

  // Movimiento vertical (parallax)
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  // Zoom suave
  const scale = useTransform(scrollY, [0, 500], [1, 1.2]);

  // Oscurecer un poco al bajar
  const opacity = useTransform(scrollY, [0, 300], [1, 0.6]);

  return (
    <section className="relative h-screen overflow-hidden">
      

      <motion.div
        style={{ y, scale, opacity }}
        className="absolute inset-0"
      >
        <Image
          src={image} // 👈 poné tu imagen
          alt="Madera"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

    
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex flex-col justify-center h-full px-6 max-w-6xl mx-auto text-white">
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          {title}
        </h1>

        <p className="mt-6 max-w-md text-lg text-gray-200">
          {description}
        </p>
      </div>
    </section>
  );
}