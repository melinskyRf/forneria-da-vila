import { motion } from "framer-motion";

const stats = [
  { value: "16", label: "anos de história", suffix: "+" },
  { value: "48", label: "horas de fermentação", suffix: "h" },
  { value: "90", label: "segundos no forno", suffix: "s" },
  { value: "450", label: "graus de temperatura", suffix: "°C" },
];

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-foreground relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-40 h-40 border border-primary/10 rounded-full" />
      <div className="absolute bottom-20 right-10 w-60 h-60 border border-primary/10 rounded-full" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Nossa história</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-background mt-2 mb-8">
                Tradição italiana desde 2008
              </h2>
              
              <div className="space-y-6 text-background/80 leading-relaxed">
                <p>
                  A Forneria da Vila nasceu em 2008, quando o chef Ricardo Almeida decidiu trazer para São Paulo a técnica napolitana que aprendeu em um estágio de 6 meses na <strong className="text-primary">Associazione Verace Pizza Napoletana</strong>, em Nápoles.
                </p>
                <p>
                  Começamos com um pequeno espaço de 40m² na Vila Madalena e um forno a lenha construído por um mestre forneiro italiano. Hoje, continuamos no mesmo endereço, com o mesmo forno e o mesmo compromisso: <strong className="text-background">fazer pizza de verdade</strong>.
                </p>
                <p>
                  Nossa massa leva apenas farinha italiana tipo 00, água, sal e fermento natural. Fermenta por no mínimo 48 horas e é assada a 450°C por 90 segundos. Simples assim.
                </p>
              </div>
            </motion.div>
            
            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="bg-background/5 backdrop-blur-sm border border-background/10 rounded-2xl p-8 text-center hover:bg-background/10 transition-colors"
                >
                  <p className="text-5xl font-display font-bold text-primary mb-2">
                    {stat.value}<span className="text-3xl">{stat.suffix}</span>
                  </p>
                  <p className="text-background/60 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
