import { useEffect, useMemo, useRef, useState } from 'react'
import { Camera, Download, Globe, Mail, Music2, Play, Search, UserRound, X } from 'lucide-react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import { toast } from 'sonner'
import { supabase } from '../../lib/supabase'

const demoPlayers = [
  { id:'1', full_name:'Jonathan Mwamba', shirt_number:1, position:'Gardien', category:'Équipe Première', nationality:'RD Congo', birth_date:'2001-04-14', height_cm:188, preferred_foot:'Droite', biography:'Gardien titulaire réputé pour ses réflexes, sa présence dans la surface et son leadership.', youtube_video_ids:[], instagram_url:'#', facebook_url:'#', tiktok_url:'#' },
  { id:'2', full_name:'Dieumerci Kabongo', shirt_number:4, position:'Défenseur central', category:'Équipe Première', nationality:'RD Congo', birth_date:'1999-09-02', height_cm:184, preferred_foot:'Droite', biography:'Défenseur robuste, efficace dans les duels aérien et moteur de l’organisation défensive.', youtube_video_ids:[], instagram_url:'#', facebook_url:'#', tiktok_url:'#' },
  { id:'3', full_name:'Patrick Lemba', shirt_number:8, position:'Milieu', category:'Équipe Première', nationality:'RD Congo', birth_date:'2002-02-21', height_cm:178, preferred_foot:'Gauche', biography:'Milieu créatif capable de récupérer les ballons et de créer le jeu entre les lignes.', youtube_video_ids:[], instagram_url:'#', facebook_url:'#', tiktok_url:'#' },
  { id:'4', full_name:'Grâce Mutombo', shirt_number:11, position:'Attaquant', category:'Équipe Première', nationality:'RD Congo', birth_date:'2003-06-17', height_cm:176, preferred_foot:'Droite', biography:'Attaquant rapide, polyvalent et doté d’un excellent sens du but.', youtube_video_ids:[], instagram_url:'#', facebook_url:'#', tiktok_url:'#' },
  { id:'5', full_name:'Junior Kalala', shirt_number:5, position:'Milieu défensif', category:'U18-U20', nationality:'RD Congo', birth_date:'2007-11-08', height_cm:180, preferred_foot:'Droite', biography:'Jeune talent formé au club, reconnu pour sa discipline et sa capacité à protéger la défense.', youtube_video_ids:[], instagram_url:'#', facebook_url:'#', tiktok_url:'#' },
  { id:'6', full_name:'Béni Tshiku', shirt_number:7, position:'Ailier', category:'U18-U20', nationality:'RD Congo', birth_date:'2008-01-25', height_cm:173, preferred_foot:'Gauche', biography:'Ailier explosif qui apporte de la profondeur et de nombreuses solutions offensives.', youtube_video_ids:[], instagram_url:'#', facebook_url:'#', tiktok_url:'#' },
]

export default function Effectif() {
  const [players, setPlayers] = useState(demoPlayers)
  const [position, setPosition] = useState('Tous')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [activeVideo, setActiveVideo] = useState(null)
  const playerSheetRef = useRef(null)

  useEffect(() => {
    if (!supabase) return
    supabase
      .from('players')
      .select('*')
      .eq('is_active', true)
      .order('display_order')
      .order('shirt_number')
      .then(({ data }) => data?.length && setPlayers(data))
  }, [])

  const positions = useMemo(() => ['Tous', ...new Set(players.map(player => player.position))], [players])
  const filtered = players.filter(player => {
    const matchesPosition = position === 'Tous' || player.position === position
    const matchesSearch = `${player.full_name} ${player.category}`.toLowerCase().includes(query.toLowerCase())
    return matchesPosition && matchesSearch
  })

  const openPlayer = player => {
    setSelected(player)
    setActiveVideo(player.youtube_video_ids?.[0] || null)
  }

  const playerSummary = player => {
    const birth = player.birth_date
      ? new Date(`${player.birth_date}T00:00:00`).toLocaleDateString('fr-FR')
      : ''
    return `AS Hegra - Fiche joueur\n${player.full_name}\nPoste: ${player.position}\nCatégorie: ${player.category}\nNuméro: ${player.shirt_number || '-'}\nNationalité: ${player.nationality || '-'}${birth ? `\nNaissance: ${birth}` : ''}`
  }

  const exportPdf = async () => {
    if (!selected || !playerSheetRef.current) return null
    try {
      toast.loading('Création du PDF...', { id: 'player-pdf' })
      const canvas = await html2canvas(playerSheetRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FFFFFF',
        windowHeight: playerSheetRef.current.scrollHeight,
      })
      const image = canvas.toDataURL('image/jpeg', 0.95)
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const imageHeight = canvas.height * pageWidth / canvas.width
      let heightLeft = imageHeight
      let position = 0

      pdf.addImage(image, 'JPEG', 0, position, pageWidth, imageHeight)
      heightLeft -= pageHeight
      while (heightLeft > 0) {
        position = heightLeft - imageHeight
        pdf.addPage()
        pdf.addImage(image, 'JPEG', 0, position, pageWidth, imageHeight)
        heightLeft -= pageHeight
      }

      const filename = `AS-Hegra-${selected.full_name.replace(/[^a-z0-9]+/gi, '-')}.pdf`
      pdf.save(filename)
      toast.success('Fiche PDF téléchargée', { id: 'player-pdf' })
      return filename
    } catch {
      toast.error('Impossible de générer le PDF', { id: 'player-pdf' })
      return null
    }
  }

  const shareByEmail = async () => {
    await exportPdf()
    const subject = encodeURIComponent(`Fiche joueur AS Hegra - ${selected.full_name}`)
    const body = encodeURIComponent(`${playerSummary(selected)}\n\nLe PDF de la fiche a été téléchargé sur cet appareil. Veuillez l’ajouter en pièce jointe à cet email.`)
    window.location.href = `mailto:?subject=${subject}&body=${body}`
  }

  const shareByWhatsApp = async () => {
    await exportPdf()
    const text = encodeURIComponent(`${playerSummary(selected)}\n\nLe PDF de la fiche est disponible sur mon appareil.`)
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <section className="bg-night py-14 text-white">
        <div className="container-page">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Équipe AS Hegra</p>
          <h1 className="mt-3 text-5xl md:text-6xl">Effectif</h1>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {positions.map(item => (
              <button
                key={item}
                onClick={() => setPosition(item)}
                className={`border px-4 py-2 text-sm font-bold ${position === item ? 'border-royal bg-royal text-white' : 'border-slate-200 bg-white text-slate-600'}`}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="relative">
            <Search className="absolute left-3 top-3.5 text-slate-400" size={18} />
            <input value={query} onChange={event => setQuery(event.target.value)} className="field min-w-72 pl-10" placeholder="Rechercher un joueur..." />
          </label>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map(player => (
            <button key={player.id} onClick={() => openPlayer(player)} className="card group overflow-hidden text-left">
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-royal to-night">
                {player.photo_url ? (
                  <img src={player.photo_url} alt={player.full_name} className="h-full w-full object-cover" />
                ) : (
                  <div className="grid h-full place-items-center"><UserRound size={80} strokeWidth={1} className="text-white/30" /></div>
                )}
                {player.shirt_number && <span className="absolute right-5 top-4 font-display text-5xl text-gold">{player.shirt_number}</span>}
                <div className="absolute inset-x-0 bottom-0 bg-night/90 p-5 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-gold">{player.position}</p>
                  <h2 className="mt-1 text-xl group-hover:text-gold">{player.full_name}</h2>
                </div>
              </div>
              <div className="flex items-center justify-between p-5">
                <span className="text-sm font-bold text-slate-500">{player.category}</span>
                <span className="text-sm font-bold text-royal">Voir la fiche</span>
              </div>
            </button>
          ))}
        </div>

        {!filtered.length && <p className="mt-10 text-center text-slate-500">Aucun joueur ne correspond à cette recherche.</p>}
      </section>

      {selected && (
        <div className="fixed inset-0 z-[70] overflow-y-auto bg-night/80 p-3 md:p-8" onMouseDown={() => setSelected(null)}>
          <div ref={playerSheetRef} className="mx-auto max-w-5xl bg-white shadow-2xl" onMouseDown={event => event.stopPropagation()}>
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div className="flex items-center gap-3">
                <img src="/logo-as-hegra.jpeg" alt="Logo AS Hegra" className="h-12 w-12 bg-white object-contain" />
                <p className="text-sm font-bold uppercase tracking-widest text-royal">Fiche joueur AS Hegra</p>
              </div>
              <button onClick={() => setSelected(null)} aria-label="Fermer"><X /></button>
            </div>
            <div className="grid md:grid-cols-[280px_1fr]">
              <div className="relative min-h-80 bg-gradient-to-br from-royal to-night">
                {selected.photo_url ? (
                  <img src={selected.photo_url} alt={selected.full_name} className="h-full w-full object-cover" />
                ) : (
                  <div className="grid h-full place-items-center"><UserRound size={150} strokeWidth={1} className="text-white/20" /></div>
                )}
                {selected.shirt_number && <span className="absolute right-5 top-4 font-display text-6xl text-gold">{selected.shirt_number}</span>}
              </div>
              <div className="p-6 md:p-8">
                <p className="text-sm font-bold uppercase tracking-widest text-flame">{selected.category}</p>
                <h2 className="mt-2 text-4xl">{selected.full_name}</h2>
                <div className="mt-5 grid grid-cols-2 gap-4 border-y border-slate-200 py-5 text-sm md:grid-cols-4">
                  <Detail label="Poste" value={selected.position} />
                  <Detail label="Nationalité" value={selected.nationality} />
                  {selected.birth_date && <Detail label="Naissance" value={new Date(`${selected.birth_date}T00:00:00`).toLocaleDateString('fr-FR')} />}
                  {selected.height_cm && <Detail label="Taille" value={`${selected.height_cm} cm`} />}
                  {selected.preferred_foot && <Detail label="Pied fort" value={selected.preferred_foot} />}
                </div>
                {selected.biography && <p className="mt-5 leading-7 text-slate-600">{selected.biography}</p>}
                <div className="mt-5 flex flex-wrap gap-3">
                  {selected.instagram_url && <Social href={selected.instagram_url} label="Instagram" icon={Camera} />}
                  {selected.facebook_url && <Social href={selected.facebook_url} label="Facebook" icon={Globe} />}
                  {selected.tiktok_url && <Social href={selected.tiktok_url} label="TikTok" icon={Music2} />}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={exportPdf} className="flex items-center gap-2 bg-gold px-4 py-3 text-sm font-black text-night">
                    <Download size={17} /> Télécharger PDF
                  </button>
                  <button onClick={shareByEmail} className="flex items-center gap-2 border border-royal px-4 py-3 text-sm font-bold text-royal">
                    <Mail size={17} /> Envoyer par email
                  </button>
                  <button onClick={shareByWhatsApp} className="flex items-center gap-2 border border-green-700 px-4 py-3 text-sm font-bold text-green-700">
                    <Globe size={17} /> WhatsApp
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t p-5 md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <Play className="text-flame" />
                <h3 className="text-2xl">Vidéos du joueur</h3>
              </div>
              {selected.youtube_video_ids?.length ? (
                <>
                  <div className="aspect-video bg-night">
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube-nocookie.com/embed/${activeVideo}`}
                      title={`Vidéos de ${selected.full_name}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  {selected.youtube_video_ids.length > 1 && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {selected.youtube_video_ids.map((videoId, index) => (
                        <button key={videoId} onClick={() => setActiveVideo(videoId)} className={`flex items-center gap-2 border px-4 py-3 text-sm font-bold ${activeVideo === videoId ? 'border-royal bg-royal text-white' : 'border-slate-200 bg-white text-slate-600'}`}>
                          <Play size={15} /> Vidéo {index + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="flex min-h-48 items-center justify-center border border-dashed border-slate-300 bg-mist text-center">
                  <div><Camera className="mx-auto text-slate-400" /><p className="mt-3 text-sm text-slate-500">Aucune vidéo YouTube publiée pour ce joueur.</p></div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function Detail({ label, value }) {
  return <div><span className="block text-xs font-bold uppercase text-slate-400">{label}</span><strong className="mt-1 block">{value || '—'}</strong></div>
}

function Social({ href, label, icon: Icon }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="border border-slate-200 p-3 text-slate-600 hover:border-royal hover:text-royal">
      <Icon size={19} />
    </a>
  )
}
