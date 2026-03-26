import { Clock, Flame, Truck } from "lucide-react";

const features = [
  { icon: Flame, text: "Forno a lenha" },
  { icon: Clock, text: "Delivery em ~45min" },
  { icon: Truck, text: "Frete grátis acima de R$80" },
];

const Features = () => (
  <section className="py-5 bg-primary text-primary-foreground">
    <div className="container mx-auto px-4">
      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-sm">
        {features.map((f) => (
          <div key={f.text} className="flex items-center gap-2">
            <f.icon className="w-4 h-4 opacity-80" />
            <span>{f.text}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
