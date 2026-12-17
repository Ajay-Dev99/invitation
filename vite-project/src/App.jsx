import { useState } from 'react';
import { Countdown } from './components/Countdown';
import { GalleryLightbox } from './components/GalleryLightbox';
import { CalendarIcon, CloseIcon, MapPinIcon, MenuIcon } from './components/Icons';
import { InvitationCover } from './components/InvitationCover';
import { MusicPlayer } from './components/MusicPlayer';
import { weddingData } from './data/weddingData';
import { useWeddingMusic } from './hooks/useWeddingMusic';

const NAV_ITEMS = [
  { href: '#invitation', label: 'Invitation' },
  { href: '#couple', label: 'Couple' },
  { href: '#events', label: 'Schedule' },
  { href: '#gallery', label: 'Gallery' },
];

function downloadCalendarInvite() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//VismayaAndAjayDev//WeddingInvitation//EN',
    'BEGIN:VEVENT',
    'UID:ajay-vismaya-20270124@wedding',
    'DTSTAMP:20261209T000000Z',
    'DTSTART:20270124T110000',
    'DTEND:20270124T150000',
    `SUMMARY:${weddingData.coupleNames} — Our Wedding Celebration`,
    `LOCATION:${weddingData.invitation.venueName}, ${weddingData.invitation.venueAddress}`,
    `DESCRIPTION:${weddingData.hero.tagline}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Ajay-Weds-Vismaya.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function App() {
  const [coverOpen, setCoverOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const music = useWeddingMusic(weddingData.music.customAudioUrl);

  const handleOpenInvitation = () => {
    setCoverOpen(true);
    music.play();
  };

  const gallery = weddingData.gallery;
  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevPhoto = () =>
    setLightboxIndex((i) => (i === 0 ? gallery.length - 1 : i - 1));
  const nextPhoto = () =>
    setLightboxIndex((i) => (i === gallery.length - 1 ? 0 : i + 1));

  return (
    <>
      <InvitationCover
        isOpen={coverOpen}
        data={weddingData}
        onOpen={handleOpenInvitation}
      />

      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand-mark">
            {weddingData.monogram}
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="hero-script">We’re Getting Married</p>
              <h1 className="hero-title">{weddingData.coupleNames}</h1>
              <p className="hero-tagline">{weddingData.hero.tagline}</p>

              <div className="hero-meta">
                <span>
                  <CalendarIcon size={15} />
                  {weddingData.displayDate}
                </span>
                <span>
                  <MapPinIcon size={15} />
                  {weddingData.location}
                </span>
              </div>

              <div className="hero-cta-row">
                <a href="#invitation" className="btn btn-primary">
                  View Invitation
                </a>
                <a href="#gallery" className="btn btn-outline">
                  Our Gallery
                </a>
              </div>

              <Countdown targetISO={weddingData.weddingDateISO} />
            </div>

            <div className="hero-frame">
              <img
                src={weddingData.hero.image}
                alt={weddingData.hero.imageAlt}
              />
            </div>
          </div>
        </section>

        {/* Formal Invitation */}
        <section id="invitation" className="section section-alt">
          <div className="container">
            <article className="invitation-card">
              <span className="eyebrow">{weddingData.invitation.eyebrow}</span>
              <p className="section-subtitle">{weddingData.invitation.opening}</p>
              <p className="invitation-hosts">{weddingData.invitation.hosts}</p>
              <p className="section-subtitle">{weddingData.invitation.body}</p>

              <div className="floral-divider" aria-hidden="true">
                ✦
              </div>

              <h2 className="invitation-names">{weddingData.coupleNames}</h2>

              <div className="invitation-details-grid">
                <div>
                  <div className="invitation-detail-label">Date &amp; Time</div>
                  <div className="invitation-detail-value">
                    {weddingData.displayDate}
                  </div>
                  <div className="section-subtitle">
                    ({weddingData.malayalamDate})
                  </div>
                  <div className="section-subtitle">
                    Wedding Ceremony: {weddingData.invitation.ceremonyTime}
                  </div>
                </div>

                <div>
                  <div className="invitation-detail-label">Venue</div>
                  <div className="invitation-detail-value">
                    {weddingData.invitation.venueName}
                  </div>
                  <div className="section-subtitle">
                    {weddingData.invitation.venueAddress}
                  </div>
                </div>
              </div>

              <div className="hero-cta-row" style={{ justifyContent: 'center', marginBottom: 0 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={downloadCalendarInvite}
                >
                  <CalendarIcon size={16} />
                  Add to Calendar
                </button>
                <a
                  href={weddingData.invitation.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  <MapPinIcon size={16} />
                  View Directions
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* Bride & Groom */}
        <section id="couple" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Meet Us</span>
              <h2 className="section-title">The Bride &amp; Groom</h2>
              <p className="section-subtitle">
                We are so excited to share our next chapter with the people we love most.
              </p>
            </div>

            <div className="couple-grid">
              {[weddingData.bride, weddingData.groom].map((person) => (
                <article key={person.name} className="person-card">
                  <div className="person-photo-wrap">
                    <img src={person.image} alt={person.imageAlt} loading="lazy" />
                  </div>
                  <div className="person-body">
                    <span className="person-role">{person.role}</span>
                    <h3 className="person-name">{person.name}</h3>
                    <p className="person-parents">{person.parents}</p>
                    <p className="person-bio">{person.bio}</p>
                    <blockquote className="person-quote">{person.quote}</blockquote>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Wedding Schedule */}
        <section id="events" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">The Celebrations</span>
              <h2 className="section-title">Celebration Schedule</h2>
              <p className="section-subtitle">
                Here is everything we have planned for our celebration together.
              </p>
            </div>

            <div className="events-grid">
              {weddingData.events.map((event) => (
                <article key={event.id} className="event-card">
                  <div>
                    <span className="event-time">{event.time}</span>
                    <h3 className="event-title">{event.title}</h3>
                    <p className="event-location">{event.location}</p>
                    <p className="event-desc">{event.description}</p>
                  </div>
                  <div
                    className="event-attire"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}
                  >
                    <span>{event.attire}</span>
                    {event.mapUrl && (
                      <a
                        href={event.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          color: 'var(--gold)',
                          fontWeight: 600,
                        }}
                      >
                        <MapPinIcon size={14} />
                        Directions
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Photo Gallery */}
        <section id="gallery" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Captured Moments</span>
              <h2 className="section-title">Our Gallery</h2>
              <p className="section-subtitle">
                Tap any photograph to view it in full screen.
              </p>
            </div>

            <div className="gallery-grid">
              {gallery.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  className={`gallery-item ${photo.aspect === 'wide' ? 'is-wide' : ''}`}
                  onClick={() => openLightbox(index)}
                  aria-label={`Open photo: ${photo.caption}`}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <span className="gallery-caption-bar">{photo.caption}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="footer-monogram">{weddingData.monogram}</p>
        <p className="footer-hashtag">
          {weddingData.displayDate} · {weddingData.hashtag}
        </p>
        <p className="section-subtitle">
          With love, Ajay and Vismaya
        </p>
      </footer>

      <MusicPlayer
        title={weddingData.music.title}
        isPlaying={music.isPlaying}
        isMuted={music.isMuted}
        onTogglePlay={music.togglePlay}
        onToggleMute={music.toggleMute}
      />

      <GalleryLightbox
        items={gallery}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={prevPhoto}
        onNext={nextPhoto}
      />
    </>
  );
}

export default App;
