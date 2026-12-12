import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Search, Share2, Copy, ArrowLeft } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const demo = [
  {id:'1',title:'AS Hegra ouvre une nouvelle saison ambitieuse',slug:'nouvelle-saison',category:'Club',excerpt:'Le club confirme son projet de développement sportif et éducatif.',content:'AS Hegra poursuit sa progression à Kinshasa avec un programme structuré pour ses équipes et son académie.'},
  {id:'2',title:'Les U15 remportent leur tournoi',slug:'u15-tournoi',category:'Académie',excerpt:'Nos jeunes ont brillé par leur discipline.',content:'Après un remarquable parcours, les jeunes U15 ont démontré leur engagement et leur qualité collective.'},
  {id:'3',title:'Préparation du prochain championnat',slug:'prochain-championnat',category:'Équipe Première',excerpt:"L'équipe première intensifie son travail.",content:"Le staff prépare les prochaines rencontres avec exigence en vue du championnat EUFKIN-Lipopo."},
]

export default function News() {
  const [items,setItems]=useState(demo); const [filter,setFilter]=useState('Tout'); const [query,setQuery]=useState('')
  useEffect(()=>{if(supabase)supabase.from('articles').select('*').eq('is_published',true).order('published_at',{ascending:false}).then(({data})=>data?.length&&setItems(data))},[])
  const filtered=items.filter(a=>(filter==='Tout'||a.category===filter)&&(`${a.title} ${a.excerpt}`.toLowerCase().includes(query.toLowerCase())))
  return <><section className="bg-night py-14 text-white"><div className="container-page"><p className="text-sm font-bold uppercase tracking-widest text-gold">Toute l'actualité</p><h1 className="mt-3 text-5xl">Actualités & matchs</h1></div></section>
    <section className="container-page py-12"><div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div className="flex flex-wrap gap-2">{['Tout','Club','Équipe Première','Académie','Matchs'].map(f=> <button key={f} onClick={()=>setFilter(f)} className={`rounded-full px-4 py-2 text-sm font-bold ${filter===f?'bg-royal text-white':'border border-slate-200 bg-white text-slate-600'}`}>{f}</button>)}</div><label className="relative"><Search className="absolute left-3 top-3.5 text-slate-400" size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} className="field min-w-72 pl-10" placeholder="Rechercher..."/></label></div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">{filtered.map((a,i)=><Link to={`/actualites/${a.slug}`} key={a.id} className="card overflow-hidden"><div className={`h-48 ${['bg-royal','bg-night','bg-flame'][i%3]}`}><div className="grid h-full place-items-center font-display text-5xl text-white/15">AS HEGRA</div></div><div className="p-6"><span className="text-xs font-black uppercase text-flame">{a.category}</span><h2 className="mt-3 text-xl">{a.title}</h2><p className="mt-3 text-sm leading-6 text-slate-500">{a.excerpt}</p></div></Link>)}</div>
      <h2 className="mb-6 mt-16 text-4xl">Calendrier & résultats</h2><Matches/>
    </section></>
}
function Matches(){return <div className="overflow-x-auto rounded-xl bg-white shadow-card"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-night text-white"><tr><th className="p-4">Date</th><th className="p-4">Compétition</th><th className="p-4">Rencontre</th><th className="p-4">Statut</th></tr></thead><tbody>{[['À venir','15/01/2027','EUFKIN-Lipopo D2','AS Hegra vs FC Espoir'],['Terminé','20/12/2026','EUFKIN-Lipopo D2','AS Hegra 2 - 1 FC Horizon']].map(r=><tr key={r[0]} className="border-b"><td className="p-4">{r[1]}</td><td className="p-4">{r[2]}</td><td className="p-4 font-bold">{r[3]}</td><td className="p-4"><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{r[0]}</span></td></tr>)}</tbody></table></div>}

export function ArticleDetail(){
 const {slug}=useParams(); const [article,setArticle]=useState(demo.find(a=>a.slug===slug))
 useEffect(()=>{if(supabase)supabase.from('articles').select('*').eq('slug',slug).maybeSingle().then(({data})=>data&&setArticle(data))},[slug])
 if(!article) return <div className="container-page py-20"><h1>Article introuvable</h1></div>
 const url=window.location.href
 return <article><div className="bg-night py-14 text-white"><div className="container-page"><Link to="/actualites" className="flex items-center gap-2 text-sm text-gold"><ArrowLeft size={16}/>Toutes les actualités</Link><span className="mt-8 block text-xs font-bold uppercase tracking-widest text-gold">{article.category}</span><h1 className="mt-3 max-w-4xl text-4xl md:text-6xl">{article.title}</h1></div></div><div className="container-page max-w-3xl py-12"><p className="text-xl leading-9 text-slate-600">{article.excerpt}</p><div className="my-8 h-72 rounded-xl bg-gradient-to-br from-royal to-night"/><p className="leading-8 text-slate-700">{article.content}</p><div className="mt-10 flex gap-3"><a className="btn-gold" href={`https://wa.me/?text=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer"><Share2 size={18} className="mr-2"/>WhatsApp</a><button onClick={()=>navigator.clipboard.writeText(url)} className="rounded-md border border-slate-300 px-5 py-3 font-bold"><Copy size={18} className="mr-2 inline"/>Copier</button></div></div></article>
}
