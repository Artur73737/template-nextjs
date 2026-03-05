import React from "react";
import ParticleField from "@/components/ParticleField";

export default function PricingPage() {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="relative w-full h-full p-6 rounded-3xl bg-white/10 backdrop-blur-lg border border-[#141414] overflow-hidden">
        <ParticleField />
      </div>
    </div>
  );
}
