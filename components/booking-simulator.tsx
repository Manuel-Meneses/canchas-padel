"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Clock, MapPin, Check } from "lucide-react";

const courts = [
  { id: 1, name: "Cancha 1" },
  { id: 2, name: "Cancha 2" },
  { id: 3, name: "Cancha 3" },
  { id: 4, name: "Cancha 4" },
  { id: 5, name: "Cancha 5" },
  { id: 6, name: "Cancha 6" },
];

const timeSlots = [
  { time: "18:00", available: true },
  { time: "19:30", available: true },
  { time: "21:00", available: false },
  { time: "22:30", available: true },
];

const days = [
  { date: "Mar 20", day: "Hoy", available: true },
  { date: "Mar 21", day: "Vie", available: true },
  { date: "Mar 22", day: "Sáb", available: true },
  { date: "Mar 23", day: "Dom", available: true },
  { date: "Mar 24", day: "Lun", available: true },
  { date: "Mar 25", day: "Mar", available: true },
  { date: "Mar 26", day: "Mié", available: true },
];

export function BookingSimulator() {
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedCourt, setSelectedCourt] = useState<number | null>(null);

  const handleWhatsAppRedirect = () => {
    const day = days[selectedDay];
    const message = encodeURIComponent(
      `Hola! Quiero reservar la ${courts.find((c) => c.id === selectedCourt)?.name} el ${day.date} a las ${selectedTime}hs.`
    );
    window.open(`https://wa.me/5491123456789?text=${message}`, "_blank");
  };

  return (
    <section id="booking" className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-primary/10 text-primary border border-primary/30 rounded-full neon-border">
            Reservas Online
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Reservá tu Cancha{" "}
            <span className="text-primary neon-glow-text">Hoy</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-pretty">
            Seleccioná el día, horario y cancha. Confirmá tu reserva por
            WhatsApp en segundos.
          </p>
        </div>

        <Card className="bg-card border-border overflow-hidden">
          <CardHeader className="border-b border-border bg-secondary/30">
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Clock className="w-5 h-5 text-primary" />
              Seleccioná tu Horario
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {/* Day selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-medium text-muted-foreground">
                  Día
                </h4>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="w-8 h-8"
                    onClick={() =>
                      setSelectedDay(Math.max(0, selectedDay - 1))
                    }
                    disabled={selectedDay === 0}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="w-8 h-8"
                    onClick={() =>
                      setSelectedDay(Math.min(days.length - 1, selectedDay + 1))
                    }
                    disabled={selectedDay === days.length - 1}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {days.map((day, index) => (
                  <button
                    key={day.date}
                    onClick={() => {
                      setSelectedDay(index);
                      setSelectedTime(null);
                      setSelectedCourt(null);
                    }}
                    className={`flex-shrink-0 px-4 py-3 rounded-lg border-2 transition-all duration-200 ${
                      selectedDay === index
                        ? "border-primary bg-primary/10 neon-border"
                        : "border-border bg-secondary/30 hover:border-primary/50"
                    }`}
                  >
                    <div
                      className={`text-xs font-medium ${selectedDay === index ? "text-primary" : "text-muted-foreground"}`}
                    >
                      {day.day}
                    </div>
                    <div
                      className={`text-sm font-semibold ${selectedDay === index ? "text-foreground" : "text-foreground"}`}
                    >
                      {day.date}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Time slots */}
            <div className="mb-8">
              <h4 className="text-sm font-medium text-muted-foreground mb-4">
                Horario
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.time}
                    onClick={() => {
                      if (slot.available) {
                        setSelectedTime(slot.time);
                        setSelectedCourt(null);
                      }
                    }}
                    disabled={!slot.available}
                    className={`relative px-4 py-4 rounded-lg border-2 font-semibold text-lg transition-all duration-200 ${
                      !slot.available
                        ? "border-border bg-secondary/20 text-muted-foreground cursor-not-allowed opacity-50"
                        : selectedTime === slot.time
                          ? "border-primary bg-primary text-primary-foreground neon-glow"
                          : "border-border bg-secondary/30 text-foreground hover:border-primary/50 hover:bg-secondary/50"
                    }`}
                  >
                    {slot.time}
                    {!slot.available && (
                      <span className="absolute -top-2 -right-2 px-2 py-0.5 text-xs bg-destructive text-destructive-foreground rounded-full">
                        Ocupado
                      </span>
                    )}
                    {selectedTime === slot.time && (
                      <Check className="absolute top-1 right-1 w-4 h-4" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Court selector */}
            {selectedTime && (
              <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Cancha
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {courts.map((court) => (
                    <button
                      key={court.id}
                      onClick={() => setSelectedCourt(court.id)}
                      className={`px-3 py-3 rounded-lg border-2 font-medium transition-all duration-200 ${
                        selectedCourt === court.id
                          ? "border-primary bg-primary text-primary-foreground neon-glow"
                          : "border-border bg-secondary/30 text-foreground hover:border-primary/50"
                      }`}
                    >
                      {court.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Confirm button */}
            {selectedTime && selectedCourt && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Tu reserva:</span>
                    <span className="font-semibold text-foreground">
                      {days[selectedDay].date} • {selectedTime}hs •{" "}
                      {courts.find((c) => c.id === selectedCourt)?.name}
                    </span>
                  </div>
                </div>
                <Button
                  onClick={handleWhatsAppRedirect}
                  className="w-full py-6 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 neon-glow transition-all duration-300"
                >
                  <svg
                    className="w-6 h-6 mr-2"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Confirmar por WhatsApp
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
