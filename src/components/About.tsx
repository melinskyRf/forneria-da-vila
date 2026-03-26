import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-background mb-6">
                Desde 2008 na Vila Madalena
              </h2>
              
              <div className="space-y-4 text-background/75 leading-relaxed">
                <p>
                  O chef Ricardo Almeida aprendeu a técnica napolitana durante 6 meses em Nápoles, na Associazione Verace Pizza Napoletana. Voltou pra São Paulo em 2008 e abriu a Forneria da Vila com um forno a lenha feito por um mestre forneiro italiano.
                </p>
                <p>
                  A massa leva farinha tipo 00, água, sal e fermento natural. Fermenta por 48 horas e assa a 450°C por 90 segundos. Continuamos no mesmo endereço, com o mesmo forno.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "48h", label: "fermentação" },
                { value: "450°C", label: "forno a lenha" },
                { value: "90s", label: "de forno" },
                { value: "16+", label: "anos" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-background/5 border border-background/10 rounded-xl p-6 text-center"
                >
                  <p className="text-3xl font-display font-bold text-primary mb-1">{stat.value}</p>
                  <p className="text-background/50 text-sm">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
