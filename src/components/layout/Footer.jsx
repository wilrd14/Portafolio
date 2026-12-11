import { Link, useLocation } from 'react-router-dom'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { useLanguage } from '../../context/LanguageContext'
import { cn } from '../../utils/cn'

const legalLinks = [
  { to: '/terms', label: 'Terms of Service' },
  { to: '/privacy', label: 'Privacy Policy' },
]

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/wilrd14',
    icon: GithubIcon,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/williams-rafael/',
    icon: LinkedinIcon,
  },
]

export default function Footer() {
  const { t } = useLanguage()
  const { pathname } = useLocation()

  return (
    <footer
      className={cn(
        'border-t border-border dark:border-dark-border',
        'bg-surface/60 dark:bg-dark-surface/60'
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <img src="/brand/logo-principal-oscuro.svg" alt="Williams" className="h-6 w-auto dark:hidden" />
            <img src="/brand/logo-principal-blanco.svg" alt="Williams" className="h-6 w-auto hidden dark:block" />
            <div>
            <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
              &copy; {new Date().getFullYear()} Williams R. Villavizar.
            </p>
            <p className="text-xs text-text-secondary/60 dark:text-dark-text-secondary/60 mt-1">
              {t('footer.builtWith') || 'Built with React + Tailwind CSS'}
            </p>
            <nav aria-label="Legal" className="mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
              {legalLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  aria-current={pathname === to ? 'page' : undefined}
                  className={cn(
                    'text-xs hover:text-accent dark:hover:text-dark-accent',
                    pathname === to
                      ? 'text-accent dark:text-dark-accent'
                      : 'text-text-secondary/70 dark:text-dark-text-secondary/70',
                  )}
                >
                  {label}
                </Link>
              ))}
            </nav>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'min-h-11 min-w-11 inline-flex items-center justify-center rounded-lg transition-colors duration-200',
                  'text-text-secondary dark:text-dark-text-secondary',
                  'hover:text-accent dark:hover:text-dark-accent',
                  'hover:bg-accent/10 dark:hover:bg-dark-accent/10'
                )}
                aria-label={name}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
