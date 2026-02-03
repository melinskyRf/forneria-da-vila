const Features = () => {
  return (
    <section className="py-16 bg-cream border-y border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 text-center">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🚀</span>
            <div className="text-left">
              <p className="font-display font-bold text-foreground">Entrega em 40min</p>
              <p className="text-sm text-muted-foreground">ou grátis</p>
            </div>
          </div>
          
          <div className="w-px h-12 bg-border hidden md:block" />
          
          <div className="flex items-center gap-3">
            <span className="text-3xl">🔥</span>
            <div className="text-left">
              <p className="font-display font-bold text-foreground">Forno a Lenha</p>
              <p className="text-sm text-muted-foreground">desde 1998</p>
            </div>
          </div>
          
          <div className="w-px h-12 bg-border hidden md:block" />
          
          <div className="flex items-center gap-3">
            <span className="text-3xl">⭐</span>
            <div className="text-left">
              <p className="font-display font-bold text-foreground">4.9 no iFood</p>
              <p className="text-sm text-muted-foreground">+2.000 avaliações</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
