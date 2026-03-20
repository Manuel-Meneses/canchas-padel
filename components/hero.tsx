"use client";

import { Button } from "@/components/ui/button";
import { Calendar, Star } from "lucide-react";
import Image from "next/image";

export function Hero() {
  const scrollToBooking = () => {
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Imagen de fondo */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-padel.jpg"
          alt="Cancha de padel profesional iluminada"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
        
        {/* Glow de Neón */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary/60 blur-sm" />
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        {/* 🔥 NUEVO: PRUEBA SOCIAL */}
        <div className="flex flex-col items-center justify-center gap-2 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex gap-1 text-yellow-400 drop-shadow-md">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <span className="text-sm sm:text-base font-medium text-zinc-200 drop-shadow-md">
            Excelente 4.9/5 en Google (Más de 200 reseñas)
          </span>
        </div>

        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium bg-primary/10 text-primary border border-primary/30 rounded-full neon-border">
          Club de Padel Premium
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6 text-balance">
          Jugá al Padel <span className="text-primary neon-glow-text">al Máximo Nivel</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
          Canchas profesionales, ambiente único y la mejor comunidad de padel. Reservá tu cancha en segundos.
        </p>

        <Button
          size="lg"
          onClick={scrollToBooking}
          className="group relative px-8 py-6 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 neon-glow transition-all duration-300 hover:scale-105"
        >
          <Calendar className="w-5 h-5 mr-2" />
          Ver Horarios Libres
          <span className="absolute inset-0 rounded-md bg-primary/20 blur-xl group-hover:bg-primary/30 transition-all duration-300" />
        </Button>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: "6", label: "Canchas" },
            { value: "+500", label: "Jugadores" },
            { value: "24/7", label: "Reservas" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary neon-glow-text">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}