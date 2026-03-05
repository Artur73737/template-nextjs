'use client';

import React, { useEffect, useRef } from "react";

export default function Demo1Page() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Assicurarsi che il video si avvii automaticamente
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.error("Errore nella riproduzione automatica del video:", error);
      });
    }
  }, []);

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="relative w-full h-full rounded-3xl bg-black/20 backdrop-blur-sm border border-[#141414] overflow-hidden">
        {/* Video di sfondo */}
        <video 
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="/videos/gg.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        
        {/* Contenuto sovrapposto al video */}
        <div className="relative z-10 p-6 flex flex-col items-center justify-center w-full h-full text-white">
          <h1 className="text-4xl font-bold mb-4">Demo 1</h1>
          <p className="text-xl">Pagina con video di sfondo</p>
        </div>
      </div>
      {/* Card con effetto glass */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-3xl p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl z-20">
          <div className="relative z-10 flex flex-col items-center justify-center w-full text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Demo 1</h1>
            <p className="text-xl md:text-2xl text-center max-w-xl">Pagina con video di sfondo e effetti liquid glass</p>
          </div>
        </div>
        
    </div>
  );
} 