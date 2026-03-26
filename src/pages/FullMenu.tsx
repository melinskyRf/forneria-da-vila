import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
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

const categories = [
  {
    title: "Entradas",
    items: [
      { name: "Bruschetta Clássica", price: "R$ 22", description: "Pão italiano tostado com tomate, manjericão e azeite" },
      { name: "Bolinho de Aipim", price: "R$ 28", description: "Croquete de aipim recheado com carne seca e catupiry" },
      { name: "Carpaccio", price: "R$ 38", description: "Fatias finas de filé mignon com rúcula, parmesão e molho mostarda" },
      { name: "Burrata", price: "R$ 42", description: "Burrata fresca com tomate cereja, manjericão e redução de balsâmico" },
      { name: "Tábua de Frios", price: "R$ 56", description: "Seleção de queijos e embutidos artesanais com geleia de pimenta" },
    ]
  },
  {
    title: "Pizzas Tradicionais",
    items: [
      { name: "Margherita", price: "R$ 42", description: "Molho de tomate San Marzano, mussarela de búfala, manjericão fresco", image: pizzaMussarela },
      { name: "Calabresa Artesanal", price: "R$ 46", description: "Calabresa defumada, cebola roxa caramelizada, pimenta calabresa", image: pizzaCalabresa },
      { name: "Portuguesa", price: "R$ 48", description: "Presunto, ovos de codorna, cebola, azeitonas e mussarela", image: pizzaPortuguesa },
      { name: "Napolitana", price: "R$ 44", description: "Tomate fatiado, mussarela, parmesão, azeitonas pretas e anchovas" },
      { name: "Pepperoni", price: "R$ 46", description: "Pepperoni americano, mussarela e orégano fresco" },
    ]
  },
  {
    title: "Pizzas Especiais",
    items: [
      { name: "Quattro Formaggi", price: "R$ 52", description: "Gorgonzola, provolone, parmesão 24 meses e mussarela de búfala", image: pizzaQuatroQueijos },
      { name: "Frango com Catupiry", price: "R$ 48", description: "Frango desfiado, catupiry original, milho e orégano", image: pizzaFrangoCatupiry },
      { name: "Bacon Crocante", price: "R$ 54", description: "Bacon artesanal, cebola crispy, mussarela e cheddar inglês", image: pizzaBacon },
      { name: "Parma com Rúcula", price: "R$ 56", description: "Presunto parma, rúcula, tomate cereja e lascas de parmesão" },
      { name: "Trufada", price: "R$ 62", description: "Mussarela de búfala, cogumelos frescos, azeite trufado e parmesão" },
    ]
  },
  {
    title: "Pizzas Doces",
    items: [
      { name: "Romeu e Julieta", price: "R$ 38", description: "Goiabada cascão e queijo minas artesanal" },
      { name: "Nutella com Morango", price: "R$ 42", description: "Creme de avelã, morangos frescos e açúcar de confeiteiro" },
      { name: "Banana Caramelizada", price: "R$ 36", description: "Banana, canela, açúcar mascavo e sorvete de creme" },
    ]
  },
  {
    title: "Bebidas",
    items: [
      { name: "Refrigerante Lata", price: "R$ 7", description: "Coca-Cola, Guaraná, Sprite" },
      { name: "Suco Natural", price: "R$ 12", description: "Laranja, limão, maracujá ou abacaxi" },
      { name: "Água Mineral", price: "R$ 5", description: "Com ou sem gás, 500ml" },
      { name: "Cerveja Artesanal", price: "R$ 18", description: "IPA, Pilsen ou Weiss — pergunte as opções do dia" },
      { name: "Vinho Taça", price: "R$ 24", description: "Tinto, branco ou rosé — carta completa no salão" },
      { name: "Chopp", price: "R$ 14", description: "Chopp claro ou escuro, 300ml" },
    ]
  },
  {
    title: "Sobremesas",
    items: [
      { name: "Tiramisù", price: "R$ 22", description: "Receita tradicional italiana com café espresso e mascarpone" },
      { name: "Petit Gâteau", price: "R$ 26", description: "Bolo quente de chocolate com centro cremoso e sorvete" },
      { name: "Cannoli Siciliano", price: "R$ 18", description: "Massa crocante recheada com ricota, chocolate e pistache" },
      { name: "Panna Cotta", price: "R$ 20", description: "Creme de baunilha com calda de frutas vermelhas" },
    ]
  },
];

const FullMenu = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao início
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mb-12"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Cardápio Completo
            </h1>
            <p className="text-muted-foreground text-lg">
              Pizzas individuais (~30cm), massa de fermentação natural de 48h, forno a lenha. 
              Preços podem variar. Consulte disponibilidade.
            </p>
          </motion.div>

          <div className="space-y-16 max-w-4xl">
            {categories.map((category, catIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.05 }}
              >
                <h2 className="font-display text-2xl font-bold text-foreground mb-6 pb-3 border-b border-border">
                  {category.title}
                </h2>

                <div className="space-y-4">
                  {category.items.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.03 }}
                      className="group flex gap-4 items-start p-4 rounded-xl hover:bg-secondary/40 transition-colors"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-semibold text-foreground">{item.name}</h3>
                          <span className="text-primary font-bold whitespace-nowrap">{item.price}</span>
                        </div>
                        <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 text-primary"
                        asChild
                      >
                        <a
                          href={`https://wa.me/5511999999999?text=Olá, quero pedir: ${item.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </a>
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-muted-foreground mb-4">
              Pronto pra pedir? Chama no WhatsApp que a gente cuida do resto.
            </p>
            <Button size="lg" asChild>
              <a href="https://wa.me/5511999999999?text=Olá, quero fazer um pedido!" target="_blank" rel="noopener noreferrer">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Pedir pelo WhatsApp
              </a>
            </Button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FullMenu;
