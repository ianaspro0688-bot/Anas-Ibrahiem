import { useState } from 'react'
import { WA, FB, MAP, Logo, Ic, WaIcon, features, services } from '../shared.jsx'

export default function Services() {
  return (
    <section id="services" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="text-3xl font-black">خدماتنا</h2>
      <p className="mt-2 text-slate-600">كل اللي محتاجه لصحتك في مكان واحد.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map(([t,d])=>(
          <div key={t} className="bg-white rounded-3xl p-6 border border-teal2/15 hover:border-teal2 transition">
            <div className="w-10 h-10 rounded-xl bg-mist text-teal2 flex items-center justify-center"><Ic d="M12 5v14M5 12h14" c="w-5 h-5"/></div>
            <h3 className="font-bold text-lg mt-3">{t}</h3>
            <p className="text-slate-600 mt-1 leading-7">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
