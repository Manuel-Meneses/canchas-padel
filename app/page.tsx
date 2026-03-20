import { Hero } from "@/components/hero";
import { Facilities } from "@/components/facilities";
import { BookingSimulator } from "@/components/booking-simulator";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <Facilities />
      <BookingSimulator />
      <WhatsAppButton />
      
      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border bg-secondary/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </div>
              <span className="text-xl font-bold text-foreground">
                Padel<span className="text-primary">Club</span>
              </span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">
                Horarios
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Tarifas
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Contacto
              </a>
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
