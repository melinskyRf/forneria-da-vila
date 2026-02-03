import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">
                Visite-nos
              </h2>
              
              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="font-medium text-foreground mb-1">Endereço</h3>
                  <p className="text-muted-foreground">
                    Rua Harmonia, 234 - Vila Madalena<br />
                    São Paulo - SP, 05435-000
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-foreground mb-1">Horário de funcionamento</h3>
                  <p className="text-muted-foreground">
                    Terça a Quinta: 18h às 23h<br />
                    Sexta e Sábado: 18h às 00h<br />
                    Domingo: 18h às 22h<br />
                    <span className="text-sm">Segunda: fechado</span>
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-foreground mb-1">Contato</h3>
                  <p className="text-muted-foreground mb-3">
                    WhatsApp: (11) 99999-9999<br />
                    Instagram: @forneriadavila
                  </p>
                  <Button asChild>
                    <a
                      href="https://wa.me/5511999999999"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Fazer pedido
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden border border-border h-[400px]">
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
      </div>
    </section>
  );
};

export default Contact;
