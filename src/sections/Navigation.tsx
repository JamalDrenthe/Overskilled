import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { Menu, X } from 'lucide-react'
import gsap from 'gsap'
import { useLanguage } from '../lib/i18n'
import { useQuoteModal } from '../components/QuoteModal'

export default function Navigation() {
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { lang, setLang, t } = useLanguage()
  const { openQuoteModal } = useQuoteModal()
  const navigate = useNavigate()
  const location = useLocation()

  const isServicesPage =
    location.pathname === '/services' || location.pathname === '/diensten'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(navRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.1 })
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [mobileOpen]);

  const scrollToHomeSection = (id: string) => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        if (id === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
          const el = document.getElementById(id)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }
      }, 120)
      return
    }
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const goToServicesPage = () => {
    setMobileOpen(false)
    if (!isServicesPage) {
      navigate('/services')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 opacity-0"
      style={{
        background: scrolled || mobileOpen ? 'rgba(10, 10, 26, 0.92)' : 'transparent',
        backdropFilter: scrolled || mobileOpen ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled || mobileOpen ? 'blur(12px)' : 'none',
        borderBottom: scrolled || mobileOpen ? '1px solid #333366' : '1px solid transparent',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-12 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollToHomeSection('hero')}
          className="text-off-white font-extrabold text-xl tracking-[0.08em] font-sans hover:text-accent-lime transition-colors"
        >
          OVERSKILLED
        </button>

        <button
          ref={menuButtonRef}
          type="button"
          className="text-off-white p-2 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-lime"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={lang === 'nl' ? 'Menu' : 'Navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="overskilled-navigation"
        >
          {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="overskilled-navigation" className="bg-dark/95 backdrop-blur-xl border-t border-border-os px-6 py-6 flex flex-col gap-4 max-h-[calc(100dvh-5rem)] overflow-y-auto md:absolute md:right-8 md:top-full md:w-80 md:rounded-b-2xl md:border md:shadow-xl">
          <button
            type="button"
            onClick={() => scrollToHomeSection('hero')}
            className="text-secondary-text hover:text-off-white transition-colors text-left font-sans text-base"
          >
            {t.nav.home}
          </button>

          <button
            type="button"
            onClick={goToServicesPage}
            className="flex items-center justify-between text-off-white hover:text-accent-lime transition-colors text-left font-sans text-base font-medium"
          >
            <span>{t.nav.services}</span>
            <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-accent-lime text-dark">
              {t.nav.newBadge}
            </span>
          </button>

          <button
            type="button"
            onClick={() => scrollToHomeSection('pricing')}
            className="text-secondary-text hover:text-off-white transition-colors text-left font-sans text-base"
          >
            {t.nav.pricing}
          </button>

          <button
            type="button"
            onClick={() => scrollToHomeSection('social-proof')}
            className="text-secondary-text hover:text-off-white transition-colors text-left font-sans text-base"
          >
            {t.nav.results}
          </button>

          <div
            className="inline-flex items-center rounded-full p-0.5 self-start bg-surface border border-border-os"
            role="group"
            aria-label={t.nav.langLabel}
          >
            <button
              type="button"
              onClick={() => setLang('nl')}
              aria-pressed={lang === 'nl'}
              className={`px-2 py-1 rounded-full text-[11px] font-mono font-semibold transition-all ${
                lang === 'nl'
                  ? 'bg-accent-lime text-dark'
                  : 'text-secondary-text hover:text-off-white'
              }`}
            >
              NL
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 rounded-full text-[11px] font-mono font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-accent-lime text-dark'
                  : 'text-secondary-text hover:text-off-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              openQuoteModal()
            }}
            className="bg-accent-lime text-dark font-semibold text-sm px-6 py-3.5 rounded-[10px] w-full mt-2 font-sans"
          >
            {t.nav.cta}
          </button>
        </div>
      )}
    </nav>
  )
}
