import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroPizza from "@/assets/hero-pizza.jpg";

const Hero = () => {
  const scrollToMenu = () => {
    document.querySelector("#cardapio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-end pb-20">
      <div className="absolute inset-0">
        <img src={heroPizza} alt="Pizza artesanal" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <p className="text-white/70 text-sm mb-3">Vila Madalena, São Paulo</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            Forneria da Vila
          </h1>
          <p className="text-lg text-white/80 mb-8 max-w-md">
            Massa de fermentação natural de 48h. Forno a lenha. Desde 2008.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              onClick={scrollToMenu}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Ver cardápio
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 bg-transparent"
              asChild
            >
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                Pedir pelo WhatsApp
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <ChevronDown className="w-5 h-5 text-white/30" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
