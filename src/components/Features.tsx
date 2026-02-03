import { motion } from "framer-motion";

const Features = () => {
  const features = [
    { emoji: "🚀", title: "Entrega em 40min", subtitle: "ou grátis" },
    { emoji: "🔥", title: "Forno a Lenha", subtitle: "desde 1998" },
    { emoji: "⭐", title: "4.9 no iFood", subtitle: "+2.000 avaliações" },
  ];

  return (
    <section className="py-8 bg-background border-y border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {features.map((feature, index) => (
            <motion.div 
              key={feature.title}
              className="flex items-center gap-3"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <span className="text-2xl">{feature.emoji}</span>
              <div className="text-left">
                <p className="font-medium text-foreground text-sm">{feature.title}</p>
                <p className="text-xs text-muted-foreground">{feature.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
