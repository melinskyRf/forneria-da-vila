import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";

const Contact = () => (
  <section id="contato" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <div className="mb-10">
        <h2 className="font-display text-3xl font-bold text-foreground mb-2">Onde estamos</h2>
      </div>

      <div className="grid lg:grid-cols-5 gap-6 max-w-5xl">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-card rounded-lg p-5 border border-border">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">Endereço</p>
                Rua Harmonia, 234<br />Vila Madalena, São Paulo
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-5 border border-border">
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-foreground mb-1">Horário</p>
                <div className="text-muted-foreground space-y-0.5">
                  <p>Ter a Qui — 18h às 23h</p>
                  <p>Sex e Sáb — 18h à 00h</p>
                  <p>Dom — 18h às 22h</p>
                  <p className="text-muted-foreground/60">Seg: fechado</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-5 border border-border">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-foreground mb-1">Contato</p>
                <a href="https://wa.me/5511999999999" className="text-muted-foreground hover:text-foreground transition-colors">
                  (11) 99999-9999
                </a>
              </div>
            </div>
          </div>

          <Button className="w-full" asChild>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4 mr-2" />
              Pedir pelo WhatsApp
            </a>
          </Button>
        </div>

        <div className="lg:col-span-3 rounded-lg overflow-hidden border border-border h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975884730766!2d-46.65429682394941!3d-23.56139466189179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1706900000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização Forneria da Vila"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
