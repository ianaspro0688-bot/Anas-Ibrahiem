import { useState } from 'react'
import { WA, FB, MAP, Logo, Ic, WaIcon, features, services } from '../shared.jsx'

export default function About() {
  const items = ["بكالوريوس صيدلة — جامعة الإسكندرية", "دبلومة التغذية العلاجية — جامعة طنطا", "خبرة أكثر من 11 سنة في مجال الصيدليات"];
  return (
    <section id="about" className="bg-deep text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-black">د. محمد شعبان زاهر</h2>
          <p className="mt-1 text-teal2 font-semibold text-lg">بكالوريوس صيدلة</p>
          <p className="mt-4 leading-8 text-white/85">أكثر من 11 سنة شغل في الصيدليات، وهدفنا إنك تاخد الدواء الصح والنصيحة الصح من صيدلي بيتابع حالتك.</p>
        </div>
        <ul className="space-y-3">
          {items.map(i=>(
            <li key={i} className="flex items-center gap-3 bg-white/10 rounded-2xl p-4">
              <span className="text-teal2"><Ic d="M5 12l5 5 9-10" c="w-6 h-6"/></span><span className="font-semibold">{i}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
