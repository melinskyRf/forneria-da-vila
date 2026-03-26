const About = () => (
  <section id="sobre" className="py-20 bg-foreground text-background">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto items-start">
        <div>
          <h2 className="font-display text-3xl font-bold mb-6">Sobre a Forneria</h2>
          <div className="space-y-4 text-background/75 leading-relaxed text-[15px]">
            <p>
              Em 2008 o chef Ricardo Almeida voltou de 6 meses em Nápoles, onde aprendeu a técnica na Associazione Verace Pizza Napoletana. Abriu a Forneria da Vila com um forno a lenha feito por um forneiro italiano, no mesmo endereço da Vila Madalena onde estamos até hoje.
            </p>
            <p>
              A massa leva farinha tipo 00, água, sal e fermento natural. Fermenta 48 horas. Assa a 450°C em 90 segundos.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { v: "48h", l: "fermentação" },
            { v: "450°C", l: "forno a lenha" },
            { v: "90s", l: "de forno" },
            { v: "2008", l: "desde" },
          ].map((s) => (
            <div key={s.l} className="bg-background/5 border border-background/10 rounded-lg p-5 text-center">
              <p className="text-2xl font-display font-bold text-primary mb-0.5">{s.v}</p>
              <p className="text-background/50 text-xs">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
