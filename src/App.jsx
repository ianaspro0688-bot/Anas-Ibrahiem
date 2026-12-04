import { useState } from 'react'
import { WA, FB, MAP, Logo, Ic, WaIcon, features, services } from './shared.jsx'

import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Hours from './components/Hours.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (<><Nav/><Hero/><Hours/><Services/><About/><Contact/><Footer/>
    <a href={WA} target="_blank" rel="noopener" aria-label="واتساب" className="fixed left-4 z-40 bg-[#1faa59] text-white p-3 rounded-full shadow-lg" style={{bottom:"calc(env(safe-area-inset-bottom,0px) + 16px)"}}><WaIcon/></a></>);
}
