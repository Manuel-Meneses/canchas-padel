import { Card, CardContent } from "@/components/ui/card";
import { Grid3X3, Leaf, Wine } from "lucide-react";

const facilities = [
  {
    icon: Grid3X3,
    title: "Canchas de Blindex",
    description:
      "6 canchas con paredes de cristal templado de última generación. Visibilidad perfecta y máxima seguridad.",
  },
  {
    icon: Leaf,
    title: "Césped Sintético Pro",
    description:
      "Superficie de juego profesional certificada FIP. Ideal para rendimiento y cuidado de articulaciones.",
  },
  {
    icon: Wine,
    title: "Bar & Tercer Tiempo",
    description:
      "Espacio gourmet para después del partido. Bebidas frías, picadas y la mejor vista a las canchas.",
  },
];

export function Facilities() {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-primary/10 text-primary border border-primary/30 rounded-full">
            Instalaciones
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Todo lo que Necesitás para{" "}
            <span className="text-primary">Jugar como Pro</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Nuestras instalaciones están diseñadas para ofrecerte la mejor
            experiencia de padel
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <Card
              key={facility.title}
              className="group bg-card border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <facility.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">
                  {facility.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {facility.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
