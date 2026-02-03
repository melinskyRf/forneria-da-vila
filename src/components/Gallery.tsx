import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

import gallerySalao from "@/assets/gallery-salao.jpg";
import galleryForno from "@/assets/gallery-forno.jpg";
import galleryBar from "@/assets/gallery-bar.jpg";
import galleryPizza from "@/assets/gallery-pizza.jpg";
import galleryMesa from "@/assets/gallery-mesa.jpg";
import galleryTerraco from "@/assets/gallery-terraco.jpg";

const galleryImages = [
  {
    src: gallerySalao,
    alt: "Salão principal com mesas de madeira e tijolos aparentes",
    caption: "Salão principal"
  },
  {
    src: galleryForno,
    alt: "Forno a lenha tradicional com pizzaiolo trabalhando",
    caption: "Forno a lenha"
  },
  {
    src: galleryBar,
    alt: "Área do bar com drinks e vinhos",
    caption: "Bar"
  },
  {
    src: galleryPizza,
    alt: "Pizza margherita recém-saída do forno",
    caption: "Nossas pizzas"
  },
  {
    src: galleryMesa,
    alt: "Mesa reservada para jantar romântico",
    caption: "Mesa reservada"
  },
  {
    src: galleryTerraco,
    alt: "Terraço externo com iluminação noturna",
    caption: "Terraço"
  }
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="galeria" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-muted-foreground text-sm tracking-wide uppercase mb-2">
            Conheça nosso espaço
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Ambiente
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-5xl mx-auto">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-lg cursor-pointer group ${
                index === 0 ? "col-span-2 row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(index)}
            >
              <div className={`${index === 0 ? "aspect-square" : "aspect-[4/3]"}`}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-foreground/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-background text-sm font-medium">{image.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-background/80 hover:text-background transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={galleryImages[selectedImage].src}
            alt={galleryImages[selectedImage].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-background/90 text-sm font-medium">
            {galleryImages[selectedImage].caption}
          </p>
        </motion.div>
      )}
    </section>
  );
};

export default Gallery;
