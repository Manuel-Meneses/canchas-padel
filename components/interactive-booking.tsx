"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Clock, MapPin, Check } from "lucide-react";

// ==========================================
// 🚨 ACÁ PEGÁS TU LINK CSV DE GOOGLE SHEETS
// ==========================================
const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTx40pM-bkYBQ7klk-Ioux9uU1lFriTffoy1oFzIbe8zo7wHmdnBWaHarMgoSr9iu8izrbBj6QKUuoS/pub?gid=0&single=true&output=csv";

type Cancha = { id: number; name: string; estado: string };
type Turno = { fecha: string; horario: string; canchas: Cancha[] };

// --- EL CEREBRO DE LAS FECHAS ---
// Esta función lee "20/03" del Excel y lo convierte en { day: "Hoy", date: "Mar 20" }
const formatDayInfo = (dateStr: string) => {
  if (!dateStr) return { day: "Día", date: dateStr };
  
  let dateObj: Date | null = null;
  
  // Si viene en formato DD/MM o DD/MM/YYYY
  if (dateStr.includes('/')) {
    const [d, m, y] = dateStr.split('/');
    const year = y ? parseInt(y, 10) : new Date().getFullYear();
    const finalYear = year < 100 ? 2000 + year : year;
    dateObj = new Date(finalYear, parseInt(m, 10) - 1, parseInt(d, 10));
  } else {
    dateObj = new Date(dateStr);
  }

  if (isNaN(dateObj.getTime())) return { day: "Día", date: dateStr };

  const hoy = new Date();
  hoy.setHours(0,0,0,0);
  const target = new Date(dateObj);
  target.setHours(0,0,0,0);

  const diffTime = target.getTime() - hoy.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  const diasSemana = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  let dayName = "";
  if (diffDays === 0) dayName = "Hoy";
  else if (diffDays === 1) dayName = "Mañ";
  else dayName = diasSemana[target.getDay()];

  const dateName = `${meses[target.getMonth()]} ${target.getDate()}`;

  return { day: dayName, date: dateName };
};


export function InteractiveBooking() {
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [diasDisponibles, setDiasDisponibles] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedCourt, setSelectedCourt] = useState<number | null>(null);

  useEffect(() => {
    const fetchTurnos = async () => {
      try {
        setLoading(true);
        const res = await fetch(GOOGLE_SHEET_CSV_URL, { cache: 'no-store' });
        const data = await res.text();
        
        const filas = data.split('\n').slice(1);
        
        const turnosProcesados: Turno[] = filas.map(fila => {
          const [fecha, horario, c1, c2, c3, c4, c5, c6] = fila.split(',');
          return {
            fecha: fecha?.trim(),
            horario: horario?.trim(),
            canchas: [
              { id: 1, name: "Cancha 1", estado: c1?.trim().toLowerCase() || "ocupado" },
              { id: 2, name: "Cancha 2", estado: c2?.trim().toLowerCase() || "ocupado" },
              { id: 3, name: "Cancha 3", estado: c3?.trim().toLowerCase() || "ocupado" },
              { id: 4, name: "Cancha 4", estado: c4?.trim().toLowerCase() || "ocupado" },
              { id: 5, name: "Cancha 5", estado: c5?.trim().toLowerCase() || "ocupado" },
              { id: 6, name: "Cancha 6", estado: c6?.trim().toLowerCase() || "ocupado" },
            ]
          };
        }).filter(t => t.fecha && t.horario);

        setTurnos(turnosProcesados);

        const diasUnicos = Array.from(new Set(turnosProcesados.map(t => t.fecha)));
        setDiasDisponibles(diasUnicos);
        
        if (diasUnicos.length > 0) {
          setSelectedDay(diasUnicos[0]);
        }

      } catch (err) {
        console.error("Error leyendo Excel:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTurnos();
  }, []);

  const turnosDelDia = turnos.filter(t => t.fecha === selectedDay);
  const turnoSeleccionadoData = turnosDelDia.find(t => t.horario === selectedTime);

  const handleWhatsAppRedirect = () => {
    if (!selectedDay || !selectedTime || !selectedCourt) return;
    const nombreCancha = turnoSeleccionadoData?.canchas.find(c => c.id === selectedCourt)?.name;
    const { date } = formatDayInfo(selectedDay);
    
    const message = encodeURIComponent(
      `¡Hola! 👋 Quiero reservar la ${nombreCancha} el día ${date} a las ${selectedTime}hs.`
    );
    window.open(`https://wa.me/5493510000000?text=${message}`, "_blank");
  };

  return (
    <section id="booking" className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-primary/10 text-primary border border-primary/30 rounded-full neon-border">
            Reservas Online
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Reservá tu Cancha <span className="text-primary neon-glow-text">Hoy</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-pretty">
            Seleccioná el día, horario y cancha. Confirmá tu reserva por WhatsApp en segundos.
          </p>
        </div>

        <Card className="bg-card border-border overflow-hidden">
          <CardHeader className="border-b border-border bg-secondary/30">
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Clock className="w-5 h-5 text-primary" />
              Seleccioná tu Horario {loading && <span className="text-xs text-primary animate-pulse ml-2">(Sincronizando Excel...)</span>}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            
            {/* 1. SELECTOR DE DÍAS (CON DISEÑO ORIGINAL) */}
            <div className="mb-8">
              <h4 className="text-sm font-medium text-muted-foreground mb-4">Día</h4>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {diasDisponibles.map((diaStr) => {
                  const { day, date } = formatDayInfo(diaStr);

                  return (
                    <button
                      key={diaStr}
                      onClick={() => {
                        setSelectedDay(diaStr);
                        setSelectedTime(null);
                        setSelectedCourt(null);
                      }}
                      className={`flex-shrink-0 px-4 py-3 rounded-lg border-2 transition-all duration-200 ${
                        selectedDay === diaStr
                          ? "border-primary bg-primary/10 neon-border"
                          : "border-border bg-secondary/30 hover:border-primary/50"
                      }`}
                    >
                      <div className={`text-xs font-medium ${selectedDay === diaStr ? "text-primary" : "text-muted-foreground"}`}>
                        {day}
                      </div>
                      <div className={`text-sm font-semibold ${selectedDay === diaStr ? "text-foreground" : "text-foreground"}`}>
                        {date}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>


            {/* 2. SELECTOR DE HORARIOS */}
            {selectedDay && (
              <div className="mb-8">
                <h4 className="text-sm font-medium text-muted-foreground mb-4">Horario</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {turnosDelDia.map((turno) => {
                    // 🔥 NUEVO: Contamos cuántas canchas quedan
                    const canchasLibres = turno.canchas.filter(c => c.estado === "libre").length;
                    const isAvailable = canchasLibres > 0;

                    return (
                      <button
                        key={turno.horario}
                        onClick={() => {
                          if (isAvailable) {
                            setSelectedTime(turno.horario);
                            setSelectedCourt(null);
                          }
                        }}
                        disabled={!isAvailable}
                        className={`relative px-4 py-4 rounded-lg border-2 font-semibold text-lg transition-all duration-200 ${
                          !isAvailable
                            ? "border-border bg-secondary/20 text-muted-foreground cursor-not-allowed opacity-50"
                            : selectedTime === turno.horario
                              ? "border-primary bg-primary text-primary-foreground neon-glow"
                              : "border-border bg-secondary/30 text-foreground hover:border-primary/50 hover:bg-secondary/50"
                        }`}
                      >
                        {turno.horario}
                        
                        {/* Etiqueta de Ocupado */}
                        {!isAvailable && (
                          <span className="absolute -top-2 -right-2 px-2 py-0.5 text-[10px] uppercase font-bold bg-destructive text-destructive-foreground rounded-full shadow-lg">
                            Ocupado
                          </span>
                        )}
                        
                        {/* 🔥 NUEVO: Etiqueta de Fuego (FOMO) si queda solo 1 */}
                        {isAvailable && canchasLibres === 1 && selectedTime !== turno.horario && (
                          <span className="absolute -top-2 -right-2 px-2 py-0.5 text-[10px] uppercase font-bold bg-orange-500 text-white rounded-full shadow-lg animate-pulse">
                            🔥 Última
                          </span>
                        )}

                        {selectedTime === turno.horario && (
                          <Check className="absolute top-1 right-1 w-4 h-4" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. SELECTOR DE CANCHAS */}
            {selectedTime && turnoSeleccionadoData && (
              <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Canchas Libres
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {turnoSeleccionadoData.canchas.map((cancha) => {
                    const isCanchaLibre = cancha.estado === "libre";
                    if (!isCanchaLibre) return null;

                    return (
                      <button
                        key={cancha.id}
                        onClick={() => setSelectedCourt(cancha.id)}
                        className={`px-3 py-3 rounded-lg border-2 font-medium transition-all duration-200 ${
                          selectedCourt === cancha.id
                            ? "border-primary bg-primary text-primary-foreground neon-glow"
                            : "border-border bg-secondary/30 text-foreground hover:border-primary/50"
                        }`}
                      >
                        {cancha.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. BOTÓN DE CONFIRMACIÓN */}
            {selectedTime && selectedCourt && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Tu reserva:</span>
                    <span className="font-semibold text-foreground">
                      {formatDayInfo(selectedDay).date} • {selectedTime}hs • {turnoSeleccionadoData?.canchas.find((c) => c.id === selectedCourt)?.name}
                    </span>
                  </div>
                </div>
                <Button
                  onClick={handleWhatsAppRedirect}
                  className="w-full py-6 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 neon-glow transition-all duration-300"
                >
                  <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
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