const Features = () => {
  return (
    <section className="py-6 bg-foreground">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-4 text-sm text-background/70">
          <span>Delivery em até 45min</span>
          <span className="hidden md:inline">•</span>
          <span>Forno a lenha desde 2008</span>
          <span className="hidden md:inline">•</span>
          <span>4.8 no Google (847 avaliações)</span>
        </div>
      </div>
    </section>
  );
};

export default Features;
