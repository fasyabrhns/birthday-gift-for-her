import type { CSSProperties } from "react";
import "./GardenScreen.css";

type GardenScreenProps = {
  herName: string;
  onContinue: () => void;
};

type FlowerStyle = CSSProperties & {
  "--flower-left": string;
  "--flower-height": string;
  "--flower-delay": string;
  "--flower-scale": string;
  "--flower-color": string;
  "--flower-soft-color": string;
};

type PetalStyle = CSSProperties & {
  "--petal-left": string;
  "--petal-delay": string;
  "--petal-duration": string;
  "--petal-size": string;
};

type WindStyle = CSSProperties & {
  "--wind-top": string;
  "--wind-delay": string;
  "--wind-duration": string;
  "--wind-width": string;
};

const FLOWERS = [
  {
    left: 3,
    height: 155,
    delay: 0.2,
    scale: 0.8,
    color: "#b72234",
    softColor: "#f29aa6",
  },
  {
    left: 10,
    height: 205,
    delay: 1.1,
    scale: 0.95,
    color: "#9f1f2f",
    softColor: "#ef8e9c",
  },
  {
    left: 18,
    height: 178,
    delay: 0.7,
    scale: 0.86,
    color: "#c42a3b",
    softColor: "#f6a5b0",
  },
  {
    left: 26,
    height: 235,
    delay: 1.6,
    scale: 1.04,
    color: "#8f1b2a",
    softColor: "#e98493",
  },
  {
    left: 35,
    height: 193,
    delay: 0.4,
    scale: 0.92,
    color: "#bb2435",
    softColor: "#f39aa6",
  },
  {
    left: 44,
    height: 250,
    delay: 1.2,
    scale: 1.1,
    color: "#a61f31",
    softColor: "#f09aa7",
  },
  {
    left: 53,
    height: 215,
    delay: 0.8,
    scale: 0.98,
    color: "#cf3144",
    softColor: "#f7adb7",
  },
  {
    left: 62,
    height: 240,
    delay: 1.8,
    scale: 1.06,
    color: "#941d2c",
    softColor: "#e98d99",
  },
  {
    left: 71,
    height: 184,
    delay: 0.5,
    scale: 0.88,
    color: "#b61f33",
    softColor: "#f29eaa",
  },
  {
    left: 79,
    height: 220,
    delay: 1.4,
    scale: 1,
    color: "#aa2031",
    softColor: "#ee97a4",
  },
  {
    left: 87,
    height: 170,
    delay: 0.9,
    scale: 0.84,
    color: "#ca3042",
    softColor: "#f6a9b4",
  },
  {
    left: 94,
    height: 202,
    delay: 1.9,
    scale: 0.92,
    color: "#981d2d",
    softColor: "#e88a98",
  },
];

const PETALS = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 17 + 4) % 96}%`,
  delay: `${(index % 9) * 0.65}s`,
  duration: `${7 + (index % 5) * 1.2}s`,
  size: `${7 + (index % 4) * 2}px`,
}));

const WIND_LINES = [
  {
    top: "18%",
    delay: "0s",
    duration: "6.5s",
    width: "170px",
  },
  {
    top: "32%",
    delay: "1.8s",
    duration: "7.5s",
    width: "230px",
  },
  {
    top: "47%",
    delay: "0.9s",
    duration: "8.2s",
    width: "140px",
  },
  {
    top: "64%",
    delay: "2.7s",
    duration: "7s",
    width: "195px",
  },
  {
    top: "76%",
    delay: "1.3s",
    duration: "8.7s",
    width: "245px",
  },
];

function GardenScreen({ herName, onContinue }: GardenScreenProps) {
  return (
    <main className="garden-screen">
      <div className="garden-glow garden-glow-one" />
      <div className="garden-glow garden-glow-two" />

      <div className="garden-wind-layer" aria-hidden="true">
        {WIND_LINES.map((wind, index) => (
          <span
            key={index}
            className="garden-wind-line"
            style={
              {
                "--wind-top": wind.top,
                "--wind-delay": wind.delay,
                "--wind-duration": wind.duration,
                "--wind-width": wind.width,
              } as WindStyle
            }
          />
        ))}
      </div>

      <div className="garden-petal-layer" aria-hidden="true">
        {PETALS.map((petal, index) => (
          <span
            key={index}
            className={`garden-floating-petal petal-${(index % 3) + 1}`}
            style={
              {
                "--petal-left": petal.left,
                "--petal-delay": petal.delay,
                "--petal-duration": petal.duration,
                "--petal-size": petal.size,
              } as PetalStyle
            }
          />
        ))}
      </div>

      <section className="garden-container">
        <header className="garden-heading">
          <p className="garden-eyebrow">✦ Your birthday garden ✦</p>

          <h1 className="garden-title">
            A Garden Blooming
            <span>Just For You</span>
          </h1>

          <p className="garden-heading-description">
            Sebuah taman kecil yang tumbuh khusus untuk merayakan hari lahirmu.
          </p>
        </header>

        <article className="garden-fact-card">
          <div className="garden-fact-number">06</div>

          <div className="garden-fact-content">
            <p className="garden-fact-label">The flower of June</p>

            <h2>Rose</h2>

            <p>
              Mawar sering dikaitkan dengan kasih sayang, penghargaan, dan
              kehangatan. Sederhana dan familiar, tetapi selalu punya cara untuk
              membuat suasana terasa lebih istimewa.
            </p>

            <div className="garden-fact-meaning">
              <span>Flower meaning</span>
              <strong>“Warmth & Affection”</strong>
            </div>
          </div>
        </article>

        <div className="garden-romantic-message">
          <p>
            A rose is often given when words feel like too much, but saying
            nothing feels like too little.
          </p>

          <strong>Rasanya cocok untukmu, {herName}.</strong>

          <p>
            Warm, lovely, and somehow able to make an ordinary day feel a little
            better.
          </p>
        </div>

        <div
          className="penstemon-meadow"
          role="img"
          aria-label="Hamparan bunga Penstemon yang bergoyang tertiup angin"
        >
          <div className="garden-sky-light" />

          {FLOWERS.map((flower, index) => (
            <div
              key={index}
              className="penstemon-plant"
              style={
                {
                  "--flower-left": `${flower.left}%`,
                  "--flower-height": `${flower.height}px`,
                  "--flower-delay": `${flower.delay}s`,
                  "--flower-scale": String(flower.scale),
                  "--flower-color": flower.color,
                  "--flower-soft-color": flower.softColor,
                } as FlowerStyle
              }
            >
              <div className="penstemon-sway">
                <span className="rose-stem" />

                <span className="rose-leaf leaf-left-one" />
                <span className="rose-leaf leaf-right-one" />
                <span className="rose-leaf leaf-left-two" />
                <span className="rose-leaf leaf-right-two" />

                <span className="rose-thorn thorn-one" />
                <span className="rose-thorn thorn-two" />

                <div className="rose-head">
                  <span className="rose-sepal" />
                  <span className="rose-petal rose-petal-back-left" />
                  <span className="rose-petal rose-petal-back-right" />
                  <span className="rose-petal rose-petal-mid-left" />
                  <span className="rose-petal rose-petal-mid-right" />
                  <span className="rose-petal rose-petal-front" />
                  <span className="rose-center" />
                </div>

                <span className="penstemon-bud bud-one" />
                <span className="penstemon-bud bud-two" />
              </div>
            </div>
          ))}

          <div className="garden-ground">
            <span className="grass-blade grass-one" />
            <span className="grass-blade grass-two" />
            <span className="grass-blade grass-three" />
            <span className="grass-blade grass-four" />
            <span className="grass-blade grass-five" />
            <span className="grass-blade grass-six" />
          </div>
        </div>

        <div className="garden-closing-message">
          <p>These flowers aren’t the only things blooming this June.</p>

          <strong>
            Somehow, I keep finding new reasons to like you—and to fall for you
            all over again.. ♡
          </strong>

          <button
            type="button"
            className="garden-continue-button"
            onClick={onContinue}
          >
            TAKE A LOOK BACK
            <span aria-hidden="true"> →</span>
          </button>
        </div>
      </section>
    </main>
  );
}

export default GardenScreen;
