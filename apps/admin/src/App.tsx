import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './pages/Login'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import HeroEditor from './pages/editors/HeroEditor'
import AboutEditor from './pages/editors/AboutEditor'
import ServicesEditor from './pages/editors/ServicesEditor'
import TestimonialsEditor from './pages/editors/TestimonialsEditor'
import CaseStudiesEditor from './pages/editors/CaseStudiesEditor'
import BlogEditor from './pages/editors/BlogEditor'
import ExperienceEditor from './pages/editors/ExperienceEditor'
import SkillsEditor from './pages/editors/SkillsEditor'
import SiteSettingsEditor from './pages/editors/SiteSettingsEditor'
import Inbox from './pages/Inbox'

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123'

export default function App() {
  const [authed, setAuthed] = useState(!!sessionStorage.getItem('admin_authed'))

  if (!authed) {
    return <Login onLogin={(pw) => {
      if (pw === ADMIN_PASSWORD) { sessionStorage.setItem('admin_authed', '1'); setAuthed(true) }
      else alert('Incorrect password')
    }} />
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout onLogout={() => { sessionStorage.removeItem('admin_authed'); setAuthed(false) }} />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard"    element={<Dashboard />} />
          <Route path="hero"         element={<HeroEditor />} />
          <Route path="about"        element={<AboutEditor />} />
          <Route path="services"     element={<ServicesEditor />} />
          <Route path="experience"   element={<ExperienceEditor />} />
          <Route path="case-studies" element={<CaseStudiesEditor />} />
          <Route path="testimonials" element={<TestimonialsEditor />} />
          <Route path="skills"       element={<SkillsEditor />} />
          <Route path="blog"         element={<BlogEditor />} />
          <Route path="site-settings" element={<SiteSettingsEditor />} />
          <Route path="inbox"        element={<Inbox />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
