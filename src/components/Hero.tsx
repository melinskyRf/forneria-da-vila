import { Button } from "@/components/ui/button";
import heroPizza from "@/assets/hero-pizza.jpg";

const Hero = () => {
  const scrollToMenu = () => {
    const element = document.querySelector("#cardapio");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroPizza}
          alt="Pizza artesanal"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6 backdrop-blur-sm animate-fade-in">
            🔥 Forno a lenha tradicional
          </span>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            A melhor pizza da sua região, entregue{" "}
            <span className="text-cheese">quentinha</span> na sua casa.
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Forno a lenha, ingredientes selecionados e entrega rápida.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Button
              variant="hero"
              size="xl"
              onClick={scrollToMenu}
            >
              🍕 Ver Cardápio
            </Button>
            <Button variant="whatsapp" size="xl" asChild>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
              >
                📲 Pedir no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
