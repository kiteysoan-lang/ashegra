import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, Trophy, Shield } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const demoArticles = [
  { id:'1', title:'AS Hegra entre dans une nouvelle saison ambitieuse', slug:'nouvelle-saison', category:'Club', excerpt:'Un projet structuré pour grandir sur le plan sportif et éducatif.', published_at:new Date().toISOString() },
  { id:'2', title:'Nos U15 dominent leur plateau régional', slug:'u15-regional', category:'Académie', excerpt:'Une belle démonstration de talent et de solidarité.', published_at:new Date().toISOString() },
  { id:'3', title:'Le match à suivre avant les prochains défis', slug:'prochain-match', category:'Matchs', excerpt:'Les Rouge et Bleu se préparent intensément.', published_at:new Date().toISOString() },
]

const defaultSlides = [
  { id: 'banner-one', title: 'AS Hegra - Notre équipe', image_url: '/banner1_Ashegra.jpeg' },
]

export default function Home() {
  const [articles, setArticles] = useState(demoArticles)
  const [matches, setMatches] = useState([])
  const [partners, setPartners] = useState([])
  const [slides, setSlides] = useState(defaultSlides)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (!supabase) return
    supabase.from('articles').select('*').eq('is_published',true).order('published_at',{ascending:false}).limit(3).then(({data}) => data?.length && setArticles(data))
    supabase.from('matches').select('*').order('match_date',{ascending:true}).limit(4).then(({data}) => data && setMatches(data))
    supabase.from('partners').select('id,name,logo_url,website_url').eq('is_active',true).not('logo_url','is',null).order('display_order').then(({data,error}) => {
      if (error) {
        console.error('Impossible de charger les logos des partenaires.', error)
        return
      }
      if (data) setPartners(data)
    })
    supabase.from('home_slides').select('id,title,image_url').eq('is_active',true).order('display_order').then(({data,error}) => {
      if (error) {
        console.error('Impossible de charger les diapositives de la bannière.', error)
        return
      }
      if (data?.length) {
        setSlides(data)
        setCurrentSlide(0)
      }
    })
  }, [])

  useEffect(() => {
    if (slides.length < 2) return undefined
    const timer = window.setInterval(() => {
      setCurrentSlide(index => (index + 1) % slides.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [slides.length])

  const nextMatch = matches.find(m => m.status !== 'Terminé')
  const lastMatch = matches.find(m => m.status === 'Terminé')
  const changeSlide = direction => setCurrentSlide(index => (index + direction + slides.length) % slides.length)

  return (
    <>
      <section className="relative min-h-[650px] overflow-hidden bg-night">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            role="img"
            aria-label={slide.title || 'Photo AS Hegra'}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundImage: `url("${slide.image_url}")` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/65 to-night/25"/>
        <div className="container-page relative flex min-h-[650px] items-center py-16">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[.2em] text-gold"><Shield size={18}/> Kinshasa • Fondée en 2019</p>
            <h1 className="text-5xl uppercase leading-[.95] text-white sm:text-7xl">Plus qu'un club.<br/><span className="text-gold">Une famille.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/80">Nous formons les champions de demain avec exigence, discipline et des valeurs d'excellence au cœur de Kinshasa.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/academie" className="btn-gold">Inscrire un jeune à l'académie <ArrowRight className="ml-2" size={18}/></Link>
              <Link to="/club" className="btn-outline">Découvrir le club</Link>
            </div>
          </div>
        </div>
        {slides.length > 1 && (
          <>
            <button onClick={() => changeSlide(-1)} aria-label="Photo précédente" className="absolute left-4 top-1/2 z-10 -translate-y-1/2 border border-white/50 bg-night/40 p-3 text-white hover:bg-night/80">
              <ArrowLeft size={22} />
            </button>
            <button onClick={() => changeSlide(1)} aria-label="Photo suivante" className="absolute right-4 top-1/2 z-10 -translate-y-1/2 border border-white/50 bg-night/40 p-3 text-white hover:bg-night/80">
              <ArrowRight size={22} />
            </button>
            <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
              {slides.map((slide, index) => (
                <button key={slide.id} onClick={() => setCurrentSlide(index)} aria-label={`Afficher la photo ${index + 1}`} className={`h-2.5 w-2.5 border border-white ${index === currentSlide ? 'bg-gold' : 'bg-white/40'}`} />
              ))}
            </div>
          </>
        )}
      </section>

      <section className="container-page relative z-10 -mt-12 grid grid-cols-2 overflow-hidden rounded-xl bg-white shadow-card md:grid-cols-4">
        {[['2019','Année de création'],['Division 2','EUFKIN-Lipopo'],['4','Catégories jeunes'],['100%','Engagement éducatif']].map(([value,label])=>(
          <div key={label} className="border-b border-r border-slate-100 px-4 py-7 text-center md:border-b-0"><strong className="block font-display text-3xl text-royal md:text-4xl">{value}</strong><span className="mt-1 block text-xs font-bold uppercase tracking-wider text-slate-500">{label}</span></div>
        ))}
      </section>

      <section className="relative isolate overflow-hidden py-20">
        <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/banner1_Ashegra.jpeg')" }} />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-night/85 via-royal/70 to-night/85" />
        <div className="container-page relative z-10">
          <div className="mb-8"><p className="text-sm font-bold uppercase tracking-widest text-gold">Match Center</p><h2 className="mt-2 text-4xl text-white">Sur le terrain</h2></div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="card bg-white p-7 shadow-2xl"><p className="mb-5 text-xs font-black uppercase tracking-widest text-slate-500">Dernier résultat</p>{lastMatch ? <MatchResult match={lastMatch}/> : <MatchResult match={{home_team:'AS Hegra',away_team:'FC Horizon',home_score:2,away_score:1,status:'Terminé'}}/>}</div>
            <div className="card overflow-hidden bg-white shadow-2xl"><div className="flex items-center gap-2 bg-flame px-7 py-3 text-sm font-black text-white"><CalendarDays size={16}/> Prochain match</div><div className="p-7">{nextMatch ? <NextMatch match={nextMatch}/> : <NextMatch match={{match_date:new Date(Date.now()+86400000*7).toISOString(),venue:'Stade de la 5ème rue, Kinshasa',home_team:'AS Hegra',away_team:'FC Espoir'}}/>}</div></div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20"><div className="container-page">
        <div className="mb-8 flex items-end justify-between"><div><p className="text-sm font-bold uppercase tracking-widest text-royal">Actualités</p><h2 className="mt-2 text-4xl text-night">Dernières nouvelles</h2></div><Link to="/actualites" className="hidden items-center font-bold text-royal sm:flex">Voir tout <ArrowRight className="ml-2" size={18}/></Link></div>
        <div className="grid gap-6 md:grid-cols-3">{articles.map((article,index)=><Link key={article.id} to={`/actualites/${article.slug}`} className="card group overflow-hidden"><div className={`h-44 ${['bg-royal','bg-night','bg-flame'][index%3]}`}><div className="grid h-full place-items-center font-display text-5xl text-white/15">AS HEGRA</div></div><div className="p-6"><span className="text-xs font-black uppercase tracking-wider text-flame">{article.category}</span><h3 className="mt-3 text-xl leading-tight text-night group-hover:text-royal">{article.title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{article.excerpt}</p></div></Link>)}</div>
      </div></section>

      <PartnersCarousel partners={partners} />

      <section className="container-page py-16"><div className="relative overflow-hidden rounded-2xl bg-royal px-6 py-12 md:px-12"><Trophy className="absolute -bottom-10 -right-5 h-52 w-52 text-white/5"/><div className="relative max-w-2xl"><p className="text-sm font-bold uppercase tracking-widest text-gold">Académie AS Hegra</p><h2 className="mt-3 text-4xl text-white md:text-5xl">Votre talent mérite une chance.</h2><p className="mt-4 leading-7 text-white/75">Préadmission U9-U20 : football, éducation et accompagnement humain.</p><Link to="/academie" className="btn-gold mt-7">Pré-inscrire un jeune</Link></div></div></section>
    </>
  )
}

function PartnersCarousel({ partners }) {
  const trackRef = useRef(null)

  useEffect(() => {
    if (partners.length < 2) return undefined
    const timer = window.setInterval(() => {
      const track = trackRef.current
      if (!track) return
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8
      if (atEnd) track.scrollTo({ left: 0, behavior: 'smooth' })
      else track.scrollBy({ left: 240, behavior: 'smooth' })
    }, 4000)
    return () => window.clearInterval(timer)
  }, [partners.length])

  const scroll = direction => trackRef.current?.scrollBy({ left: direction * 240, behavior: 'smooth' })

  return (
    <section aria-label="Partenaires de l’AS Hegra" className="partner-showcase overflow-hidden bg-gradient-to-r from-night via-royal to-night py-8 text-white">
      <div className="container-page">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-gold">Ensemble, faisons grandir le football</p>
            <h2 className="mt-1 text-2xl text-white">Nos partenaires</h2>
            <p className="mt-1 text-sm text-white/70">Ils soutiennent le développement du club et de son académie.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-gold px-4 py-3 text-sm font-black text-night transition hover:bg-white">
                Devenir partenaire <ArrowRight size={17}/>
              </Link>
              {partners.length > 1 && (
                <div className="flex gap-2">
                  <button onClick={() => scroll(-1)} aria-label="Partenaires précédents" className="border border-white/40 p-3 text-white hover:border-gold hover:text-gold"><ArrowLeft size={18}/></button>
                  <button onClick={() => scroll(1)} aria-label="Partenaires suivants" className="border border-white/40 p-3 text-white hover:border-gold hover:text-gold"><ArrowRight size={18}/></button>
                </div>
              )}
            </div>
          </div>
          <div ref={trackRef} className="mt-6 flex gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {partners.length ? partners.map(partner => {
              const content = <div className="partner-logo-tile flex h-24 min-w-48 items-center justify-center border border-white/20 bg-white px-6 transition hover:-translate-y-1 hover:border-gold sm:min-w-56">
                <img src={partner.logo_url} alt={partner.name} title={partner.name} loading="lazy" className="max-h-14 max-w-40 object-contain"/>
              </div>
              return partner.website_url
                ? <a key={partner.id} href={partner.website_url} target="_blank" rel="noopener noreferrer" aria-label={`Visiter le site de ${partner.name}`} className="shrink-0">{content}</a>
                : <div key={partner.id} className="shrink-0" aria-label={partner.name}>{content}</div>
            }) : <p className="border border-dashed border-white/30 px-5 py-4 text-sm text-white/75">Les logos de nos partenaires seront affichés ici.</p>}
          </div>
      </div>
    </section>
  )
}

function MatchResult({match}) { return <div className="flex items-center justify-between text-center"><Team name={match.home_team}/><div className="rounded-lg bg-night px-5 py-3 font-display text-3xl text-gold">{match.home_score} - {match.away_score}</div><Team name={match.away_team}/></div> }
function Team({name}) { return <div className="flex max-w-[35%] flex-col items-center"><div className="grid h-14 w-14 place-items-center rounded-full border-4 border-gold bg-night font-display text-sm text-white">AH</div><span className="mt-2 text-sm font-bold">{name}</span></div> }
function NextMatch({match}) { return <div><div className="flex items-center justify-between text-center"><Team name={match.home_team}/><span className="font-display text-2xl text-royal">VS</span><Team name={match.away_team}/></div><p className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-500"><CalendarDays size={16}/>{new Date(match.match_date).toLocaleString('fr-CD',{dateStyle:'medium',timeStyle:'short'})}</p><p className="mt-1 flex items-center justify-center gap-2 text-sm text-slate-500"><MapPin size={16}/>{match.venue}</p></div> }
