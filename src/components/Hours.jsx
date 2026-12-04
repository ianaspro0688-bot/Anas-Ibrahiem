import { useState } from 'react'
import { WA, FB, MAP, Logo, Ic, WaIcon, features, services } from '../shared.jsx'

export default function Hours() {
  return (
    <section id="hours" className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
      <div className="bg-white rounded-3xl shadow-xl shadow-teal2/10 p-6 grid sm:grid-cols-2 gap-6 items-center">
        <div className="flex items-start gap-4">
          <div className="text-teal2"><Ic d="M12 6v6l4 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z" c="w-9 h-9"/></div>
          <div>
            <h2 className="font-bold text-lg">مواعيد العمل</h2>
            <p className="mt-1">من 9:00 صباحًا إلى 1:00 ليلًا</p>
            <p className="text-slate-600">كل أيام الأسبوع</p>
          </div>
        </div>
        <div className="sm:border-r sm:pr-6 border-slate-200">
          <h2 className="font-bold text-lg">تابعونا على</h2>
          <a href={FB} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-2 bg-[#1877f2] text-white font-semibold px-4 py-2 rounded-xl">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6c0-.8.2-1 1-1h2V2h-3c-3 0-4 2-4 4v2H8v3h2v9h4v-9h2.700L17 8z"/></svg> صفحتنا على فيسبوك
          </a>
        </div>
      </div>
    </section>
  );
}
