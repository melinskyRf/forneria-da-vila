import { MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contato" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Contato
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Venha nos visitar ou peça delivery!
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6 animate-fade-in">
            <div className="bg-card rounded-xl p-6 shadow-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Endereço</h3>
                <p className="text-muted-foreground">
                  Rua das Pizzas, 123 - Centro<br />
                  São Paulo - SP, 01234-567
                </p>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">WhatsApp</h3>
                <p className="text-muted-foreground mb-3">(11) 99999-9999</p>
                <Button variant="whatsapp" size="sm" asChild>
                  <a
                    href="https://wa.me/5511999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chamar no WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-fire/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-fire" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Horário de Funcionamento</h3>
                <p className="text-muted-foreground">
                  Terça a Domingo<br />
                  18:00 às 23:00
                </p>
              </div>
            </div>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="rounded-2xl overflow-hidden shadow-elevated h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975884730766!2d-46.65429682394941!3d-23.56139466189179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1706900000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Pizzaria Forno"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
