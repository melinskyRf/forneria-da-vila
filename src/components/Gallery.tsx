import { useState } from "react";
import { X } from "lucide-react";

import gallerySalao from "@/assets/gallery-salao.jpg";
import galleryForno from "@/assets/gallery-forno.jpg";
import galleryBar from "@/assets/gallery-bar.jpg";
import galleryPizza from "@/assets/gallery-pizza.jpg";
import galleryMesa from "@/assets/gallery-mesa.jpg";
import galleryTerraco from "@/assets/gallery-terraco.jpg";

const images = [
  { src: gallerySalao, alt: "Salão principal", caption: "Salão" },
  { src: galleryForno, alt: "Forno a lenha", caption: "Forno" },
  { src: galleryBar, alt: "Bar", caption: "Bar" },
  { src: galleryPizza, alt: "Pizza", caption: "Pizza" },
  { src: galleryMesa, alt: "Mesa", caption: "Mesa" },
  { src: galleryTerraco, alt: "Terraço", caption: "Terraço" },
];

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="galeria" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h2 className="font-display text-3xl font-bold text-foreground mb-2">O espaço</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-w-4xl">
          {images.map((img, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded cursor-pointer ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              onClick={() => setSelected(i)}
            >
              <div className={i === 0 ? "aspect-square" : "aspect-[4/3]"}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            onClick={() => setSelected(null)}
            className="absolute top-4 right-4 text-white/70 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={images[selected].src}
            alt={images[selected].alt}
            className="max-w-full max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
