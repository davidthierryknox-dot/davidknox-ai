import { useRef, useCallback, useEffect, useState } from 'react'

function Headshot() {
  const [auraActive, setAuraActive] = useState(false)
  const avatarRef = useRef(null)
  const clickCount = useRef(0)
  const clickTimer = useRef(null)

  const openLinkedIn = useCallback(() => {
    window.open('https://www.linkedin.com/in/davidthierryknox/', '_blank', 'noopener,noreferrer')
  }, [])

  // One click toggles the aura; a second click within 1.5s opens LinkedIn.
  const handleClick = useCallback(() => {
    clickCount.current += 1
    if (clickCount.current === 1) {
      setAuraActive((prev) => !prev)
      clickTimer.current = setTimeout(() => {
        clickCount.current = 0
      }, 1500)
    } else {
      clearTimeout(clickTimer.current)
      clickCount.current = 0
      openLinkedIn()
    }
  }, [openLinkedIn])

  useEffect(() => {
    if (!auraActive) return
    const handleClickOutside = (e) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target)) setAuraActive(false)
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [auraActive])

  return (
    <div className="relative shrink-0" ref={avatarRef}>
      <div
        className={`absolute inset-0 -m-2 rounded-full bg-sky blur-xl transition-opacity duration-300 ${auraActive ? 'opacity-40' : 'opacity-12'}`}
      />
      <div
        className={`relative block w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-[3px] p-2 bg-paper cursor-pointer transition-all duration-300 ${auraActive ? 'border-sky shadow-[0_0_30px_rgba(122,154,184,0.5)]' : 'border-cloud shadow-[0_4px_20px_rgba(35,30,26,0.15)]'}`}
        onClick={handleClick}
      >
        <img
          src="/david-knox-headshot.jpg"
          alt="David Knox"
          className={`w-full h-full object-cover object-[40%_22%] rounded-full scale-110 transition-[filter] duration-500 ${auraActive ? 'grayscale' : ''}`}
        />
      </div>
    </div>
  )
}

export default function About() {
  // The photo stays hidden until someone clicks "About" (the nav link or the heading).
  const [showPhoto, setShowPhoto] = useState(false)

  useEffect(() => {
    const onClick = (e) => {
      if (e.target.closest && e.target.closest('a[href="#about"]')) setShowPhoto(true)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <section id="about" className="py-4 md:py-6 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="bento-card reveal">
          <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
            {showPhoto && (
              <div className="animate-fade-in">
                <Headshot />
              </div>
            )}
            <div className="max-w-2xl">
              <h2 className="font-serif text-[clamp(1.75rem,5vw,2.441rem)] font-semibold text-charcoal tracking-[-0.01em] leading-snug mb-4">
                <button
                  type="button"
                  onClick={() => setShowPhoto((v) => !v)}
                  aria-expanded={showPhoto}
                  className="font-[inherit] text-inherit bg-transparent border-0 p-0 cursor-pointer hover:text-sky transition-colors"
                >
                  About
                </button>
              </h2>
              <p className="text-wood">
                A systems thinker drawn to messy problems where big ideas, data and human decisions collide.
                First principles, evidence and clear trade-offs over hype.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
