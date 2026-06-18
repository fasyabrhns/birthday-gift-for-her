import { useState } from "react";
import "./GiftScreen.css";

type GiftScreenProps = {
  onContinue: () => void;
  onGiftOpened?: () => void;
};

const CONFETTI_ITEMS = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${5 + ((index * 17) % 90)}%`,
  delay: `${(index % 8) * 0.12}s`,
  duration: `${2.2 + (index % 5) * 0.3}s`,
  rotation: `${(index * 47) % 360}deg`,
}));

function GiftScreen({ onContinue, onGiftOpened }: GiftScreenProps) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenGift = () => {
    if (isOpened) {
      return;
    }

    setIsOpened(true);
    onGiftOpened?.();
  };

  return (
    <main className={`gift-screen ${isOpened ? "gift-opened" : ""}`}>
      <div className="gift-background-glow gift-glow-one" />
      <div className="gift-background-glow gift-glow-two" />

      <div className="gift-stars" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            className="gift-star"
            style={{
              left: `${5 + ((index * 23) % 90)}%`,
              top: `${8 + ((index * 31) % 82)}%`,
              animationDelay: `${(index % 7) * 0.4}s`,
            }}
          />
        ))}
      </div>

      {isOpened && (
        <div className="gift-confetti" aria-hidden="true">
          {CONFETTI_ITEMS.map((item) => (
            <span
              key={item.id}
              className={`confetti-item confetti-${item.id % 4}`}
              style={{
                left: item.left,
                animationDelay: item.delay,
                animationDuration: item.duration,
                transform: `rotate(${item.rotation})`,
              }}
            />
          ))}
        </div>
      )}

      <section className="gift-content">
        <p className="gift-eyebrow">✦ Ada sesuatu untukmu ✦</p>

        <h1 className="gift-title">
          A Little Gift
          <span>just for you</span>
        </h1>

        <p className="gift-description">
          {isOpened
            ? "Hadiah kecil ini dibuat dengan banyak cinta khusus untukmu."
            : "Sentuh kotak kadonya untuk membuka kejutan kecil dariku."}
        </p>

        <button
          type="button"
          className="gift-box-button"
          onClick={handleOpenGift}
          aria-label={
            isOpened
              ? "Kotak kado sudah dibuka"
              : "Klik untuk membuka kotak kado"
          }
        >
          <div className="gift-light" />

          <div className="gift-box">
            <div className="gift-lid">
              <div className="gift-lid-ribbon" />

              <div className="gift-bow">
                <span className="gift-bow-left" />
                <span className="gift-bow-center" />
                <span className="gift-bow-right" />
              </div>
            </div>

            <div className="gift-box-body">
              <div className="gift-ribbon-vertical" />
              <div className="gift-ribbon-horizontal" />
            </div>

            <div className="gift-heart">♡</div>
          </div>
        </button>

        {!isOpened && <p className="gift-click-hint">Klik kadonya 🎁</p>}

        {isOpened && (
          <div className="gift-reveal">
            <p className="gift-reveal-text">
              Surprise! Ini baru awal dari sesuatu yang aku siapkan untukmu.
            </p>

            <button
              type="button"
              className="gift-continue-button"
              onClick={onContinue}
            >
              Lanjutkan Kejutannya
              <span aria-hidden="true"> →</span>
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default GiftScreen;
