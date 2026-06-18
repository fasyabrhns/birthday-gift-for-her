import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./MemoriesScreen.css";

type MemoriesScreenProps = {
  herName: string;
  onContinue: () => void;
};

type Memory = {
  src: string;
  title: string;
  caption: string;
  date?: string;
  featured?: boolean;
  rotation: string;
};

const MEMORIES: Memory[] = [
  {
    src: "/images/special-day/kenangan/WhatsApp Image 2026-06-17 at 22.36.07.jpeg",
    title: "Your Beautiful Eyes",
    caption:
      "Honestly, I can’t look away from your eyes. They’re just so captivating, I could stare at them forever.",
    date: "STARE INTO YOUR EYES",
    featured: true,
    rotation: "-1.5deg",
  },
  {
    src: "/images/special-day/kenangan/WhatsApp Image 2026-06-18 at 05.03.33.jpeg",
    title: "Window Shopping Experts",
    caption: "This is just how we roll at the mall.",
    date: "OUR MALL TRIPS",
    rotation: "1.8deg",
  },
  {
    src: "/images/special-day/kenangan/WhatsApp Image 2026-06-17 at 22.36.01.jpeg",
    title: "Choosing the Shade",
    caption:
      "I always make it my mission to annoy you when you’re super focused on picking the perfect makeup shade.",
    date: "THE MAKEUP STRUGGLE",
    rotation: "-2deg",
  },
  {
    src: "/images/special-day/kenangan/WhatsApp Image 2026-06-17 at 22.36.06.jpeg",
    title: "Cafe Kalcer, Finally!",
    caption:
      "After talking about it for so long, we finally made it to this cool cultural cafe in Tebet.",
    date: "CAFE GOALS ACHIEVED",
    rotation: "1.3deg",
  },
  {
    src: "/images/special-day/kenangan/WhatsApp Image 2026-06-18 at 04.48.46.jpeg",
    title: "My Own Idol",
    caption:
      "Honestly, this is hands down my favorite picture of you. You just look so incredibly pretty here.",
    date: "MY ABSOLUTE FAVORITE",
    featured: true,
    rotation: "-1deg",
  },
  {
    src: "/images/special-day/kenangan/WhatsApp Image 2026-06-18 at 04.48.37.jpeg",
    title: "Beautiful Fails",
    caption:
      "Aku mungkin lupa sebagian percakapannya, tetapi aku selalu ingat bahagianya.",
    date: "OUR FIRST TRY",
    rotation: "2deg",
  },
  {
    src: "/images/special-day/kenangan/WhatsApp Image 2026-06-18 at 04.48.34.jpeg",
    title: "The Origin Story",
    caption:
      "It’s crazy to look back at this one because this is exactly where everything started for us.",
    date: "DAY ONE",
    rotation: "-1.7deg",
  },
  {
    src: "/images/special-day/kenangan/WhatsApp Image 2026-06-17 at 23.52.45.jpeg",
    title: "More to Come",
    caption:
      "We’re literally just getting started and there are still so many more crazy memories we need to make.",
    date: "To be continued...",
    rotation: "1.4deg",
  },
];

function MemoriesScreen({ herName, onContinue }: MemoriesScreenProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const selectedMemory =
    selectedIndex !== null ? MEMORIES[selectedIndex] : null;

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedIndex((currentIndex) => {
          if (currentIndex === null) return 0;

          return (currentIndex + 1) % MEMORIES.length;
        });
      }

      if (event.key === "ArrowLeft") {
        setSelectedIndex((currentIndex) => {
          if (currentIndex === null) return 0;

          return (currentIndex - 1 + MEMORIES.length) % MEMORIES.length;
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  const showPreviousMemory = () => {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null) return 0;

      return (currentIndex - 1 + MEMORIES.length) % MEMORIES.length;
    });
  };

  const showNextMemory = () => {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null) return 0;

      return (currentIndex + 1) % MEMORIES.length;
    });
  };

  const handleLightboxTouchStart = (
    event: React.TouchEvent<HTMLDivElement>,
  ) => {
    const touch = event.touches[0];

    if (!touch) {
      return;
    }

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleLightboxTouchEnd = (
    event: React.TouchEvent<HTMLDivElement>,
  ) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];

    touchStartRef.current = null;

    if (!start || !touch) {
      return;
    }

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) < 50 || Math.abs(deltaY) > 80) {
      return;
    }

    if (deltaX < 0) {
      showNextMemory();
      return;
    }

    showPreviousMemory();
  };

  return (
    <main className="memories-screen">
      <div className="memories-glow memories-glow-one" />
      <div className="memories-glow memories-glow-two" />

      <div className="memories-decorations" aria-hidden="true">
        <span className="memories-decoration decoration-one">✦</span>

        <span className="memories-decoration decoration-two">♡</span>

        <span className="memories-decoration decoration-three">✧</span>

        <span className="memories-decoration decoration-four">♡</span>
      </div>

      <section className="memories-container">
        <header className="memories-heading">
          <p className="memories-eyebrow">✦ Every picture tells our story ✦</p>

          <h1 className="memories-title">
            Our
            <span>Memories</span>
          </h1>

          <p className="memories-description">
            Beberapa potongan kecil dari cerita kita. Mungkin sederhana, but
            somehow they still mean a lot to me, {herName}.
          </p>

          <div className="memories-scroll-hint">
            <span>Scroll untuk melihat cerita kita</span>
            <span className="memories-scroll-arrow">↓</span>
          </div>
        </header>

        <div className="memories-gallery">
          {MEMORIES.map((memory, index) => (
            <article
              key={memory.src}
              className={`memory-card ${
                memory.featured ? "memory-card-featured" : ""
              }`}
              style={
                {
                  "--memory-rotation": memory.rotation,
                  animationDelay: `${index * 90}ms`,
                } as React.CSSProperties
              }
            >
              <button
                type="button"
                className="memory-photo-button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Perbesar foto: ${memory.title}`}
              >
                <div className="memory-photo-wrapper">
                  <img
                    src={memory.src}
                    alt={memory.title}
                    className="memory-photo"
                    loading="lazy"
                  />

                  <div className="memory-photo-overlay">
                    <span>Lihat foto</span>
                    <span aria-hidden="true">♡</span>
                  </div>
                </div>
              </button>

              <div className="memory-card-content">
                {memory.date && <p className="memory-date">{memory.date}</p>}

                <h2>{memory.title}</h2>

                <p className="memory-caption">{memory.caption}</p>
              </div>

              <span className="memory-card-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </article>
          ))}
        </div>

        <section className="memories-final-note">
          <span className="memories-final-heart" aria-hidden="true">
            ♡
          </span>

          <p>Foto-foto ini hanya menyimpan sebagian kecil dari cerita kita.</p>

          <h2>
            My favorite memory will always be every moment spent with you.
          </h2>

          <p>
            Hoping for so many more places to go, laughs to share, and memories
            to make together.
          </p>

          <button
            type="button"
            className="memories-continue-button"
            onClick={onContinue}
          >
            MY WISHES FOR YOU
            <span aria-hidden="true"> →</span>
          </button>
        </section>
      </section>

      {selectedMemory &&
        selectedIndex !== null &&
        createPortal(
        <div
          className="memory-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${selectedMemory.title}`}
          onClick={() => setSelectedIndex(null)}
          onTouchStart={handleLightboxTouchStart}
          onTouchEnd={handleLightboxTouchEnd}
        >
          <button
            type="button"
            className="memory-lightbox-close"
            onClick={() => setSelectedIndex(null)}
            aria-label="Tutup foto"
          >
            ×
          </button>

          <button
            type="button"
            className="memory-lightbox-navigation memory-lightbox-previous"
            onClick={(event) => {
              event.stopPropagation();
              showPreviousMemory();
            }}
            aria-label="Foto sebelumnya"
          >
            ‹
          </button>

          <div
            className="memory-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedMemory.src} alt={selectedMemory.title} />

            <div className="memory-lightbox-text">
              <p>
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(MEMORIES.length).padStart(2, "0")}
              </p>

              <h2>{selectedMemory.title}</h2>

              <span>{selectedMemory.caption}</span>
            </div>
          </div>

          <button
            type="button"
            className="memory-lightbox-navigation memory-lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              showNextMemory();
            }}
            aria-label="Foto berikutnya"
          >
            ›
          </button>
        </div>,
        document.body,
      )}
    </main>
  );
}

export default MemoriesScreen;
