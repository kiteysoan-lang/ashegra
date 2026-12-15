import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X, Download, Globe, Camera, Mail, Phone, House, Users, Newspaper, GraduationCap, Shield } from 'lucide-react'

export function Brand({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="AS Hegra accueil">
      <img src="/logo-as-hegra.jpeg" alt="AS Hegra" className="h-12 w-12 border-2 border-gold bg-white object-contain" />
      <div className="leading-none">
        <span className="block font-display text-xl tracking-wide text-gold">AS HEGRA</span>
        <span className={`block text-[10px] font-bold uppercase tracking-[.24em] ${light ? 'text-night' : 'text-white/70'}`}>Football & Académie</span>
      </div>
    </Link>
  )
}

export function PublicLayout() {
  const [open, setOpen] = useState(false)
  const [installPrompt, setInstallPrompt] = useState(null)

  useEffect(() => {
    const handler = (event) => { event.preventDefault(); setInstallPrompt(event) }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const install = async () => {
    if (!installPrompt) return
    installPrompt.prompt()
    await installPrompt.userChoice
    setInstallPrompt(null)
  }

  const links = [['/', 'Accueil'], ['/club', 'Le Club'], ['/effectif', 'Effectif'], ['/actualites', 'Actualités'], ['/academie', 'Académie'], ['/contact', 'Contact']]

  return (
    <div className="public-shell min-h-screen bg-mist">
      <header className="fixed inset-x-0 top-0 z-50 bg-night shadow-lg">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 lg:px-8">
          <Brand />
          <div className="hidden items-center gap-7 lg:flex">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `text-sm font-bold transition hover:text-gold ${isActive ? 'text-gold' : 'text-white'}`}>{label}</NavLink>
            ))}
            {installPrompt && <button onClick={install} className="text-white" title="Installer l'application"><Download size={18} /></button>}
            <Link to="/academie" className="rounded-md bg-gold px-5 py-3 text-sm font-black text-night transition hover:bg-white">Inscrire un jeune</Link>
          </div>
          <button className="text-white lg:hidden" onClick={() => setOpen(true)} aria-label="Ouvrir le menu"><Menu /></button>
        </nav>
      </header>
      {open && (
        <div className="fixed inset-0 z-[60] bg-night/95 p-6 lg:hidden">
          <button className="ml-auto block text-white" onClick={() => setOpen(false)} aria-label="Fermer le menu"><X /></button>
          <div className="mt-12 flex flex-col gap-6">
            {links.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="font-display text-3xl text-white hover:text-gold">{label}</Link>)}
            <Link to="/academie" onClick={() => setOpen(false)} className="mt-4 rounded-md bg-gold px-5 py-4 text-center font-black text-night">Inscrire un jeune</Link>
          </div>
        </div>
      )}
      <main className="pt-20"><Outlet /></main>
      <footer className="bg-night text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 lg:px-8">
          <div><Brand /><p className="mt-5 text-sm leading-7 text-white/70">Fondé en 2019 à Kinshasa, AS Hegra évolue en Division 2 de l'EUFKIN-Lipopo.</p></div>
          <div><h3 className="font-display text-lg text-gold">Liens rapides</h3><div className="mt-4 flex flex-col gap-3 text-sm">{links.map(([to,label]) => <Link key={to} to={to} className="text-white/75 hover:text-gold">{label}</Link>)}<Link to="/confidentialite" className="text-white/75 hover:text-gold">Confidentialité</Link></div></div>
          <div><h3 className="font-display text-lg text-gold">Nous joindre</h3><div className="mt-4 space-y-3 text-sm text-white/75"><p className="flex gap-2"><Mail size={16}/> contact@ashegra.cd</p><p className="flex gap-2"><Phone size={16}/> +243 000 000 000</p><p>Kinshasa, République démocratique du Congo</p></div></div>
          <div><h3 className="font-display text-lg text-gold">Suivez-nous</h3><div className="mt-4 flex gap-3"><a href="#" aria-label="Facebook" className="rounded-full border border-white/20 p-3 hover:border-gold hover:text-gold"><Globe size={18}/></a><a href="#" aria-label="Instagram" className="rounded-full border border-white/20 p-3 hover:border-gold hover:text-gold"><Camera size={18}/></a></div><Link to="/admin/login" className="mt-8 inline-block text-xs text-white/35 hover:text-white">Accès administratif</Link></div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">© {new Date().getFullYear()} AS Hegra. Tous droits réservés.</div>
      </footer>
      <nav aria-label="Navigation mobile" className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-slate-200 bg-white/95 shadow-[0_-8px_24px_rgba(7,30,74,.12)] backdrop-blur lg:hidden">
        {[
          ['/', 'Accueil', House],
          ['/club', 'Club', Shield],
          ['/effectif', 'Effectif', Users],
          ['/actualites', 'Actus', Newspaper],
          ['/academie', 'Académie', GraduationCap],
        ].map(([to, label, Icon]) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[10px] font-bold transition ${isActive ? 'text-royal' : 'text-slate-500 hover:text-night'}`}
          >
            {({ isActive }) => (
              <>
                <Icon size={21} strokeWidth={isActive ? 2.5 : 2} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
