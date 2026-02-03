import { Button } from "@/components/ui/button";
import heroPizza from "@/assets/hero-pizza.jpg";

const Hero = () => {
  const scrollToMenu = () => {
    const element = document.querySelector("#cardapio");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center">
      <div className="absolute inset-0">
        <img
          src={heroPizza}
          alt="Pizza artesanal assada em forno a lenha"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-24">
        <div className="max-w-xl">
          <p className="text-white/70 text-sm tracking-wide mb-4">
            VILA MADALENA • SÃO PAULO
          </p>
          
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Pizza artesanal com fermentação natural de 48h
          </h1>
          
          <p className="text-lg text-white/80 mb-8 leading-relaxed">
            Massa leve, bordas aeradas e ingredientes selecionados. Assamos em forno a lenha a 450°C por 90 segundos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button size="lg" onClick={scrollToMenu}>
              Ver cardápio
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20" asChild>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                Pedir pelo WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
