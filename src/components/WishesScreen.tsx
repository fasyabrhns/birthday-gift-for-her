import { useEffect } from "react";
import "./WishesScreen.css";

type WishesScreenProps = {
  herName: string;
  onContinue: () => void;
};

const WISHES = [
  {
    icon: "♡",
    title: "For Your Happiness",
    description:
      "Semoga kebahagiaan selalu nemuin jalannya ke kamu, bahkan lewat hal-hal kecil yang nggak pernah kamu duga sebelumnya",
  },
  {
    icon: "✦",
    title: "For Your Dreams",
    description:
      "Semoga impian kamu bisa terwujud satu per satu, dan semua usaha yang udah kamu lakuin bawa kamu makin deket sama apa yang kamu tuju",
  },
  {
    icon: "☼",
    title: "For Your Health",
    description:
      "Semoga kamu selalu dikasih kesehatan, kekuatan, dan waktu yang cukup buat istirahat pas dunia lagi terasa capek-capeknya",
  },
  {
    icon: "❀",
    title: "For Your Journey",
    description:
      "Semoga perjalanan kamu selalu dikelilingi orang-orang baik, pengalaman berharga, dan alasan-alasan baru buat terus tersenyum",
  },
];

function WishesScreen({ herName, onContinue }: WishesScreenProps) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, []);

  return (
    <main className="wishes-screen">
      <div className="wishes-glow wishes-glow-one" />
      <div className="wishes-glow wishes-glow-two" />

      <div className="wishes-decorations" aria-hidden="true">
        <span className="wishes-decoration wishes-star-one">✦</span>

        <span className="wishes-decoration wishes-star-two">✧</span>

        <span className="wishes-decoration wishes-heart-one">♡</span>

        <span className="wishes-decoration wishes-heart-two">♡</span>
      </div>

      <section className="wishes-container">
        <header className="wishes-heading">
          <p className="wishes-eyebrow">✦ A few wishes from my heart ✦</p>

          <h1 className="wishes-title">
            Birthday
            <span>Wishes</span>
          </h1>

          <p className="wishes-description">
            Di hari ulang tahunmu, ada beberapa harapan yang ingin aku titipkan
            untuk perjalananmu ke depan,
            {` ${herName}`}.
          </p>
        </header>

        <div className="wishes-grid">
          {WISHES.map((wish, index) => (
            <article
              className="wish-card"
              key={wish.title}
              style={{
                animationDelay: `${index * 120}ms`,
              }}
            >
              <span className="wish-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="wish-icon" aria-hidden="true">
                {wish.icon}
              </span>

              <h2>{wish.title}</h2>

              <p>{wish.description}</p>
            </article>
          ))}
        </div>

        <article className="wishes-main-message">
          <span className="wishes-main-heart" aria-hidden="true">
            ♡
          </span>

          <p className="wishes-small-title">My biggest wish for you</p>

          <h2>Semoga kamu selalu menemukan alasan untuk mencintai hidupmu.</h2>

          <p>
            Aku tahu perjalanan hidupmu nggak mudah dan kadang terasa amat
            sangat berat. Kadang mungkin kerasa seolah semesta nggak lagi
            berpihak ke kamu. Tapi aku selalu percaya, Tuhan nggak akan ngasih
            ujian lebih dari kemampuan hamba-Nya. Seumur hidupku, kamu adalah
            perempuan paling kuat yang pernah aku temui di luar keluargaku
            sendiri. Aku selalu berdoa, semoga semua lelah dan perjuanganmu
            dibalas dengan akhir yang sangat indah..
          </p>

          <p>
            Tetaplah menjadi dirimu sendiri. Tetap tumbuh, bermimpi, tertawa,
            dan membawa kehangatan seperti yang selalu kamu lakukan.
          </p>

          <strong>
            Happy birthday, {herName}. You deserve every beautiful thing in this
            world.
          </strong>

          <button
            type="button"
            className="wishes-continue-button"
            onClick={onContinue}
          >
            Satu Pesan Terakhir
            <span aria-hidden="true"> →</span>
          </button>
        </article>
      </section>
    </main>
  );
}

export default WishesScreen;
