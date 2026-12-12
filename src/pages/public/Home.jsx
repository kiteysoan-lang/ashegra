import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, MapPin, Trophy, Shield } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const demoArticles = [
  { id:'1', title:'AS Hegra entre dans une nouvelle saison ambitieuse', slug:'nouvelle-saison', category:'Club', excerpt:'Un projet structuré pour grandir sur le plan sportif et éducatif.', published_at:new Date().toISOString() },
  { id:'2', title:'Nos U15 dominent leur plateau régional', slug:'u15-regional', category:'Académie', excerpt:'Une belle démonstration de talent et de solidarité.', published_at:new Date().toISOString() },
  { id:'3', title:'Le match à suivre avant les prochains défis', slug:'prochain-match', category:'Matchs', excerpt:'Les Rouge et Bleu se préparent intensément.', published_at:new Date().toISOString() },
]

export default function Home() {
  const [articles, setArticles] = useState(demoArticles)
  const [matches, setMatches] = useState([])
  useEffect(() => {
    if (!supabase) return
    supabase.from('articles').select('*').eq('is_published',true).order('published_at',{ascending:false}).limit(3).then(({data}) => data?.length && setArticles(data))
    supabase.from('matches').select('*').order('match_date',{ascending:true}).limit(4).then(({data}) => data && setMatches(data))
  }, [])

  const nextMatch = matches.find(m => m.status !== 'Terminé')
  const lastMatch = matches.find(m => m.status === 'Terminé')

  return (
    <>
      <section className="relative min-h-[650px] overflow-hidden bg-night">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(11,60,155,.9),transparent_40%),linear-gradient(120deg,#071E4A_40%,#0B3C9B)]"/>
        <div className="absolute right-[-120px] top-16 h-96 w-96 rounded-full border-[70px] border-gold/10"/>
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
      </section>

      <section className="container-page relative z-10 -mt-12 grid grid-cols-2 overflow-hidden rounded-xl bg-white shadow-card md:grid-cols-4">
        {[['2019','Année de création'],['Division 2','EUFKIN-Lipopo'],['4','Catégories jeunes'],['100%','Engagement éducatif']].map(([value,label])=>(
          <div key={label} className="border-b border-r border-slate-100 px-4 py-7 text-center md:border-b-0"><strong className="block font-display text-3xl text-royal md:text-4xl">{value}</strong><span className="mt-1 block text-xs font-bold uppercase tracking-wider text-slate-500">{label}</span></div>
        ))}
      </section>

      <section className="container-page py-20">
        <div className="mb-8 flex items-end justify-between"><div><p className="text-sm font-bold uppercase tracking-widest text-royal">Match Center</p><h2 className="mt-2 text-4xl text-night">Sur le terrain</h2></div></div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card p-7"><p className="mb-5 text-xs font-black uppercase tracking-widest text-slate-500">Dernier résultat</p>{lastMatch ? <MatchResult match={lastMatch}/> : <MatchResult match={{home_team:'AS Hegra',away_team:'FC Horizon',home_score:2,away_score:1,status:'Terminé'}}/>}</div>
          <div className="card overflow-hidden"><div className="flex items-center gap-2 bg-flame px-7 py-3 text-sm font-black text-white"><CalendarDays size={16}/> Prochain match</div><div className="p-7">{nextMatch ? <NextMatch match={nextMatch}/> : <NextMatch match={{match_date:new Date(Date.now()+86400000*7).toISOString(),venue:'Stade de la 5ème rue, Kinshasa',home_team:'AS Hegra',away_team:'FC Espoir'}}/>}</div></div>
        </div>
      </section>

      <section className="bg-white py-20"><div className="container-page">
        <div className="mb-8 flex items-end justify-between"><div><p className="text-sm font-bold uppercase tracking-widest text-royal">Actualités</p><h2 className="mt-2 text-4xl text-night">Dernières nouvelles</h2></div><Link to="/actualites" className="hidden items-center font-bold text-royal sm:flex">Voir tout <ArrowRight className="ml-2" size={18}/></Link></div>
        <div className="grid gap-6 md:grid-cols-3">{articles.map((article,index)=><Link key={article.id} to={`/actualites/${article.slug}`} className="card group overflow-hidden"><div className={`h-44 ${['bg-royal','bg-night','bg-flame'][index%3]}`}><div className="grid h-full place-items-center font-display text-5xl text-white/15">AS HEGRA</div></div><div className="p-6"><span className="text-xs font-black uppercase tracking-wider text-flame">{article.category}</span><h3 className="mt-3 text-xl leading-tight text-night group-hover:text-royal">{article.title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{article.excerpt}</p></div></Link>)}</div>
      </div></section>

      <section className="container-page py-16"><div className="relative overflow-hidden rounded-2xl bg-royal px-6 py-12 md:px-12"><Trophy className="absolute -bottom-10 -right-5 h-52 w-52 text-white/5"/><div className="relative max-w-2xl"><p className="text-sm font-bold uppercase tracking-widest text-gold">Académie AS Hegra</p><h2 className="mt-3 text-4xl text-white md:text-5xl">Votre talent mérite une chance.</h2><p className="mt-4 leading-7 text-white/75">Préadmission U9-U20 : football, éducation et accompagnement humain.</p><Link to="/academie" className="btn-gold mt-7">Pré-inscrire un jeune</Link></div></div></section>
    </>
  )
}

function MatchResult({match}) { return <div className="flex items-center justify-between text-center"><Team name={match.home_team}/><div className="rounded-lg bg-night px-5 py-3 font-display text-3xl text-gold">{match.home_score} - {match.away_score}</div><Team name={match.away_team}/></div> }
function Team({name}) { return <div className="flex max-w-[35%] flex-col items-center"><div className="grid h-14 w-14 place-items-center rounded-full border-4 border-gold bg-night font-display text-sm text-white">AH</div><span className="mt-2 text-sm font-bold">{name}</span></div> }
function NextMatch({match}) { return <div><div className="flex items-center justify-between text-center"><Team name={match.home_team}/><span className="font-display text-2xl text-royal">VS</span><Team name={match.away_team}/></div><p className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-500"><CalendarDays size={16}/>{new Date(match.match_date).toLocaleString('fr-CD',{dateStyle:'medium',timeStyle:'short'})}</p><p className="mt-1 flex items-center justify-center gap-2 text-sm text-slate-500"><MapPin size={16}/>{match.venue}</p></div> }
