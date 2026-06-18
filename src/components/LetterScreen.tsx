import "./LetterScreen.css";

type LetterScreenProps = {
  herName: string;
  senderName: string;
  onContinue: () => void;
};

function LetterScreen({ herName, senderName, onContinue }: LetterScreenProps) {
  return (
    <main className="letter-screen">
      <div className="letter-glow letter-glow-one" />
      <div className="letter-glow letter-glow-two" />

      <div className="letter-decorations" aria-hidden="true">
        <span className="letter-decoration letter-star-one">✦</span>

        <span className="letter-decoration letter-star-two">✧</span>

        <span className="letter-decoration letter-heart-one">♡</span>

        <span className="letter-decoration letter-heart-two">♡</span>
      </div>

      <section className="letter-container">
        <div className="letter-heading">
          <p className="letter-eyebrow">✦ A birthday letter for you ✦</p>

          <h1 className="letter-title">
            Happy Birthday,
            <span>{herName}</span>
          </h1>

          <p className="letter-subtitle">
            Ada beberapa hal yang ingin aku sampaikan kepadamu di hari spesial
            ini.
          </p>
        </div>

        <article className="letter-paper">
          <div className="letter-paper-top">
            <span>18 June 2026</span>
            <span>For my favorite person ♡</span>
          </div>

          <div className="letter-content">
            <p className="letter-greeting">Untuk {herName},</p>

            <p>Selamat ulang tahun, sayang. Tuaaaaaaaa, wkkwk.</p>

            <p>
              Aku sangat bersyukur karena beberapa tahun ini aku bisa mengenal
              kamu lebih dalam. Thank you for letting me know you, not only the
              happy parts, but also the parts of you that mungkin nggak semua
              orang bisa lihat. Terima kasih juga karena sampai hari ini kamu
              masih memilih untuk bertahan di hubungan ini.
            </p>

            <p>
              Aku tahu hidup kamu nggak selalu mudah, Ay. Ada banyak hal yang
              harus kamu pikirkan dan tanggung sendiri. Tapi aku juga tahu kamu
              bukan orang yang mudah menyerah. Di tengah semua kondisi itu, kamu
              masih bisa tertawa, cerita tentang banyak hal, bercanda, bahkan
              masih punya tenaga buat marahin aku. Sometimes I wonder how you
              manage to stay that strong.
            </p>

            <p>
              Aku benar-benar bangga sama kamu. Bukan cuma karena kamu berhasil
              melewati banyak hal, tetapi juga karena kamu tetap berusaha
              menjadi dirimu sendiri di tengah semuanya. Tapi kamu juga nggak
              harus selalu terlihat kuat, ya. Nggak apa-apa kalau kamu merasa
              capek, ingin berhenti sebentar, atau butuh waktu untuk bernapas.
              You’ve come so far, and you deserve to be proud of yourself too.
            </p>

            <p>
              Di hari spesial ini, aku berdoa semoga kamu selalu diberikan
              kesehatan dan kekuatan untuk melanjutkan semua yang sudah kamu
              mulai. Apa pun kondisi yang nantinya datang, aku berharap kamu
              bisa melewatinya satu per satu. Semoga semua urusanmu dilancarkan,
              pekerjaan dan pemasukanmu selalu diberikan jalan, dan
              impian-impian yang selama ini kamu simpan perlahan bisa terwujud
            </p>

            <p>
              Aku juga berdoa semoga ada banyak perubahan baik di lingkunganmu.
              Semoga kamu semakin dikelilingi oleh orang-orang yang tulus, yang
              menghargai kamu, dan yang nggak menambah berat hal-hal yang sudah
              kamu rasakan. Kamu pantas mendapatkan lingkungan yang membuatmu
              merasa aman, didengar, dan disayangi
            </p>

            <p>
              Aku minta maaf karena sampai sekarang mungkin aku belum bisa
              banyak membantu. Kadang, ketika melihat beban yang kamu bawa
              begitu banyak, aku kesal sama diriku sendiri. Aku sering berpikir,
              kapan aku bisa ikut meringankan semuanya? Kapan aku bisa
              benar-benar membantu, bukan cuma melihat dan mendengarkan?
            </p>

            <p>
              Tapi satu hal yang ingin kamu tahu: aku benar-benar ingin ada di
              samping kamu. Bukan di bawahmu, bukan juga sekadar mengikuti dari
              belakang. I want to grow beside you. Aku ingin terus memperbaiki
              diriku, berkembang, dan menjadi seseorang yang bisa berjalan
              sejajar denganmu. Bukan karena kamu memintaku, tetapi karena aku
              juga ingin menjadi pasangan yang bisa kamu andalkan.
            </p>

            <p>
              Mungkin aku belum sampai di titik itu sekarang, tapi aku sedang
              berusaha. Jadi, terima kasih karena masih memberi aku waktu untuk
              tumbuh bersama kamu
            </p>

            <p>
              Terima kasih sudah hadir dalam hidupku. Terima kasih karena sudah
              menemani, mendengarkan, berbagi cerita, dan membuat hari-hariku
              punya lebih banyak warna. Senyummu, tawamu, ceritamu, bahkan
              hal-hal kecil dan random tentangmu selalu punya cara untuk membuat
              hariku terasa lebih baik.
            </p>

            <p>
              Tetaplah menjadi perempuan baik, kuat, dan cerewet yang selama ini
              aku kenal. But please, don’t be too hard on yourself. Kamu sudah
              melakukan banyak hal dengan baik, bahkan ketika kamu sendiri
              mungkin belum menyadarinya.
            </p>

            <p>
              Semoga hadiah kecil ini bisa membuat kamu tersenyum dan mengingat
              bahwa ada seseorang yang selalu mendoakan hal-hal baik untukmu.
            </p>

            <p>
              Sekali lagi, selamat ulang tahun, sayang. I’m so proud of you, and
              I’m really grateful that I get to love you.
            </p>

            <p>
              Aku sayang kamu, lebih dari yang mungkin bisa aku tuliskan dalam
              surat ini.
            </p>

            <div className="letter-signature">
              <p>With all my love,</p>
              <strong>{senderName}</strong>
              <span>♡</span>
            </div>
          </div>

          <div className="letter-paper-decoration" aria-hidden="true">
            <span>✦</span>
            <span>♡</span>
          </div>
        </article>

        <div className="letter-action">
          <p>Masih ada beberapa kenangan yang ingin aku tunjukkan kepadamu.</p>

          <button
            type="button"
            className="letter-continue-button"
            onClick={onContinue}
          >
            SEE THE LITTLE THINGS
            <span aria-hidden="true"> →</span>
          </button>
        </div>
      </section>
    </main>
  );
}

export default LetterScreen;
