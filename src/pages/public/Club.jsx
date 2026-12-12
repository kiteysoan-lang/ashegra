import { Link } from 'react-router-dom'
import { HeartHandshake, ShieldCheck, Users, Trophy } from 'lucide-react'

export default function Club() {
  return <>
    <section className="bg-night py-16 text-white"><div className="container-page"><p className="text-sm font-bold uppercase tracking-widest text-gold">Notre identité</p><h1 className="mt-3 text-5xl md:text-6xl">Le club AS Hegra</h1></div></section>
    <section className="container-page grid gap-10 py-16 lg:grid-cols-2">
      <div><p className="text-sm font-bold uppercase tracking-widest text-royal">Notre histoire</p><h2 className="mt-3 text-4xl">Nés à Kinshasa en 2019</h2><p className="mt-6 leading-8 text-slate-600">Fondé en 2019 à Kinshasa, AS Hegra est un club de football et une académie portée par une vision humaine : former des sportifs fiables, intelligents et citoyens. La colombe de notre écusson symbolise la paix, l'ouverture et l'excellence.</p><p className="mt-4 leading-8 text-slate-600">Notre montée en Division 2 de l'EUFKIN-Lipopo en 2024 a marqué une étape décisive dans notre ambition de bâtir une structure solide, durable et reconnue.</p></div>
      <div className="grid grid-cols-2 gap-4"><Value icon={ShieldCheck} title="Exigence" text="Dans le travail et la préparation"/><Value icon={HeartHandshake} title="Paix" text="Dans nos relations"/><Value icon={Users} title="Éducation" text="Au-delà du terrain"/><Value icon={Trophy} title="Excellence" text="À chaque niveau"/></div>
    </section>
    <section className="bg-white py-16"><div className="container-page"><h2 className="text-4xl">Staff & Organigramme</h2><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[['Direction sportive','Coordination générale'],['Encadrement technique','Préparation des équipes'],['Académie jeunes','Détection & formation'],['Administration','Suivi des dossiers']].map(([title,text])=><div key={title} className="card p-6"><div className="h-28 rounded-lg bg-gradient-to-br from-royal to-night"/><h3 className="mt-5 text-lg">{title}</h3><p className="mt-2 text-sm text-slate-500">{text}</p></div>)}</div></div></section>
    <section className="container-page py-16"><div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-gold p-8 md:flex-row md:items-center"><div><p className="text-sm font-black uppercase tracking-widest text-night/60">Partenaires & Sponsors</p><h2 className="mt-2 text-3xl text-night">Construisons ensemble l'avenir du club.</h2></div><Link to="/contact" className="shrink-0 rounded-md bg-night px-6 py-3 font-black text-white">Devenir partenaire</Link></div></section>
  </>
}
function Value({icon:Icon,title,text}) { return <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-card"><Icon className="text-gold" size={28}/><h3 className="mt-5 text-lg">{title}</h3><p className="mt-2 text-sm text-slate-500">{text}</p></div> }
