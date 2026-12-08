import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

const GALLERY_IMAGES = [
  { src: '/images/gallery/citygal4.jpg', alt: 'Packed bar watching football on the big screens at City Tavern' },
  { src: '/images/gallery/citygal5.jpg', alt: 'The legendary slushy bar machines up close at City Tavern' },
  { src: '/images/gallery/citygal10.jpg', alt: 'City Tavern team cooking at an outdoor event' },
  { src: '/images/gallery/citygal11.jpg', alt: 'Bartender holding up two Modelos at City Tavern' },
  { src: '/images/gallery/citygal6.jpg', alt: 'DJ at the decks in front of the Tiger in Your Tank neon sign' },
  { src: '/images/gallery/citygal12.jpg', alt: 'DJ spinning at the turntables during a City Tavern event' },
  { src: '/images/gallery/citygal7.jpg', alt: 'Host on the mic at karaoke night at City Tavern' },
  { src: '/images/gallery/citygal8.jpg', alt: 'Guest belting it out at karaoke night' },
  { src: '/images/gallery/citygal13.jpg', alt: 'Guests singing karaoke at City Tavern' },
  { src: '/images/gallery/citygal1.jpg', alt: 'Two friends smiling at karaoke night at City Tavern' },
  { src: '/images/gallery/citygal14.jpg', alt: 'Two guests enjoying a night out at City Tavern' },
  { src: '/images/gallery/citygal3.jpg', alt: 'Two regulars hanging out at the bar in front of the tap wall' },
  { src: '/images/gallery/citygal15.jpg', alt: 'Two guests smiling at City Tavern' },
  { src: '/images/gallery/citygal17.jpg', alt: 'Group of four friends at City Tavern' },
  { src: '/images/gallery/citygal16.jpg', alt: 'Packed house crowd scene on game day at City Tavern' },
  { src: '/images/gallery/citygal2.jpg', alt: 'Bartender pouring drinks behind the bar' },
]

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  function openLightbox(index) {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  if (GALLERY_IMAGES.length === 0) return null

  return (
    <section id="gallery" className="py-20 md:py-28 bg-blue-dark scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-display uppercase tracking-widest text-orange-brand text-sm mb-3">The Vibe</p>
          <h2 className="font-display font-black uppercase text-white text-4xl md:text-5xl mb-4">Gallery</h2>
          <div className="w-16 h-1 bg-orange-brand mx-auto mb-6 rounded-full" />
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {GALLERY_IMAGES.map((image, i) => (
            <button
              key={i}
              type="button"
              onClick={() => openLightbox(i)}
              className="aspect-square rounded-lg overflow-hidden border border-white/10 hover:border-orange-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-brand transition-all duration-200 group"
              aria-label={`View photo: ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>

        {/* Instagram link */}
        <div className="mt-10 text-center">
          <a
            href="https://www.instagram.com/CityTavernGreenvilleSC/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-orange-brand hover:text-white transition-colors font-display uppercase tracking-widest text-sm"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            Follow us @CityTavernGreenvilleSC
          </a>
        </div>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={GALLERY_IMAGES}
      />
    </section>
  )
}
