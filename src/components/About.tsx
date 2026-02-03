import { Flame } from "lucide-react";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Nossa História
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Tradição e sabor há mais de <span className="text-primary">15 anos</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                A Pizzaria Forno nasceu do amor pela autêntica pizza italiana. Nosso fundador, Seu Giuseppe, trouxe da Itália os segredos do verdadeiro forno a lenha e a tradição de fazer massa artesanal todos os dias.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Hoje, mantemos viva essa tradição, selecionando os melhores ingredientes e preparando cada pizza com o mesmo cuidado e dedicação de sempre. Porque para nós, pizza é mais que comida — é paixão.
              </p>
              <div className="flex items-center gap-4 p-4 bg-secondary rounded-xl">
                <div className="w-12 h-12 rounded-full bg-gradient-warm flex items-center justify-center shadow-warm">
                  <Flame className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-bold text-foreground">Forno a Lenha Autêntico</p>
                  <p className="text-sm text-muted-foreground">Temperatura perfeita para a massa ideal</p>
                </div>
              </div>
            </div>
            <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="aspect-square rounded-2xl bg-gradient-warm p-1 shadow-elevated">
                <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                  <div className="text-center p-8">
                    <p className="font-display text-6xl font-bold text-primary mb-2">15+</p>
                    <p className="text-muted-foreground">anos de tradição</p>
                    <div className="my-6 border-t border-border" />
                    <p className="font-display text-4xl font-bold text-primary mb-2">50k+</p>
                    <p className="text-muted-foreground">pizzas entregues</p>
                    <div className="my-6 border-t border-border" />
                    <p className="font-display text-4xl font-bold text-primary mb-2">4.9</p>
                    <p className="text-muted-foreground">avaliação média</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
