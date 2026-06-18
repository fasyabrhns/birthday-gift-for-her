import "./CelebrateScreen.css";

type CelebrateScreenProps = {
  herName: string;
  onContinue: () => void;
};

const CELEBRATIONS = [
  {
    icon: "☀️",
    title: "Your Smile",
    description:
      "Senyummu selalu menjadi salah satu hal favoritku. Sesederhana itu, tetapi selalu berhasil membuat hariku terasa lebih baik.",
  },
  {
    icon: "🌸",
    title: "Your Kindness",
    description:
      "Aku suka caramu memperlakukan orang lain dengan baik dan tulus. Kebaikan kecilmu selalu terasa begitu berarti.",
  },
  {
    icon: "✨",
    title: "Your Soul",
    description:
      "Ada sesuatu yang indah dalam dirimu. Cara kamu berpikir, merasa, dan menjadi dirimu sendiri membuatmu begitu istimewa.",
  },
  {
    icon: "🌷",
    title: "Your Strength",
    description:
      "Aku bangga melihatmu tetap bertahan dan berjalan, bahkan saat semuanya tidak mudah. Kamu jauh lebih kuat dari yang kamu kira.",
  },
  {
    icon: "💗",
    title: "Your Laughter",
    description:
      "Tawamu selalu punya cara sendiri untuk membuat suasana terasa lebih hangat dan membuatku ikut bahagia.",
  },
  {
    icon: "♡",
    title: "Simply You",
    description:
      "Pada akhirnya, aku merayakan semua hal tentangmu. Bukan karena kamu harus sempurna, tetapi karena kamu adalah dirimu sendiri.",
  },
];

function CelebrateScreen({ herName, onContinue }: CelebrateScreenProps) {
  return (
    <main className="celebrate-screen">
      <div className="celebrate-glow celebrate-glow-one" />
      <div className="celebrate-glow celebrate-glow-two" />

      <div className="celebrate-decorations" aria-hidden="true">
        <span className="celebrate-floating-item celebrate-item-one">✦</span>

        <span className="celebrate-floating-item celebrate-item-two">♡</span>

        <span className="celebrate-floating-item celebrate-item-three">✧</span>

        <span className="celebrate-floating-item celebrate-item-four">♡</span>
      </div>

      <section className="celebrate-container">
        <header className="celebrate-heading">
          <p className="celebrate-eyebrow">✦ A thousand little reasons ✦</p>

          <h1 className="celebrate-title">
            What I Celebrate
            <span>About You</span>
          </h1>

          <p className="celebrate-description">
            Ada begitu banyak hal kecil tentang dirimu yang aku syukuri. Ini
            beberapa di antaranya,
            {` ${herName}`}.
          </p>
        </header>

        <div className="celebrate-grid">
          {CELEBRATIONS.map((item, index) => (
            <article
              className="celebrate-card"
              key={item.title}
              style={{
                animationDelay: `${index * 110}ms`,
              }}
            >
              <div className="celebrate-card-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="celebrate-card-icon">{item.icon}</div>

              <h2>{item.title}</h2>

              <p>{item.description}</p>

              <span className="celebrate-card-heart" aria-hidden="true">
                ♡
              </span>
            </article>
          ))}
        </div>

        <div className="celebrate-ending">
          <p>
            Dan masih ada banyak hal lain yang tidak akan cukup dituliskan hanya
            dalam enam kartu.
          </p>

          <strong>Thank you for being you, {herName}. ♡</strong>

          <button
            type="button"
            className="celebrate-continue-button"
            onClick={onContinue}
          >
            Ada Bunga Untukmu
            <span aria-hidden="true"> →</span>
          </button>
        </div>
      </section>
    </main>
  );
}

export default CelebrateScreen;
