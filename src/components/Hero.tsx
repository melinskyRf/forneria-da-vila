import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroPizza from "@/assets/hero-pizza.jpg";

const Hero = () => {
  const scrollToMenu = () => {
    const element = document.querySelector("#cardapio");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroPizza}
          alt="Pizza artesanal assada em forno a lenha"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-foreground/80" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 border border-primary/20 rounded-full hidden lg:block" />
      <div className="absolute bottom-40 left-10 w-20 h-20 border border-primary/20 rounded-full hidden lg:block" />

      <div className="relative z-10 container mx-auto px-4 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-background/90 text-sm font-medium">Vila Madalena • São Paulo</span>
          </motion.div>
          
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-background leading-[1.1] mb-6">
            Pizza artesanal com{" "}
            <span className="text-primary">fermentação natural</span>{" "}
            de 48h
          </h1>
          
          <p className="text-lg md:text-xl text-background/80 mb-10 leading-relaxed max-w-xl">
            Massa leve, bordas aeradas e ingredientes selecionados. Assamos em forno a lenha a 450°C por 90 segundos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="xl" onClick={scrollToMenu} className="group">
              Ver cardápio
              <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </Button>
            <Button 
              size="xl" 
              variant="outline" 
              className="bg-background/10 backdrop-blur-sm border-background/30 text-background hover:bg-background/20 hover:border-background/50" 
              asChild
            >
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                Pedir pelo WhatsApp
              </a>
            </Button>
          </div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-background/20"
          >
            <div>
              <p className="text-3xl font-display font-bold text-primary">16+</p>
              <p className="text-background/60 text-sm">anos de tradição</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-primary">4.8</p>
              <p className="text-background/60 text-sm">avaliação Google</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-primary">847</p>
              <p className="text-background/60 text-sm">clientes satisfeitos</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-background/50 text-xs uppercase tracking-wider">Role para ver mais</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-background/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
