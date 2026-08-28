/**
 * JF Express — Clareza em Movimento: mapa de cobertura com foco na base de Anápolis.
 * Use marcadores de rota laranja e fundo claro para manter a leitura operacional.
 */
import { MapView } from "@/components/Map";

const anapolis = { lat: -16.3285, lng: -48.9534 };

export function CoverageMap() {
  return (
    <div className="relative h-[420px] min-h-[420px] overflow-hidden border border-black/12 bg-[#f8f8f6]">
      <MapView
        className="h-full min-h-0 border-0"
        initialCenter={anapolis}
        initialZoom={7}
        onMapReady={(map) => {
          const marker = document.createElement("div");
          marker.style.width = "30px";
          marker.style.height = "30px";
          marker.style.border = "6px solid #ffffff";
          marker.style.background = "#f26a13";
          marker.style.boxShadow = "0 2px 14px rgba(0,0,0,.28)";
          marker.style.transform = "rotate(45deg)";
          marker.setAttribute("aria-label", "Base operacional da JF Express em Anápolis");
          new window.google.maps.marker.AdvancedMarkerElement({ map, position: anapolis, title: "JF Express — Anápolis, GO", content: marker });
        }}
      />
      <div className="pointer-events-none absolute inset-0 coverage-overlay" aria-hidden="true">
        <span className="absolute left-[50%] top-[49%] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-4 border-white bg-[#f26a13] shadow-[0_2px_14px_rgba(0,0,0,.28)]" />
        <span className="absolute left-[50%] top-[57%] -translate-x-1/2 bg-[#111111] px-3 py-2 text-[9px] font-extrabold uppercase tracking-[0.14em] text-white">Anápolis · GO</span>
        <span className="absolute left-6 top-6 bg-white/90 px-3 py-2 text-[9px] font-extrabold uppercase tracking-[0.14em] text-black">Mapa de cobertura</span>
      </div>
    </div>
  );
}
