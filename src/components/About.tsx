import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm text-muted-foreground uppercase tracking-widest mb-4">
                Nossa História
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                Tradição italiana desde 1998
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  A Pizzaria Forno nasceu do sonho de trazer a autêntica pizza napolitana para São Paulo. Nosso fundador trouxe da Itália não apenas receitas, mas uma filosofia: ingredientes simples, preparados com excelência.
                </p>
                <p>
                  Hoje, após mais de duas décadas, mantemos o mesmo compromisso. Massa fermentada por 48 horas, molho de tomates San Marzano, mussarela de búfala fresca. Cada pizza é uma experiência.
                </p>
              </div>
            </motion.div>
            
            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "25+", label: "anos de tradição" },
                { value: "50k+", label: "pizzas entregues" },
                { value: "4.9", label: "nota no iFood" },
                { value: "40min", label: "entrega média" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  <p className="font-display text-3xl font-bold text-primary mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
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
