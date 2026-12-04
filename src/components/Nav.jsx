import { useState } from 'react'
import { WA, FB, MAP, Logo, Ic, WaIcon, features, services } from '../shared.jsx'

export default function Nav() {
  const [open, setOpen] = useState(false);
  const links = [["الرئيسية","#home"],["خدماتنا","#services"],["عن الصيدلي","#about"],["مواعيد العمل","#hours"],["تواصل معنا","#contact"]];
  return (
    <header className="fixed top-0 inset-x-0 z-30 px-3 sm:px-6" style={{ paddingTop: "calc(env(safe-area-inset-top,0px) + 12px)" }}>
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur rounded-3xl shadow-lg shadow-teal2/10 px-4 sm:px-6 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <Logo size={40}/>
          <div className="leading-tight font-bold"><div className="text-sm">صيدلية</div><div className="text-sm">د. محمد شعبان زاهر</div></div>
        </a>
        <nav className="hidden md:flex items-center gap-2 text-sm font-semibold">
          {links.map(([n,h],i)=>(<a key={h} href={h} className={"px-4 py-2 rounded-full transition " + (i===0?"bg-teal2 text-white":"hover:bg-mist")}>{n}</a>))}
        </nav>
        <div className="hidden lg:flex items-center gap-2 text-sm font-semibold text-deep">
          <Ic d="M3 12h4l2-5 4 10 2-5h6" c="w-6 h-6 text-teal2"/> صحتك تهمنا
        </div>
        <button aria-label="القائمة" onClick={()=>setOpen(!open)} className="md:hidden p-2 rounded-xl hover:bg-mist">
          <Ic d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </button>
      </div>
      {open && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 bg-white rounded-3xl shadow-lg p-3 flex flex-col font-semibold">
          {links.map(([n,h])=>(<a key={h} href={h} onClick={()=>setOpen(false)} className="px-4 py-3 rounded-2xl hover:bg-mist">{n}</a>))}
        </div>
      )}
    </header>
  );
}
