import { useState } from 'react'
import { WA, FB, MAP, Logo, Ic, WaIcon, features, services } from '../shared.jsx'

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="text-3xl font-black">تواصل معنا</h2>
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl p-6">
          <div className="text-teal2"><Ic d="M12 21s-7-6.200-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></div>
          <h3 className="font-bold mt-2">العنوان</h3>
          <p className="text-slate-600 mt-1">قرية العزة، بجوار مكتب البريد</p>
          <a href={MAP} target="_blank" rel="noopener" className="inline-block mt-3 font-semibold text-teal2 underline">افتح الخريطة</a>
        </div>
        <div className="bg-white rounded-3xl p-6">
          <div className="text-teal2"><Ic d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></div>
          <h3 className="font-bold mt-2">واتساب</h3>
          <p className="text-slate-600 mt-1" dir="ltr" style={{textAlign:"right"}}>+20 10 64748202</p>
          <a href={WA} target="_blank" rel="noopener" className="inline-block mt-3 font-semibold text-[#1faa59] underline">ابعت رسالة</a>
        </div>
        <div className="bg-white rounded-3xl p-6">
          <div className="text-teal2"><Ic d="M12 6v6l4 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z"/></div>
          <h3 className="font-bold mt-2">مواعيد العمل</h3>
          <p className="text-slate-600 mt-1">يوميًا من 9 ص حتى 1 ليلًا</p>
        </div>
      </div>
    </section>
  );
}
