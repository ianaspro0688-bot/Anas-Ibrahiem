import { useState } from 'react'
import { WA, FB, MAP, Logo, Ic, WaIcon, features, services } from '../shared.jsx'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-l from-teal2 to-[#5fd3dc] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-bold">
        <div className="flex items-center gap-2"><Ic d="M3 12h4l2-5 4 10 2-5h6" c="w-7 h-7"/> معًا .. لحياة أكثر صحة</div>
        <div className="text-sm font-semibold text-white/90">© صيدلية د. محمد شعبان زاهر</div>
      </div>
    </footer>
  );
}
