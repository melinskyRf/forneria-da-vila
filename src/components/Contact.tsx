import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Instagram, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <section id="contato" className="py-24 bg-secondary/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Localização</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
            Visite-nos
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Info Cards */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Address Card */}
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Endereço</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Rua Harmonia, 234<br />
                      Vila Madalena - São Paulo<br />
                      CEP: 05435-000
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Horário</h3>
                    <div className="text-muted-foreground text-sm space-y-1">
                      <p className="flex justify-between"><span>Terça a Quinta</span><span className="font-medium text-foreground">18h - 23h</span></p>
                      <p className="flex justify-between"><span>Sexta e Sábado</span><span className="font-medium text-foreground">18h - 00h</span></p>
                      <p className="flex justify-between"><span>Domingo</span><span className="font-medium text-foreground">18h - 22h</span></p>
                      <p className="text-muted-foreground/70 pt-1">Segunda: fechado</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-3">Contato</h3>
                    <div className="space-y-2">
                      <a 
                        href="https://wa.me/5511999999999" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        (11) 99999-9999
                      </a>
                      <a 
                        href="https://instagram.com/forneriadavila" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Instagram className="w-4 h-4" />
                        @forneriadavila
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <Button size="xl" className="w-full" asChild>
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Fazer pedido pelo WhatsApp
                </a>
              </Button>
            </motion.div>

            {/* Map */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3 rounded-2xl overflow-hidden shadow-elevated border border-border/50 h-[500px]"
            >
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
