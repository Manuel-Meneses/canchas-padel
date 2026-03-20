import { Hero } from "@/components/hero";
import { Facilities } from "@/components/facilities";
import { InteractiveBooking } from "@/components/interactive-booking";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <Facilities />
      
      <InteractiveBooking />

      {/* 🔥 NUEVA SECCIÓN: FAQ Y MAPA */}
      <section className="py-20 px-4 bg-secondary/10 border-t border-border/50">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          
          {/* FAQ */}
          <div>
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-2 block">Dudas Comunes</span>
            <h2 className="text-3xl font-bold text-foreground mb-6">Preguntas Frecuentes</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-border">
                <AccordionTrigger className="text-left font-medium">¿Alquilan paletas y pelotitas?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Sí, contamos con alquiler de paletas de primera línea y venta de tubos de pelotas nuevos directamente en la recepción del club.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-border">
                <AccordionTrigger className="text-left font-medium">¿Tienen estacionamiento privado?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Tenemos estacionamiento exclusivo, gratuito y con cámaras de seguridad para todos los clientes frente al complejo.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-border">
                <AccordionTrigger className="text-left font-medium">¿Hay vestuarios con duchas?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Por supuesto. Contamos con vestuarios amplios, lockers y duchas con agua caliente, perfectos si venís a jugar antes o después del trabajo.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="border-border">
                <AccordionTrigger className="text-left font-medium">¿Con cuánto tiempo de anticipación puedo cancelar?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Podés cancelar o reprogramar tu turno sin perder la seña hasta 24 horas antes del horario reservado.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* MAPA */}
          <div className="h-full flex flex-col">
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-2 block">Ubicación</span>
            <h2 className="text-3xl font-bold text-foreground mb-6">Cómo Llegar</h2>
            <div className="rounded-xl overflow-hidden border-2 border-border shadow-lg h-[350px] relative w-full neon-border">
              {/* iframe de Google Maps - Centrado en Córdoba capital */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108992.51522851139!2d-64.26442942468301!3d-31.399377038167388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432985f478f5b69%3A0xb0a24f9a5366b092!2zQ8OzcmRvYmE!5e0!3m2!1ses-419!2sar!4v1710960000000!5m2!1ses-419!2sar" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>

        </div>
      </section>

      <WhatsAppButton />
      
      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <span className="text-xl font-bold text-foreground">
                Padel<span className="text-primary">Club</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 PadelClub. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}