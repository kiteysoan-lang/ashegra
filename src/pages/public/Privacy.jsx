import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <>
      <section className="bg-night py-14 text-white">
        <div className="container-page">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">AS Hegra</p>
          <h1 className="mt-3 text-5xl">Confidentialité</h1>
          <p className="mt-4 text-sm text-white/70">Projet de politique de confidentialité — mise à jour le 13 décembre 2026</p>
        </div>
      </section>
      <article className="container-page max-w-4xl space-y-10 py-12 leading-7 text-slate-700">
        <section>
          <h2 className="text-3xl text-night">1. Responsable du traitement</h2>
          <p className="mt-3">L’AS Hegra, club de football basé à Kinshasa, est responsable des informations personnelles recueillies par ce portail. Pour toute question ou demande relative à vos données, contactez le secrétariat à <a className="font-bold text-royal" href="mailto:contact@ashegra.cd">contact@ashegra.cd</a> ou via la <Link className="font-bold text-royal" to="/contact">page Contact</Link>. Les coordonnées doivent être confirmées par le club avant la mise en production.</p>
        </section>
        <section>
          <h2 className="text-3xl text-night">2. Informations recueillies et finalités</h2>
          <p className="mt-3">Lors d’une pré-inscription à l’académie, nous recueillons les informations d’identité et de naissance du jeune, sa catégorie et son poste, les coordonnées du responsable légal, sa commune, ainsi que, si vous les fournissez, des informations médicales et des pièces justificatives. Elles servent à examiner la candidature, organiser les tests, communiquer avec le responsable et assurer le suivi du dossier.</p>
          <p className="mt-3">Le formulaire de contact recueille le nom, le téléphone, éventuellement l’adresse e-mail, le sujet et le contenu du message afin d’y répondre. Les données publiées dans les fiches des joueurs (nom, photo, profil sportif et liens sociaux) sont utilisées pour présenter l’effectif. L’AS Hegra doit obtenir les autorisations appropriées avant de publier des informations ou images concernant un mineur.</p>
        </section>
        <section>
          <h2 className="text-3xl text-night">3. Mineurs et autorisation du responsable</h2>
          <p className="mt-3">Les dossiers d’académie concernent des mineurs et doivent être transmis par leur parent ou représentant légal. Avant de soumettre un dossier, le responsable confirme avoir qualité pour fournir ces informations et autoriser leur utilisation pour le traitement de la candidature. Les notes médicales et pièces d’identité ne doivent être fournies que si elles sont nécessaires au dossier.</p>
        </section>
        <section>
          <h2 className="text-3xl text-night">4. Accès, stockage et partage</h2>
          <p className="mt-3">Les données de candidature et les messages sont accessibles au personnel autorisé chargé du club. Les justificatifs sont prévus dans un espace de stockage privé. Les informations ne sont pas vendues. Elles peuvent être hébergées ou traitées par les prestataires techniques nécessaires au fonctionnement du portail, notamment Supabase. Si vous choisissez de partager un lien via WhatsApp ou d’utiliser une vidéo YouTube intégrée, ces services appliquent leurs propres politiques de confidentialité.</p>
          <p className="mt-3">Le code de suivi et le numéro de téléphone du responsable servent à retrouver le statut d’un dossier. Ne partagez pas ces éléments avec des personnes non autorisées. Le statut et le message associé ne doivent être communiqués qu’au responsable qui détient ces informations.</p>
        </section>
        <section>
          <h2 className="text-3xl text-night">5. Conservation et sécurité</h2>
          <p className="mt-3">Les données sont conservées uniquement le temps nécessaire au traitement du dossier, aux obligations du club et au suivi administratif, puis supprimées ou anonymisées. Le club doit définir et appliquer une durée de conservation précise pour les inscriptions, les dossiers refusés, les justificatifs et les messages.</p>
          <p className="mt-3">L’AS Hegra met en œuvre des mesures raisonnables de sécurité et limite l’accès aux personnes autorisées. Aucun service en ligne ne pouvant garantir une sécurité absolue, évitez d’envoyer des informations médicales ou documents qui ne sont pas demandés.</p>
        </section>
        <section>
          <h2 className="text-3xl text-night">6. Vos demandes</h2>
          <p className="mt-3">Le responsable légal ou la personne concernée peut demander l’accès, la correction ou la suppression des informations, ou retirer son autorisation lorsque cela est applicable, en contactant le club et en précisant le code de suivi. Certaines informations peuvent devoir être conservées pour terminer une procédure ou répondre à une obligation légale. Le club vérifiera l’identité et la qualité du demandeur avant d’agir.</p>
        </section>
        <section>
          <h2 className="text-3xl text-night">7. Cookies et fonctionnement hors ligne</h2>
          <p className="mt-3">Le portail est une application web installable (PWA) et peut mettre en cache certains fichiers statiques pour accélérer l’affichage ou permettre l’ouverture de la coquille de l’application hors ligne. Cette mise en cache ne doit pas être utilisée pour stocker des pièces justificatives privées. Les polices et contenus intégrés provenant de services tiers peuvent entraîner des échanges avec ces services lorsque vous êtes en ligne.</p>
        </section>
        <section>
          <h2 className="text-3xl text-night">8. Modifications et validation</h2>
          <p className="mt-3">Cette page est un projet de notice rédigé à partir des fonctionnalités prévues du portail. Avant sa publication, l’AS Hegra doit confirmer les coordonnées du responsable, les prestataires effectivement utilisés, les durées de conservation, les modalités d’exercice des droits et la conformité aux règles applicables en République démocratique du Congo.</p>
        </section>
      </article>
    </>
  )
}
