import { useState, useEffect, useRef } from "react";

import "./App.css";

function getTimeLeft() {
  const targetDate = new Date(2027, 2, 4, 0, 0, 0).getTime();
  const difference = Math.max(0, targetDate - Date.now());

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function App() {
    const audioRef = useRef(null);
const [isMusicPlaying, setIsMusicPlaying] = useState(false);


  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  // Wedding countdown
  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);
  const toggleMusic = async () => {
  if (!audioRef.current) return;

  if (audioRef.current.paused) {
    try {
      await audioRef.current.play();
      setIsMusicPlaying(true);
    } catch (error) {
      setIsMusicPlaying(false);
      console.error("Music playback failed:", error);
      alert("Music could not play. Please check that public/music/wedding-song.mp3 exists and is a valid MP3 file.");
    }
  } else {
    audioRef.current.pause();
    setIsMusicPlaying(false);
  }
};

  // Reveal invitation sections when scrolling
  useEffect(() => {
    if (!isOpen) return;

    const revealSelectors = [
      ".wedding-card",
      ".save-date-section",
      ".countdown-section",
      ".wedding-timeline",
      ".venue-section",
       ".wedding-blessings-section",
    ];

    let observer;

    // Wait until React has rendered the opened invitation
    const frameId = window.requestAnimationFrame(() => {
      const elements = document.querySelectorAll(
        revealSelectors.join(", ")
      );

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");

              // Reveal each section once
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -30px 0px",
        }
      );

      elements.forEach((element) => {
        observer.observe(element);
      });
    });
     return () => {
      window.cancelAnimationFrame(frameId);

      if (observer) {
        observer.disconnect();
      }
    };
  }, [isOpen]);

   // Open the invitation and start wedding music
  const openInvitation = () => {
    if (!isOpening && !isOpen) {
      // Start music directly from this user click (browser autoplay policy).
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => setIsMusicPlaying(true))
          .catch((error) => {
            setIsMusicPlaying(false);
            console.error("Music playback failed:", error);
          });
      }

      setIsOpening(true);

      window.setTimeout(() => {
        setIsOpen(true);
      }, 650);
    }
  };

  // Close the invitation
  const closeInvitation = () => {
    setIsOpen(false);
    setIsOpening(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Falling wedding decorations
  const fallingItems = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 12}s`,
    duration: `${7 + Math.random() * 8}s`,
    size: `${12 + Math.random() * 15}px`,
    symbol: ["🌸", "🌿", "🍃", "✿", "✨"][i % 5],
  }));

  // Opening page falling decorations
const openingItems = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 12}s`,
  duration: `${8 + Math.random() * 8}s`,
  size: `${12 + Math.random() * 16}px`,
  symbol: ["☘︎", "✧", "✴︎", "♡", "✦", "♢", "𑣲⋆"][i % 7],
}));
  return (
    <main className="wedding-screen">



    <audio
  ref={audioRef}
  src="/images/music/wedding-song.mp3"
  loop
  preload="auto"
  onPlay={() => setIsMusicPlaying(true)}
  onPause={() => setIsMusicPlaying(false)}
  onError={() => {
    setIsMusicPlaying(false);
    console.error("Could not load /images/music/wedding-song.mp3. Check the file location and filename.");
  }}
/>

<button
  className="music-toggle"
  onClick={toggleMusic}
  aria-label="Toggle wedding music"
>
  {isMusicPlaying ? "♫" : "♪"}
</button>
      {!isOpen ? (
        /* FIRST PAGE: INVITATION ENVELOPE */
        <div
          className={`invitation-envelope ${
            isOpening ? "doors-opening" : ""
          }`}
        >
      <div className="opening-falling-decorations">
  {openingItems.map((item) => (
    <span
      key={item.id}
      className="opening-falling-item"
      style={{
        left: item.left,
        animationDelay: item.delay,
        animationDuration: item.duration,
        fontSize: item.size,
      }}
    >
      {item.symbol}
    </span>
  ))}
</div>
          <img
            src="/images/invitation-envelope.jpeg"
            alt="Wedding invitation envelope"
            className="envelope-image"
          />



          {/* Clickable area over the seal */}
          <button
            className="seal-click-area"
            onClick={openInvitation}
            disabled={isOpening}
            aria-label="Touch the seal to open the invitation"
          />

          {!isOpening && (
            <p className="tap-text">
              Touch the seal to open
            </p>
          )}

          {/* Envelope opening overlay */}
          <div
            className="opening-overlay"
            aria-hidden="true"
          />
        </div>
      ) : (
        <section className="opened-invitation">
          {/* MAIN WEDDING CARD */}
          <article className="wedding-card">
            {/* TOP AREA FALLING FLOWERS */}
<div className="falling-decoration">
  {fallingItems.map((item) => (
    <span
      key={item.id}
      className="falling-item"
      style={{
        left: item.left,
        animationDelay: item.delay,
        animationDuration: item.duration,
        fontSize: item.size,
      }}
    >
      {item.symbol}
    </span>
  ))}
</div>
            <div className="card-corner corner-top-left">❄︎</div>
            <div className="card-corner corner-top-right">✭</div>
            <div className="card-corner corner-bottom-left">❧</div>
            <div className="card-corner corner-bottom-right">✪</div>

            <div className="card-flower">⃝💍</div>

            <p className="card-top">
              TOGETHER WITH THEIR FAMILIES
            </p>

            <p className="card-intro">
              REQUEST THE PLEASURE OF YOUR PRESENCE
            </p>

            <h1 className="bride-groom">
              <span className="person-name">Sri Balaji</span>
              <span className="weds-text">weds</span>
              <span className="person-name">Yuvarani</span>
            </h1>

            <div className="card-divider">
              ✧ ───── ❤︎ ───── ✧
            </div>
             <p className="card-quote">
              “United in love, surrounded by grace, we invite you to
              witness the beginning of our forever.”
            </p>

            <div className="couple-photo-ring">
              <img
                src="/images/couple.jpeg"
                alt="Sri Balaji and Yuvarani"
                onError={(event) => {
                  event.currentTarget.style.display = "none";

                  const placeholder =
                    event.currentTarget.nextElementSibling;

                  if (placeholder) {
                    placeholder.style.display = "flex";
                  }
                }}
              />
  <div className="photo-placeholder">
                <span>SY</span>
                <small>Our Forever</small>
              </div>
            </div>

            <p className="card-footer">
              TWO HEARTS · ONE BEAUTIFUL JOURNEY
            </p>

            <div className="card-bottom-flower">𓆩♡𓆪</div>
          </article>



          {/* SAVE THE DATE */}
          <section className="save-date-section">
            <div className="save-date-decoration decoration-one">
              ❀
            </div>

            <div className="save-date-decoration decoration-two">
              ✮
            </div>

            <p className="date-quote">
              Date written in our hearts forever...
            </p>

            <article className="save-date-card">
              <div className="heart-card-content">
                <p className="save-date-title">
                  SAVE THE DATE
                </p>

                <div className="date-divider">
                  <span>✧</span>
                </div>

                <p className="date-day">Thursday</p>
                <h2 className="date-number">4</h2>
                <p className="date-month">MARCH</p>
                <p className="date-year">2027</p>

                <div className="date-bottom-ornament">
                  ❀
                </div>
              </div>
            </article>
  <p className="date-footer">
              Together is a beautiful place to be!
            </p>
          </section>

          {/* WEDDING COUNTDOWN */}
          <section
            className="countdown-section"
            aria-label="Wedding countdown"
          >
            <div className="countdown-flower countdown-flower-left">
              ✶
            </div>

            <div className="countdown-flower countdown-flower-right">
              ؛༊
            </div>

            <div className="countdown-content">
              <p className="countdown-eyebrow">
                OUR FOREVER BEGINS
              </p>

              <h2 className="countdown-title">
                The Countdown Begins
              </h2>

              <div className="countdown-divider">
                <span>♥</span>
              </div>

              <p className="countdown-description">
                Every second brings us closer to forever
              </p>

              <div className="countdown-timer">
                <div className="countdown-box">
                  <span>{timeLeft.days}</span>
                  <p>Days</p>
                </div>

                <div className="countdown-box">
                  <span>
                    {String(timeLeft.hours).padStart(2, "0")}
                  </span>
                  <p>Hours</p>
                </div>

                <div className="countdown-box">
                  <span>
                    {String(timeLeft.minutes).padStart(2, "0")}
                  </span>
                  <p>Minutes</p>
                </div>
                 <div className="countdown-box">
                  <span>
                    {String(timeLeft.seconds).padStart(2, "0")}
                  </span>
                  <p>Seconds</p>
                </div>
              </div>

              <p className="countdown-date">
                04 · MARCH · 2027
              </p>

              <p className="countdown-signature">
                One love, one life, endless memories
              </p>
            </div>
          </section>


{/* WEDDING VIDEO SECTION */}
<section className="wedding-video-section">

  <div className="wedding-video-heading">
    <p className="video-eyebrow">
      A BEAUTIFUL BEGINNING
    </p>

    <h2>Our Special Moments</h2>

    <span className="video-divider">
      ✧ ── ♡ ── ✧
    </span>

    <p className="video-description">
      A little glimpse of our beautiful journey together
    </p>
  </div>

  <div className="wedding-video-wrapper">
    <video
      className="wedding-video"
      controls
      playsInline
      preload="metadata"
    >
      <source
        src="/videos/wedding-clip.mp4"
        type="video/mp4"
      />
      Your browser does not support video playback.
    </video>
  </div>

  <p className="video-footer">
    Celebrating Together ♡
  </p>

</section>

          {/* WEDDING TIMELINE */}
          <section className="wedding-timeline">
            <div className="timeline-heading">  
              <p className="timeline-eyebrow">
                THE CELEBRATION
              </p>

              <h2>Wedding Timeline</h2>

              <span className="timeline-heading-flower">
                𑣲⋆
              </span>

              <p className="timeline-intro">
                Two beautiful moments, one unforgettable beginning.
              </p>
            </div>

            <div className="timeline-list">
              {/* RECEPTION */}
              <div className="timeline-item">
                <div className="timeline-marker">
                  <span className="timeline-dot" />
                </div>

                <div className="timeline-details">
                  <p className="timeline-date">
                    MARCH 03, 2027, 7:00 PM ONWARDS
                  </p>

                  <h3>Reception</h3>
 <p className="timeline-message">
                    We Welcome You...♡
                  </p>

                  <span className="timeline-ornament">
                    ✧ ☘︎ ✧
                  </span>
                </div>
              </div>




              {/* WEDDING CEREMONY */}
              <div className="timeline-item">
                <div className="timeline-marker">
                  <span className="timeline-dot" />
                </div>

                <div className="timeline-details">
                  <p className="timeline-date">
                    MARCH 04, 2027, 8:00 AM
                  </p>

                  <h3>Wedding Ceremony</h3>

                  <p className="timeline-message">
                    Your presence means a lot!
                  </p>

                  <span className="timeline-ornament">
                    ✧ ☘︎ ✧
                  </span>
                </div>
              </div>
            </div>
          </section>
           {/* WEDDING VENUE */}
          <section className="venue-section">
            <p className="venue-eyebrow">
              JOIN US IN CELEBRATION
            </p>

            <h2 className="venue-title">Venue</h2>

            <span className="venue-divider">
              ✧ ── ♡ ── ✧
            </span>

            <div className="venue-icon">🔎</div>

            <h3 className="venue-name">
              Sri Krishna Mahal
            </h3>

            <p className="venue-address">
              Neykkarapatti,
              <br />
              Salem, Tamil Nadu
            </p>

            <p className="venue-message">
              We look forward to celebrating our special day with you.
            </p>

            <a
              className="venue-button"
              href="https://www.google.com/maps/search/?api=1&query=Sri+Krishna+Mahal+Neykkarapatti+Salem+Tamil+Nadu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Sri Krishna Mahal on Google Maps"
            >
              <span className="venue-button-icon">↗</span>
              VIEW LOCATION
            </a>

            <p className="venue-footer">
              Your presence is our greatest gift
            </p>
              {/* Decorative corners */}
            <span className="venue-decoration corner-top-left">
              ⋆.˚ ☾⭒.˚
            </span>

          

            <span className="venue-decoration corner-bottom-right">
              ⋆.˚ ☾⭒.˚
            </span>
          </section>
          



          
        </section>
      )}
    </main>
  );
}

export default App;
          