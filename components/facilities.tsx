import { Card, CardContent } from "@/components/ui/card";
import { Grid3X3, Leaf, Wine } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const facilities = [
  {
    icon: Grid3X3,
    title: "Canchas Profesionales",
    description: "Paredes de cristal templado y visibilidad perfecta.",
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a631d1?auto=format&fit=crop&w=800&q=80" // Foto genérica de padel
  },
  {
    icon: Leaf,
    title: "Césped Sintético",
    description: "Superficie FIP para rendimiento y cuidado de articulaciones.",
    image: "https://images.unsplash.com/photo-1625534888062-88fde64a50d2?auto=format&fit=crop&w=800&q=80"
  },
  {
    icon: Wine,
    title: "Tercer Tiempo",
    description: "Bebidas frías, picadas y la mejor vista a las canchas.",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80"
  },
];

export function Facilities() {
  return (
    <section className="py-20 px-4 bg-secondary/30 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-primary/10 text-primary border border-primary/30 rounded-full">
            Nuestras Instalaciones
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Todo lo que Necesitás para <span className="text-primary">Jugar como Pro</span>
          </h2>
        </div>

        {/* 🔥 NUEVO: Carrusel con Fotos */}
        <Carousel className="w-full max-w-5xl mx-auto" opts={{ align: "start", loop: true }}>
          <CarouselContent className="-ml-4">
            {facilities.map((facility, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="bg-card border-border overflow-hidden h-full">
                  <div className="h-48 w-full relative">
                    <img src={facility.image} alt={facility.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 bg-background/80 backdrop-blur-md p-2 rounded-lg">
                      <facility.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-card-foreground mb-2">{facility.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{facility.description}</p>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious className="left-[-50px]" />
            <CarouselNext className="right-[-50px]" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}