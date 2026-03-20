"use client";
import { useState, useEffect } from "react";

// ACÁ PEGÁS EL LINK QUE TE DIO GOOGLE SHEETS
const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTXPNOUoGZuyGQVKCqZNQDb1WH-EHNGXdVXRf9eUaqa1IMVTbTE0_99uUhX7FxMGmkRToVQSzMeInMt/pub?gid=0&single=true&output=csv";

type Turno = { horario: string; estado: string };

export default function BookingGrid() {
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  
  const numeroCancha = "5493510000000"; // Tu número para la demo

  useEffect(() => {
    // Esta función lee el Excel apenas carga la página
    const fetchTurnos = async () => {
      try {
        const res = await fetch(GOOGLE_SHEET_CSV_URL);
        const data = await res.text();
        
        // Transformamos el texto del CSV en un formato que React entienda
        const filas = data.split('\n').slice(1); // Cortamos la primera fila (los títulos)
        const turnosFormateados = filas.map(fila => {
          const [horario, estado] = fila.split(',');
          return { 
            horario: horario.trim(), 
            estado: estado?.trim().toLowerCase() // libre u ocupado
          };
        }).filter(t => t.horario !== ""); // Filtramos filas vacías

        setTurnos(turnosFormateados);
      } catch (error) {
        console.error("Error leyendo el Excel", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTurnos();
  }, []);

  const handleWhatsAppRedirect = () => {
    if (!selectedTime) return;
    const mensaje = `¡Hola! Vengo de la web. Quería reservar la cancha para hoy a las ${selectedTime}. ¿Me pasas el alias para transferir la seña? 🎾`;
    const url = `https://wa.me/${numeroCancha}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  if (loading) return <div className="text-center text-green-400">Conectando con la cancha...</div>;

  return (
    <div className="p-6 bg-zinc-900 rounded-xl shadow-2xl max-w-md mx-auto border border-zinc-800">
      <h3 className="text-2xl font-bold text-white mb-4 text-center">Seleccioná tu Horario</h3>
      
      <div className="grid grid-cols-2 gap-3 mb-6">
        {turnos.map((turno) => {
          const isLibre = turno.estado === "libre";
          const isSelected = selectedTime === turno.horario;

          return (
            <button
              key={turno.horario}
              onClick={() => isLibre && setSelectedTime(turno.horario)}
              disabled={!isLibre}
              className={`py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                !isLibre 
                  ? "bg-zinc-800 text-zinc-600 border border-zinc-800 cursor-not-allowed line-through" // OCUPADO (Gris tachado)
                  : isSelected 
                    ? "bg-green-500 text-black border-2 border-green-400 shadow-[0_0_15px_rgba(34,197,94,0.5)]" // SELECCIONADO
                    : "bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700" // LIBRE
              }`}
            >
              {turno.horario}
            </button>
          );
        })}
      </div>

      <button
        onClick={handleWhatsAppRedirect}
        disabled={!selectedTime}
        className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
          selectedTime 
            ? "bg-green-600 hover:bg-green-500 text-white shadow-lg cursor-pointer" 
            : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
        }`}
      >
        {selectedTime ? `Pedir turno ${selectedTime}` : "Seleccioná un horario libre"}
      </button>
    </div>
  );
}