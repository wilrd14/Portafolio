import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import LegalPage from './pages/LegalPage'
import NotFound from './pages/NotFound'
import seo from './seo/seo.json'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <LanguageProvider>
          <div className="min-h-screen flex flex-col text-text-primary dark:text-dark-text-primary">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                {Object.entries(seo.legal).map(([id, page]) => (
                  <Route key={id} path={page.path} element={<LegalPage id={id} />} />
                ))}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </LanguageProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
