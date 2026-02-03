import { Button } from "@/components/ui/button";

interface Pizza {
  name: string;
  price: string;
  description?: string;
}

interface MenuCategory {
  title: string;
  pizzas: Pizza[];
}

const menuData: MenuCategory[] = [
  {
    title: "Tradicionais",
    pizzas: [
      { name: "Calabresa", price: "R$ 39,90", description: "Calabresa fatiada, cebola e orégano" },
      { name: "Mussarela", price: "R$ 36,90", description: "Mussarela especial e orégano" },
      { name: "Portuguesa", price: "R$ 44,90", description: "Presunto, ovos, cebola, ervilha e mussarela" },
    ],
  },
  {
    title: "Especiais",
    pizzas: [
      { name: "Quatro Queijos", price: "R$ 46,90", description: "Mussarela, provolone, parmesão e gorgonzola" },
      { name: "Frango c/ Catupiry", price: "R$ 45,90", description: "Frango desfiado com catupiry cremoso" },
      { name: "Bacon Supreme", price: "R$ 47,90", description: "Bacon crocante, mussarela e cheddar" },
    ],
  },
];

const Menu = () => {
  return (
    <section id="cardapio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Nosso Cardápio
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Pizzas feitas com <span className="text-primary">amor</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Todas as nossas pizzas são preparadas na hora com ingredientes frescos e assadas em forno a lenha.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {menuData.map((category, categoryIndex) => (
            <div key={category.title} className="animate-fade-in" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
              <h3 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-warm rounded-full" />
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.pizzas.map((pizza) => (
                  <div
                    key={pizza.name}
                    className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                            {pizza.name}
                          </h4>
                          <div className="flex-1 border-b border-dashed border-border" />
                          <span className="font-bold text-primary text-lg">
                            {pizza.price}
                          </span>
                        </div>
                        {pizza.description && (
                          <p className="text-sm text-muted-foreground">
                            {pizza.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all" asChild>
                        <a
                          href={`https://wa.me/5511999999999?text=Olá! Gostaria de pedir uma pizza ${pizza.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Pedir agora
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
