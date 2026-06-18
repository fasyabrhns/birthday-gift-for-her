import "./SpecialDayScreen.css";

type SpecialDayScreenProps = {
  herName: string;
  onContinue: () => void;
};

const PHOTOS = [
  {
    src: "/images/special-day/WhatsApp Image 2026-06-17 at 22.35.58.jpeg",
    caption: "My Favorite Face",
  },
  {
    src: "/images/special-day/WhatsApp Image 2026-06-17 at 22.35.59.jpeg",
    caption: "You make everything brighter",
  },
  {
    src: "/images/special-day/WhatsApp Image 2026-06-17 at 22.36.12.jpeg",
    caption: "A Little Closer",
  },
];

function SpecialDayScreen({ herName, onContinue }: SpecialDayScreenProps) {
  return (
    <main className="special-day-screen">
      <div className="special-day-glow special-day-glow-one" />
      <div className="special-day-glow special-day-glow-two" />

      <div className="special-day-decoration" aria-hidden="true">
        <span className="special-day-star star-one">✦</span>
        <span className="special-day-star star-two">✧</span>
        <span className="special-day-star star-three">✦</span>
        <span className="special-day-heart heart-one">♡</span>
        <span className="special-day-heart heart-two">♡</span>
      </div>

      <section className="special-day-layout">
        <div className="special-day-text">
          <p className="special-day-eyebrow">✦ 18 June 2026 ✦</p>

          <h1 className="special-day-title">
            Your
            <span>Special Day</span>
          </h1>

          <p className="special-day-name">For you, {herName} 🤍</p>

          <p className="special-day-description">
            Hari ini bukan sekadar bertambahnya usiamu. Hari ini adalah
            pengingat bahwa dunia menjadi sedikit lebih indah sejak kamu hadir
            di dalamnya.
          </p>

          <p className="special-day-small-text">
            Aku membuat sesuatu yang sederhana untuk merayakan seseorang yang
            begitu berarti.
          </p>

          <button
            type="button"
            className="special-day-button"
            onClick={onContinue}
          >
            Baca Pesanku
            <span aria-hidden="true"> →</span>
          </button>
        </div>

        <div
          className="special-day-collage"
          aria-label="Kumpulan foto kenangan"
        >
          {PHOTOS.map((photo, index) => (
            <article
              key={photo.src}
              className={`special-polaroid special-polaroid-${index + 1}`}
            >
              <div
                className="special-photo"
                role="img"
                aria-label={photo.caption}
                style={{
                  backgroundImage: `url("${photo.src}")`,
                }}
              />

              <p>{photo.caption}</p>
            </article>
          ))}

          <div className="special-collage-message" aria-hidden="true">
            made with love
            <span>♡</span>
          </div>
        </div>
      </section>

      <p className="special-day-footer">
        A little celebration made only for you.
      </p>
    </main>
  );
}

export default SpecialDayScreen;
