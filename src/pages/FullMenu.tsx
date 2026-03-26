import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import pizzaCalabresa from "@/assets/pizza-calabresa.jpg";
import pizzaMussarela from "@/assets/pizza-mussarela.jpg";
import pizzaPortuguesa from "@/assets/pizza-portuguesa.jpg";
import pizzaQuatroQueijos from "@/assets/pizza-quatro-queijos.jpg";
import pizzaFrangoCatupiry from "@/assets/pizza-frango-catupiry.jpg";
import pizzaBacon from "@/assets/pizza-bacon.jpg";

interface MenuItem {
  name: string;
  price: string;
  description: string;
  image?: string;
}

interface Category {
  title: string;
  items: MenuItem[];
}

const categories: Category[] = [
  {
    title: "Entradas",
    items: [
      { name: "Bruschetta", price: "R$ 22", description: "Pão italiano, tomate, manjericão, azeite" },
      { name: "Bolinho de Aipim", price: "R$ 28", description: "Aipim com carne seca e catupiry" },
      { name: "Carpaccio", price: "R$ 38", description: "Filé mignon, rúcula, parmesão, mostarda" },
      { name: "Burrata", price: "R$ 42", description: "Burrata fresca, tomate cereja, balsâmico" },
      { name: "Tábua de Frios", price: "R$ 56", description: "Queijos e embutidos artesanais" },
    ]
  },
  {
    title: "Pizzas Tradicionais",
    items: [
      { name: "Margherita", price: "R$ 42", description: "Molho San Marzano, búfala, manjericão", image: pizzaMussarela },
      { name: "Calabresa Artesanal", price: "R$ 46", description: "Calabresa defumada, cebola roxa", image: pizzaCalabresa },
      { name: "Portuguesa", price: "R$ 48", description: "Presunto, ovos de codorna, cebola, azeitonas", image: pizzaPortuguesa },
      { name: "Napolitana", price: "R$ 44", description: "Tomate, mussarela, parmesão, anchovas" },
      { name: "Pepperoni", price: "R$ 46", description: "Pepperoni, mussarela, orégano" },
    ]
  },
  {
    title: "Pizzas Especiais",
    items: [
      { name: "Quattro Formaggi", price: "R$ 52", description: "Gorgonzola, provolone, parmesão, búfala", image: pizzaQuatroQueijos },
      { name: "Frango c/ Catupiry", price: "R$ 48", description: "Frango desfiado, catupiry, milho", image: pizzaFrangoCatupiry },
      { name: "Bacon Crocante", price: "R$ 54", description: "Bacon artesanal, cebola crispy, cheddar", image: pizzaBacon },
      { name: "Parma com Rúcula", price: "R$ 56", description: "Presunto parma, rúcula, tomate cereja" },
      { name: "Trufada", price: "R$ 62", description: "Búfala, cogumelos, azeite trufado" },
    ]
  },
  {
    title: "Pizzas Doces",
    items: [
      { name: "Romeu e Julieta", price: "R$ 38", description: "Goiabada cascão e queijo minas" },
      { name: "Nutella c/ Morango", price: "R$ 42", description: "Creme de avelã e morangos frescos" },
      { name: "Banana Caramelizada", price: "R$ 36", description: "Banana, canela, açúcar mascavo" },
    ]
  },
  {
    title: "Bebidas",
    items: [
      { name: "Refrigerante Lata", price: "R$ 7", description: "Coca-Cola, Guaraná, Sprite" },
      { name: "Suco Natural", price: "R$ 12", description: "Laranja, limão, maracujá, abacaxi" },
      { name: "Água Mineral", price: "R$ 5", description: "Com ou sem gás, 500ml" },
      { name: "Cerveja Artesanal", price: "R$ 18", description: "IPA, Pilsen ou Weiss" },
      { name: "Vinho Taça", price: "R$ 24", description: "Tinto, branco ou rosé" },
      { name: "Chopp", price: "R$ 14", description: "Claro ou escuro, 300ml" },
    ]
  },
  {
    title: "Sobremesas",
    items: [
      { name: "Tiramisù", price: "R$ 22", description: "Receita italiana, café espresso, mascarpone" },
      { name: "Petit Gâteau", price: "R$ 26", description: "Bolo de chocolate com sorvete" },
      { name: "Cannoli", price: "R$ 18", description: "Massa crocante, ricota, chocolate, pistache" },
      { name: "Panna Cotta", price: "R$ 20", description: "Creme de baunilha, calda de frutas" },
    ]
  },
];

const FullMenu = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>

        <div className="mb-10">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">Cardápio Completo</h1>
          <p className="text-muted-foreground">Pizzas individuais (~30cm). Fermentação natural 48h, forno a lenha.</p>
        </div>

        <div className="space-y-12 max-w-3xl">
          {categories.map((cat) => (
            <div key={cat.title}>
              <h2 className="font-display text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">
                {cat.title}
              </h2>
              <div className="space-y-1">
                {cat.items.map((item) => (
                  <div key={item.name} className="group flex gap-3 items-center p-3 rounded-md hover:bg-secondary/50 transition-colors">
                    {item.image && (
                      <img src={item.image} alt={item.name} className="w-14 h-14 rounded object-cover flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-medium text-foreground text-sm">{item.name}</span>
                        <span className="text-primary font-semibold text-sm">{item.price}</span>
                      </div>
                      <p className="text-muted-foreground text-xs">{item.description}</p>
                    </div>
                    <a
                      href={`https://wa.me/5511999999999?text=Quero pedir: ${item.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-primary"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Button asChild>
            <a href="https://wa.me/5511999999999?text=Olá, quero fazer um pedido!" target="_blank" rel="noopener noreferrer">
              <ShoppingBag className="w-4 h-4 mr-2" /> Pedir pelo WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default FullMenu;
