import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AuthProvider } from './context/AuthContext'
import { PublicLayout } from './components/Layout'
import Home from './pages/public/Home'
import Club from './pages/public/Club'
import News, { ArticleDetail } from './pages/public/News'
import Academy from './pages/public/Academy'
import Contact from './pages/public/Contact'
import Effectif from './pages/public/Effectif'
import Privacy from './pages/public/Privacy'
import { AcademyAdmin, AdminLayout, AdminLogin, CrudPage, Dashboard, HomeSlidesAdmin, MessagesAdmin, PartnersAdmin, ProtectedRoute } from './pages/admin/Admin'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" richColors />
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/club" element={<Club />} />
            <Route path="/effectif" element={<Effectif />} />
            <Route path="/actualites" element={<News />} />
            <Route path="/actualites/:slug" element={<ArticleDetail />} />
            <Route path="/academie" element={<Academy />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/confidentialite" element={<Privacy />} />
          </Route>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="academie" element={<AcademyAdmin />} />
            <Route path="actualites" element={<CrudPage type="Actualités" />} />
            <Route path="matchs" element={<CrudPage type="Matchs" />} />
            <Route path="banniere" element={<HomeSlidesAdmin />} />
            <Route path="partenaires" element={<PartnersAdmin />} />
            <Route path="messages" element={<MessagesAdmin />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
