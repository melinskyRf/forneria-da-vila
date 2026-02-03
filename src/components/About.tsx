const About = () => {
  return (
    <section id="sobre" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="grid md:grid-cols-5 gap-12 items-start">
            <div className="md:col-span-3">
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">
                Nossa história
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  A Forneria da Vila nasceu em 2008, quando o chef Ricardo Almeida decidiu trazer para São Paulo a técnica napolitana que aprendeu em um estágio de 6 meses na Associazione Verace Pizza Napoletana, em Nápoles.
                </p>
                <p>
                  Começamos com um pequeno espaço de 40m² na Vila Madalena e um forno a lenha construído por um mestre forneiro italiano. Hoje, continuamos no mesmo endereço, com o mesmo forno e o mesmo compromisso: fazer pizza de verdade.
                </p>
                <p>
                  Nossa massa leva apenas farinha italiana tipo 00, água, sal e fermento natural. Fermenta por no mínimo 48 horas e é assada a 450°C por 90 segundos. Simples assim.
                </p>
              </div>
            </div>
            
            <div className="md:col-span-2 space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-4xl font-display font-bold text-primary mb-1">16</p>
                <p className="text-muted-foreground text-sm">anos de história</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-4xl font-display font-bold text-primary mb-1">48h</p>
                <p className="text-muted-foreground text-sm">de fermentação da massa</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-4xl font-display font-bold text-primary mb-1">90s</p>
                <p className="text-muted-foreground text-sm">de forno a 450°C</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
