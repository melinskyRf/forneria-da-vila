import { Rocket, Flame, Award } from "lucide-react";

const features = [
  {
    icon: Rocket,
    title: "Entrega Rápida",
    description: "Sua pizza chega quentinha em até 40 minutos.",
  },
  {
    icon: Flame,
    title: "Forno a Lenha",
    description: "Sabor autêntico com massa artesanal assada na hora.",
  },
  {
    icon: Award,
    title: "Ingredientes Premium",
    description: "Selecionamos os melhores queijos e ingredientes.",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card rounded-2xl p-8 text-center shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-warm flex items-center justify-center shadow-warm">
                <feature.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
