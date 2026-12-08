const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/davidthierryknox',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/davidthierryknox-dot',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/davidknoxonx',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: 'Bluesky',
    href: 'https://bsky.app/profile/davidknoxhere.bsky.social',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/>
      </svg>
    ),
  },
]

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Now', href: '#now' },
  { name: 'Writing', href: '#writing' },
  { name: 'Work', href: '#work' },
  { name: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer id="contact" className="mt-4 md:mt-6 py-8">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="bento-card mb-12 reveal">
          <div className="grid md:grid-cols-2 gap-12">
          {/* Contact CTA */}
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-charcoal tracking-[-0.01em] mb-4">
              Let&apos;s connect
            </h2>
            <p className="text-wood mb-6 max-w-md">
              Whether you&apos;re navigating Nexus in Texas, exploring the edges of AGI,
              or just want to talk about how Pomeranians are the best, I&apos;d love to hear from you.
            </p>
            <a
              href="mailto:david@davidknox.ai"
              className="inline-flex items-center gap-2 font-sans font-semibold text-sky bg-sky/10 hover:bg-sky/20 px-5 py-2.5 rounded-full hover:gap-3 transition-all no-underline"
            >
              david@davidknox.ai
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col md:items-end">
            <nav className="flex flex-wrap gap-6 mb-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-wood hover:text-sky transition-colors font-sans text-sm font-medium no-underline py-2"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-wood/50 hover:text-sky hover:bg-sky/10 rounded-full transition-all duration-200 p-2.5"
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-cloud/50 flex flex-col md:flex-row md:items-center md:justify-between gap-4 font-sans text-sm text-wood">
          <p>&copy; {new Date().getFullYear()} David Knox. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with
            <span className="text-brass">&hearts;</span>
            and
            <a href="https://claude.ai" target="_blank" rel="noopener noreferrer" className="text-sky hover:underline">Claude</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
