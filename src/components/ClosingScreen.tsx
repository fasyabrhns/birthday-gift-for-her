import { useEffect } from "react";
import "./ClosingScreen.css";

type ClosingScreenProps = {
  herName: string;
  senderName: string;
  onReplay: () => void;
};

const CLOSING_SPARKLES = Array.from({ length: 20 }, (_, index) => ({
  left: `${5 + ((index * 23) % 90)}%`,
  top: `${7 + ((index * 31) % 84)}%`,
  delay: `${(index % 8) * 0.4}s`,
}));

function ClosingScreen({ herName, senderName, onReplay }: ClosingScreenProps) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, []);

  return (
    <main className="closing-screen">
      <div className="closing-glow closing-glow-one" />
      <div className="closing-glow closing-glow-two" />

      <div className="closing-sparkles" aria-hidden="true">
        {CLOSING_SPARKLES.map((sparkle, index) => (
          <span
            key={index}
            className="closing-sparkle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              animationDelay: sparkle.delay,
            }}
          />
        ))}
      </div>

      <section className="closing-content">
        <p className="closing-eyebrow">✦ One last thing ✦</p>

        <span className="closing-heart" aria-hidden="true">
          ♡
        </span>

        <h1 className="closing-title">
          Happy Birthday,
          <span>{herName}</span>
        </h1>

        <p className="closing-message">
          Terima kasih udah bersedia nemenin aku sampai di titik ini. Bahagia
          rasanya bisa kembali sama kamu. Maaf ya kalau tingkahku kadang
          ngeselin dan bikin kamu kesel, tapi percayalah, gimanapun keadaannya
          aku akan selalu mencintaimu. Semoga kado sederhana ini bisa bikin kamu
          senyum.
        </p>

        <p className="closing-message">
          Maaf banget belum bisa ngasih yang lebih karena aku lagi
          sibuk-sibuknya sama TA. Tapi anggap aja ini adil ya, Sayang.
          Kesibukanku di depan laptop ngadepin coding-an tiap hari, akhirnya
          membuahkan website ini buat kamu. Terima kasih ya, sayang.
        </p>

        <p className="closing-highlight">
          Semoga hari ini menjadi awal dari tahun yang lebih indah, lebih
          bahagia, dan penuh dengan hal-hal baik untukmu.
        </p>

        <div className="closing-signature">
          <p>With all my love,</p>
          <strong>{senderName}</strong>
          <span>Forever yours. ♡</span>
        </div>

        <button
          type="button"
          className="closing-replay-button"
          onClick={onReplay}
        >
          ↻ Replay dari Awal
        </button>
      </section>
    </main>
  );
}

export default ClosingScreen;
