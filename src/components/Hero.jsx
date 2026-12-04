import { useState } from 'react'
import { WA, FB, MAP, Logo, Ic, WaIcon, features, services } from '../shared.jsx'

export default function Hero() {
  return (
    <section id="home" className="hero-bg relative overflow-hidden pt-32 pb-16 sm:pt-36">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="font-black leading-tight">
            <span className="block text-5xl sm:text-7xl text-teal2">صيدلية</span>
            <span className="block text-4xl sm:text-6xl mt-1">د. محمد شعبان زاهر</span>
          </h1>
          <div className="h-1 w-48 rounded-full bg-teal2/70 mt-4"></div>
          <p className="mt-5 text-xl sm:text-2xl font-bold">رعايتك الصحية .. مسؤوليتنا</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {features.map(f=>(
              <div key={f.t} className="bg-white/70 rounded-2xl p-3 text-center border border-white">
                <div className="text-teal2 flex justify-center"><Ic d={f.d}/></div>
                <div className="text-xs sm:text-sm font-semibold mt-1">{f.t}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href={WA} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 bg-[#1faa59] hover:bg-[#188f4a] text-white font-bold px-6 py-3 rounded-2xl transition"><WaIcon/> تواصل معنا عبر واتساب</a>
            <a href={MAP} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 bg-deep hover:bg-[#082a42] text-white font-bold px-6 py-3 rounded-2xl transition"><Ic d="M12 21s-7-6.200-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" c="w-5 h-5"/> موقعنا على الخريطة</a>
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-[2.5rem] bg-white/50 overflow-hidden border border-white">
          <div className="shelf absolute inset-x-6 top-8 h-12 rounded-lg"></div>
          <div className="shelf absolute inset-x-6 top-28 h-12 rounded-lg"></div>
          <div className="shelf absolute inset-x-6 top-48 h-12 rounded-lg hidden sm:block"></div>
          <div className="absolute inset-0 flex items-center justify-center"><div className="bg-teal2 rounded-[2rem] p-5 shadow-2xl shadow-teal2/40"><Logo size={140}/></div></div>
          <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-teal2/50 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
