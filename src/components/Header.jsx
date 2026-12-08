const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Now', href: '#now' },
  { name: 'Writing', href: '#writing' },
  { name: 'Work', href: '#work' },
  { name: 'Advisory', href: '/knoxlock' },
  { name: 'Contact', href: '#contact' },
]

export default function Header() {
  return (
    <header className="hidden md:block sticky top-0 z-50 bg-paper/80 backdrop-blur-lg border-b border-cloud/50">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-12 py-5 flex items-center justify-between">
        <a href="/" className="inline-block shrink-0 mr-6 hover:opacity-80 transition-opacity">
          <img
            src="/david-knox-wordmark.svg"
            alt="David Knox"
            className="h-7 w-auto dark:invert"
          />
        </a>

        <nav className="font-sans text-sm lg:text-base font-semibold tracking-wide uppercase" aria-label="Main navigation">
          <ul className="flex items-center gap-3 lg:gap-8 list-none m-0">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-charcoal no-underline hover:text-sky transition-colors duration-200 py-2 px-1"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
