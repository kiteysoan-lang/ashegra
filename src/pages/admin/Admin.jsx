import { useEffect, useState } from 'react'
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, GraduationCap, Newspaper, CalendarDays, Handshake, MessageSquare, LogOut, Menu, X, Search, Eye, Images, ImagePlus, Trash2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import { toast } from 'sonner'

export function AdminLogin(){
 const {session}=useAuth(); const navigate=useNavigate(); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [loading,setLoading]=useState(false)
 if(session) return <Navigate to="/admin" replace/>
 const submit=async e=>{e.preventDefault();setLoading(true);if(!isSupabaseConfigured){toast.error('Configurez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY');setLoading(false);return}const {error}=await supabase.auth.signInWithPassword({email,password});setLoading(false);if(error)toast.error(error.message);else navigate('/admin')}
 return <div className="grid min-h-screen place-items-center bg-night px-4"><form onSubmit={submit} className="w-full max-w-md rounded-xl bg-white p-8 shadow-2xl"><img src="/logo-as-hegra.jpeg" alt="AS Hegra" className="mx-auto h-16 w-16 bg-white object-contain"/><h1 className="mt-5 text-center text-3xl text-night">Administration</h1><div className="mt-7 space-y-4"><label className="label">Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} className="field"/></label><label className="label">Mot de passe<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} className="field"/></label></div><button disabled={loading} className="btn-gold mt-6 w-full">{loading?'Connexion...':'Se connecter'}</button><Link to="/" className="mt-5 block text-center text-sm text-slate-500">Retour au site</Link></form></div>
}

export function ProtectedRoute({children}){const {session,loading}=useAuth();if(loading)return <div className="grid min-h-screen place-items-center">Chargement...</div>;return isSupabaseConfigured&&session?children:<Navigate to="/admin/login" replace/>}

export function AdminLayout(){
 const [open,setOpen]=useState(false); const {signOut}=useAuth(); const location=useLocation()
 const links=[['/admin',LayoutDashboard,'Tableau de bord'],['/admin/academie',GraduationCap,'Académie'],['/admin/actualites',Newspaper,'Actualités'],['/admin/matchs',CalendarDays,'Matchs'],['/admin/banniere',Images,'Bannière accueil'],['/admin/partenaires',Handshake,'Partenaires'],['/admin/messages',MessageSquare,'Messages']]
 const close=()=>setOpen(false)
 return <div className="min-h-screen bg-mist"><aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-night text-white transition lg:translate-x-0 ${open?'translate-x-0':'-translate-x-full'}`}><div className="flex h-20 items-center justify-between px-6"><Link to="/" className="font-display text-2xl text-gold">AS HEGRA</Link><button onClick={close} className="lg:hidden"><X/></button></div><nav className="px-3 py-5">{links.map(([to,Icon,label])=><Link key={to} to={to} onClick={close} className={`mb-1 flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-bold ${location.pathname===to?'bg-royal text-gold':'text-white/70 hover:bg-white/5'}`}><Icon size={19}/>{label}</Link>)}</nav><button onClick={signOut} className="absolute bottom-6 left-3 flex items-center gap-3 px-4 py-3 text-sm font-bold text-white/60"><LogOut size={19}/>Déconnexion</button></aside><div className="lg:pl-72"><header className="flex h-20 items-center justify-between border-b bg-white px-4 lg:px-8"><button onClick={()=>setOpen(true)} className="lg:hidden"><Menu/></button><div className="ml-auto h-10 w-10 rounded-full bg-night text-center font-display leading-10 text-gold">AH</div></header><main className="p-4 lg:p-8"><Outlet/></main></div></div>
}

export function Dashboard(){
 const [registrations,setRegistrations]=useState([]); const [articles,setArticles]=useState([]); const [messages,setMessages]=useState([])
 useEffect(()=>{if(!supabase)return;supabase.from('academy_registrations').select('*').order('created_at',{ascending:false}).limit(5).then(({data})=>data&&setRegistrations(data));supabase.from('articles').select('*').then(({data})=>data&&setArticles(data));supabase.from('contact_messages').select('*').then(({data})=>data&&setMessages(data))},[])
 const fallback=[{tracking_code:'HEGRA-2026-4821',player_last_name:'Mwamba',player_first_name:'Jules',category:'U15-U17',status:'En attente'}]
 const rows=registrations.length?registrations:fallback
 return <><h1 className="text-4xl">Tableau de bord</h1><div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{[['Inscriptions académie',rows.length],['Dossiers en attente',rows.filter(r=>r.status==='En attente').length],['Articles publiés',articles.filter(a=>a.is_published).length||8],['Messages non lus',messages.filter(m=>!m.is_read).length||3]].map(([title,value])=><div key={title} className="card p-6"><p className="text-sm font-bold text-slate-500">{title}</p><strong className="mt-3 block font-display text-4xl text-royal">{value}</strong></div>)}</div><div className="card mt-8 overflow-hidden"><h2 className="p-6 text-2xl">Dernières pré-inscriptions</h2><Table rows={rows}/></div></>
}
function Table({rows,onSelect,onExport}){return <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-4">Code</th><th className="p-4">Jeune</th><th className="p-4">Catégorie</th><th className="p-4">Statut</th>{onSelect&&<th className="p-4"/>}</tr></thead><tbody>{rows.map(r=><tr key={r.id||r.tracking_code} className="border-t"><td className="p-4 font-bold text-royal">{r.tracking_code}</td><td className="p-4">{r.player_last_name} {r.player_first_name}</td><td className="p-4">{r.category}</td><td className="p-4"><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{r.status}</span></td>{onSelect&&<td className="p-4"><button onClick={()=>onSelect(r)} className="text-royal"><Eye size={18}/></button></td>}</tr>)}</tbody></table></div>}

export function AcademyAdmin(){
 const [rows,setRows]=useState([]); const [query,setQuery]=useState(''); const [status,setStatus]=useState('Tous'); const [selected,setSelected]=useState(null)
 useEffect(()=>{if(supabase)supabase.from('academy_registrations').select('*').order('created_at',{ascending:false}).then(({data})=>data&&setRows(data))},[])
 const fallback=[{id:'1',tracking_code:'HEGRA-2026-4821',player_last_name:'Mwamba',player_first_name:'Jules',category:'U15-U17',status:'En attente',guardian_full_name:'Marie Mwamba',guardian_phone:'+243810000000',commune:'Ngaliema'}]
 const all=rows.length?rows:fallback
 const filtered=all.filter(r=>(status==='Tous'||r.status===status)&&`${r.player_last_name} ${r.player_first_name} ${r.tracking_code}`.toLowerCase().includes(query.toLowerCase()))
 const exportCsv=()=>{const head='Code,Nom,Prénom,Catégorie,Statut\n';const body=filtered.map(r=>`${r.tracking_code},${r.player_last_name},${r.player_first_name},${r.category},${r.status}`).join('\n');const url=URL.createObjectURL(new Blob([head+body],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='inscriptions-as-hegra.csv';a.click();URL.revokeObjectURL(url)}
 const updateStatus=async value=>{if(supabase){await supabase.from('academy_registrations').update({status:value}).eq('id',selected.id)}setRows(rows.map(r=>r.id===selected.id?{...r,status:value}:r));setSelected({...selected,status:value});toast.success('Statut actualisé')}
 return <><div className="flex flex-wrap items-center justify-between gap-4"><h1 className="text-4xl">Gestion Académie</h1><button onClick={exportCsv} className="btn-gold">Exporter CSV</button></div><div className="mt-7 flex flex-col gap-3 md:flex-row"><label className="relative flex-1"><Search className="absolute left-3 top-3.5 text-slate-400" size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} className="field pl-10" placeholder="Nom ou code"/></label><select value={status} onChange={e=>setStatus(e.target.value)} className="field md:w-52"><option>Tous</option>{['En attente','Convoqué au test','Validé','Refusé'].map(s=><option key={s}>{s}</option>)}</select></div><div className="card mt-5"><Table rows={filtered} onSelect={setSelected}/></div>{selected&&<div className="fixed inset-0 z-[70] flex justify-end bg-night/40" onMouseDown={()=>setSelected(null)}><aside onMouseDown={e=>e.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl"><button onClick={()=>setSelected(null)} className="ml-auto block"><X/></button><h2 className="mt-4 text-3xl">Dossier {selected.tracking_code}</h2><div className="mt-6 space-y-4 text-sm">{[['Jeune',`${selected.player_last_name} ${selected.player_first_name}`],['Catégorie',selected.category],['Responsable',selected.guardian_full_name],['Téléphone',selected.guardian_phone],['Commune',selected.commune]].map(([k,v])=><p key={k}><span className="block text-xs font-bold uppercase text-slate-400">{k}</span>{v||'—'}</p>)}</div><label className="label mt-6 block">Statut<select value={selected.status} onChange={e=>updateStatus(e.target.value)} className="field">{['En attente','Convoqué au test','Validé','Refusé'].map(s=><option key={s}>{s}</option>)}</select></label><label className="label mt-5 block">Note visible par le parent<textarea className="field" rows="4" defaultValue={selected.admin_notes||''}/></label><a className="btn-gold mt-5 w-full" href={`https://wa.me/${String(selected.guardian_phone||'').replace(/\\D/g,'')} `} target="_blank" rel="noreferrer">Contacter sur WhatsApp</a></aside></div>}
 </>
}

export function HomeSlidesAdmin(){
 const [slides,setSlides]=useState([]); const [title,setTitle]=useState(''); const [displayOrder,setDisplayOrder]=useState('0'); const [file,setFile]=useState(null); const [loading,setLoading]=useState(false)
 const loadSlides=async()=>{
  if(!supabase)return
  const {data,error}=await supabase.from('home_slides').select('*').order('display_order').order('created_at')
  if(error){toast.error(`Chargement des diapositives impossible : ${error.message}`);return}
  setSlides(data||[])
 }
 useEffect(()=>{loadSlides()},[])
 const addSlide=async event=>{
  event.preventDefault()
  if(!supabase)return toast.error('Configurez Supabase avant de gérer la bannière.')
  if(!file)return toast.error('Sélectionnez une image.')
  if(!['image/jpeg','image/png','image/webp'].includes(file.type))return toast.error('Formats acceptés : JPEG, PNG ou WebP.')
  if(file.size>5*1024*1024)return toast.error('L’image doit faire 5 Mo maximum.')
  setLoading(true)
  const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'-')
  const storagePath=`home-slides/${Date.now()}-${safeName}`
  const {error:uploadError}=await supabase.storage.from('public-media').upload(storagePath,file,{cacheControl:'3600',upsert:false})
  if(uploadError){setLoading(false);return toast.error(`Envoi de l’image impossible : ${uploadError.message}`)}
  const imageUrl=supabase.storage.from('public-media').getPublicUrl(storagePath).data.publicUrl
  const {error:insertError}=await supabase.from('home_slides').insert({
   title:title.trim()||file.name,
   image_url:imageUrl,
   storage_path:storagePath,
   display_order:Number(displayOrder)||0,
  })
  if(insertError){
   const {error:cleanupError}=await supabase.storage.from('public-media').remove([storagePath])
   if(cleanupError)toast.error(`La diapositive n’a pas été créée et le fichier temporaire n’a pas pu être supprimé : ${cleanupError.message}`)
   setLoading(false)
   return toast.error(`Enregistrement de la diapositive impossible : ${insertError.message}`)
  }
  setTitle('');setDisplayOrder(String(slides.length));setFile(null);event.target.reset();setLoading(false)
  await loadSlides()
  toast.success('Diapositive ajoutée à la bannière.')
 }
 const toggleSlide=async slide=>{
  const {error}=await supabase.from('home_slides').update({is_active:!slide.is_active}).eq('id',slide.id)
  if(error)return toast.error(`Modification impossible : ${error.message}`)
  setSlides(items=>items.map(item=>item.id===slide.id?{...item,is_active:!item.is_active}:item))
 }
 const removeSlide=async slide=>{
  if(!window.confirm(`Supprimer la diapositive « ${slide.title} » ?`))return
  const {error}=await supabase.from('home_slides').delete().eq('id',slide.id)
  if(error)return toast.error(`Suppression impossible : ${error.message}`)
  setSlides(items=>items.filter(item=>item.id!==slide.id))
  if(slide.storage_path){
   const {error:storageError}=await supabase.storage.from('public-media').remove([slide.storage_path])
   if(storageError)toast.error(`Diapositive supprimée, mais le fichier stocké n’a pas pu être effacé : ${storageError.message}`)
  }
 }
 const updateOrder=async slide=>{
  const order=Number(slide.display_order)
  if(!Number.isInteger(order))return toast.error('L’ordre doit être un nombre entier.')
  const {error}=await supabase.from('home_slides').update({display_order:order}).eq('id',slide.id)
  if(error)return toast.error(`Modification de l’ordre impossible : ${error.message}`)
  await loadSlides()
 }
 return <><h1 className="text-4xl">Bannière d’accueil</h1><p className="mt-2 text-slate-600">Ajoutez des photos au diaporama de la page d’accueil. Les diapositives actives défilent automatiquement.</p><form onSubmit={addSlide} className="card mt-7 grid gap-5 p-6 md:grid-cols-2"><label className="label">Titre / description<input value={title} onChange={event=>setTitle(event.target.value)} className="field" placeholder="L’équipe AS Hegra"/></label><label className="label">Ordre d’affichage<input type="number" min="0" value={displayOrder} onChange={event=>setDisplayOrder(event.target.value)} className="field"/></label><label className="label md:col-span-2">Photo (JPEG, PNG ou WebP, max. 5 Mo)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={event=>setFile(event.target.files?.[0]||null)} required className="field"/></label><button disabled={loading} className="btn-gold w-fit"><ImagePlus size={18} className="mr-2"/>{loading?'Envoi en cours...':'Ajouter la photo'}</button></form><div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{slides.map(slide=><div key={slide.id} className="card overflow-hidden"><img src={slide.image_url} alt={slide.title} className="h-48 w-full object-cover"/><div className="p-5"><h2 className="text-xl">{slide.title}</h2><div className="mt-4 flex items-end justify-between gap-3"><label className="label">Ordre<input type="number" value={slide.display_order} onChange={event=>setSlides(items=>items.map(item=>item.id===slide.id?{...item,display_order:event.target.value}:item))} onBlur={()=>updateOrder(slide)} className="field w-24"/></label><div className="flex items-center gap-3"><button onClick={()=>toggleSlide(slide)} className={`px-3 py-2 text-xs font-bold ${slide.is_active?'bg-green-100 text-green-800':'bg-slate-100 text-slate-600'}`}>{slide.is_active?'Active':'Inactive'}</button><button onClick={()=>removeSlide(slide)} aria-label={`Supprimer ${slide.title}`} className="border border-red-200 p-2 text-flame"><Trash2 size={18}/></button></div></div></div></div>)}</div>{!slides.length&&<p className="mt-8 text-center text-slate-500">Aucune photo chargée. La photo par défaut s’affiche jusqu’à l’ajout d’une diapositive.</p>}</>
}

export function CrudPage({type='Actualités'}){
 const [rows,setRows]=useState([]); const [title,setTitle]=useState('')
 useEffect(()=>{if(supabase){}},[])
 const add=()=>{if(!title)return toast.error('Le titre est requis');setRows([{id:Date.now(),title,status:'Brouillon'},...rows]);setTitle('')}
 return <><div className="flex items-center justify-between"><h1 className="text-4xl">Gestion {type}</h1></div><div className="card mt-7 p-6"><div className="flex gap-3"><input value={title} onChange={e=>setTitle(e.target.value)} className="field" placeholder={type==='Actualités'?'Titre de l’article':`Nouvel élément ${type.toLowerCase()}`}/><button onClick={add} className="shrink-0 rounded-md bg-gold px-5 font-black text-night">Ajouter</button></div><div className="mt-5 divide-y">{rows.length?rows.map(r=><div key={r.id} className="flex items-center justify-between py-4"><strong>{r.title}</strong><span className="text-xs text-slate-500">{r.status}</span></div>):<p className="py-8 text-center text-sm text-slate-400">Aucun élément pour le moment.</p>}</div></div></>
}
export function PartnersAdmin(){
 const [partners,setPartners]=useState([]); const [name,setName]=useState(''); const [website,setWebsite]=useState(''); const [tier,setTier]=useState('Officiel'); const [file,setFile]=useState(null); const [loading,setLoading]=useState(false)
 const loadPartners=async()=>{
  if(!supabase)return
  const {data,error}=await supabase.from('partners').select('*').order('display_order').order('name')
  if(error)return toast.error(`Chargement des partenaires impossible : ${error.message}`)
  setPartners(data||[])
 }
 useEffect(()=>{loadPartners()},[])
 const addPartner=async event=>{
  event.preventDefault()
  if(!supabase)return toast.error('Configurez Supabase avant de gérer les partenaires.')
  if(!file)return toast.error('Sélectionnez le logo du partenaire.')
  if(!['image/jpeg','image/png','image/webp'].includes(file.type))return toast.error('Formats acceptés : JPEG, PNG ou WebP.')
  if(file.size>5*1024*1024)return toast.error('Le logo doit faire 5 Mo maximum.')
  setLoading(true)
  const storagePath=`partners/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g,'-')}`
  const {error:uploadError}=await supabase.storage.from('public-media').upload(storagePath,file,{cacheControl:'3600',upsert:false})
  if(uploadError){setLoading(false);return toast.error(`Envoi du logo impossible : ${uploadError.message}`)}
  const logoUrl=supabase.storage.from('public-media').getPublicUrl(storagePath).data.publicUrl
  const {error:insertError}=await supabase.from('partners').insert({
   name:name.trim(),
   logo_url:logoUrl,
   website_url:website.trim()||null,
   tier,
   display_order:partners.length,
   is_active:true,
  })
  if(insertError){
   const {error:cleanupError}=await supabase.storage.from('public-media').remove([storagePath])
   if(cleanupError)toast.error(`Enregistrement échoué et fichier temporaire non supprimé : ${cleanupError.message}`)
   setLoading(false)
   return toast.error(`Création du partenaire impossible : ${insertError.message}`)
  }
  setName('');setWebsite('');setTier('Officiel');setFile(null);event.target.reset();setLoading(false)
  await loadPartners()
  toast.success('Partenaire ajouté au carrousel.')
 }
 const togglePartner=async partner=>{
  const {error}=await supabase.from('partners').update({is_active:!partner.is_active}).eq('id',partner.id)
  if(error)return toast.error(`Modification impossible : ${error.message}`)
  setPartners(items=>items.map(item=>item.id===partner.id?{...item,is_active:!item.is_active}:item))
 }
 const removePartner=async partner=>{
  if(!window.confirm(`Supprimer le partenaire « ${partner.name} » ?`))return
  const {error}=await supabase.from('partners').delete().eq('id',partner.id)
  if(error)return toast.error(`Suppression impossible : ${error.message}`)
  setPartners(items=>items.filter(item=>item.id!==partner.id))
  const marker='/storage/v1/object/public/public-media/'
  if(partner.logo_url?.includes(marker)){
   const storagePath=decodeURIComponent(partner.logo_url.split(marker)[1])
   const {error:storageError}=await supabase.storage.from('public-media').remove([storagePath])
   if(storageError)toast.error(`Partenaire supprimé, mais son logo n’a pas pu être effacé : ${storageError.message}`)
  }
 }
 return <><h1 className="text-4xl">Partenaires</h1><p className="mt-2 text-slate-600">Les partenaires actifs avec un logo apparaissent dans le carrousel de la page d’accueil. Un site web renseigné rend le logo cliquable.</p><form onSubmit={addPartner} className="card mt-7 grid gap-5 p-6 md:grid-cols-2"><label className="label">Nom du partenaire<input required value={name} onChange={event=>setName(event.target.value)} className="field"/></label><label className="label">Site web (URL complète)<input type="url" value={website} onChange={event=>setWebsite(event.target.value)} className="field" placeholder="https://exemple.cd"/></label><label className="label">Type<select value={tier} onChange={event=>setTier(event.target.value)} className="field"><option>Officiel</option><option>Technique</option><option>Institutionnel</option></select></label><label className="label">Logo (JPEG, PNG ou WebP, max. 5 Mo)<input required type="file" accept="image/jpeg,image/png,image/webp" onChange={event=>setFile(event.target.files?.[0]||null)} className="field"/></label><button disabled={loading} className="btn-gold w-fit"><ImagePlus size={18} className="mr-2"/>{loading?'Envoi en cours...':'Ajouter le partenaire'}</button></form><div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{partners.map(partner=><div key={partner.id} className="card overflow-hidden"><div className="grid h-36 place-items-center bg-white p-5"><img src={partner.logo_url} alt={partner.name} className="max-h-24 max-w-full object-contain"/></div><div className="p-5"><h2 className="text-xl">{partner.name}</h2><p className="mt-1 text-sm text-slate-500">{partner.tier}{partner.website_url&&<span className="block truncate">{partner.website_url}</span>}</p><div className="mt-4 flex items-center justify-between"><button onClick={()=>togglePartner(partner)} className={`px-3 py-2 text-xs font-bold ${partner.is_active?'bg-green-100 text-green-800':'bg-slate-100 text-slate-600'}`}>{partner.is_active?'Visible':'Masqué'}</button><button onClick={()=>removePartner(partner)} aria-label={`Supprimer ${partner.name}`} className="border border-red-200 p-2 text-flame"><Trash2 size={18}/></button></div></div></div>)}</div>{!partners.length&&<p className="mt-8 text-center text-slate-500">Aucun partenaire enregistré.</p>}</>
}
export function MessagesAdmin(){return <CrudPage type="Messages"/>}
