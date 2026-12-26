import { Routes, Route } from 'react-router'

import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ScrollManager from './components/ScrollManager.jsx'

import AssessmentPage from './pages/AssessmentPage.jsx'
import YogaPage from './pages/YogaPage.jsx'
import StripeSandboxPage from './pages/StripeSandboxPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ConservationEventsPage from './pages/ConservationEventsPage.jsx'
import DivingPage from './pages/DivingPage.jsx'
import VideosPage from './pages/VideosPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

export default function App() {
  return (
    <>
      <ScrollManager />
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/assessment" element={<AssessmentPage />} />
          <Route path="/yoga" element={<YogaPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/diving" element={<DivingPage />} />
          <Route path="/diving/padi" element={<DivingPage agency="padi" />} />
          <Route path="/diving/dan" element={<DivingPage agency="dan" />} />
          <Route path="/conservation" element={<ConservationEventsPage />} />
          <Route path="/payments/sandbox" element={<StripeSandboxPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}
