import { useEffect, useState } from "react";
import "./CountdownScreen.css";

type CountdownScreenProps = {
  onOpenGift: () => void;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFinished: boolean;
};

/*
  GANTI tanggal di bawah dengan tanggal ulang tahun cewek kamu.

  Format:
  TAHUN-BULAN-TANGGAL T JAM:MENIT:DETIK + ZONA WAKTU

  +07:00 = WIB
*/
const TARGET_DATE = new Date("2026-06-18T00:00:00+07:00").getTime();

const SPARKLES = [
  { left: "7%", top: "18%", delay: "0s" },
  { left: "15%", top: "72%", delay: "1s" },
  { left: "24%", top: "28%", delay: "2s" },
  { left: "34%", top: "82%", delay: "0.5s" },
  { left: "42%", top: "15%", delay: "1.5s" },
  { left: "51%", top: "70%", delay: "2.5s" },
  { left: "62%", top: "22%", delay: "0.8s" },
  { left: "71%", top: "78%", delay: "1.8s" },
  { left: "81%", top: "32%", delay: "2.8s" },
  { left: "91%", top: "68%", delay: "1.2s" },
  { left: "12%", top: "48%", delay: "2.2s" },
  { left: "88%", top: "14%", delay: "0.3s" },
];

function calculateTimeLeft(): TimeLeft {
  const distance = TARGET_DATE - Date.now();

  if (distance <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    };
  }

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    seconds: Math.floor((distance / 1000) % 60),
    isFinished: false,
  };
}

function formatNumber(value: number) {
  return String(value).padStart(2, "0");
}

function CountdownScreen({ onOpenGift }: CountdownScreenProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const targetDateText = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(TARGET_DATE));

  const timeItems = [
    {
      value: timeLeft.days,
      label: "Hari",
    },
    {
      value: timeLeft.hours,
      label: "Jam",
    },
    {
      value: timeLeft.minutes,
      label: "Menit",
    },
    {
      value: timeLeft.seconds,
      label: "Detik",
    },
  ];

  return (
    <main className="countdown-screen">
      <div className="background-glow background-glow-one" />
      <div className="background-glow background-glow-two" />

      <div className="sparkles" aria-hidden="true">
        {SPARKLES.map((sparkle, index) => (
          <span
            key={index}
            className="sparkle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              animationDelay: sparkle.delay,
            }}
          />
        ))}
      </div>

      <section className="countdown-content">
        <p className="countdown-eyebrow">✦ Menghitung hari untukmu ✦</p>

        <h1 className="countdown-title">
          Her Special Day
          <span>is Coming</span>
        </h1>

        <p className="countdown-description">
          Sebuah hari yang indah sedang menunggu seseorang yang sangat spesial.
        </p>

        <div
          className="countdown-grid"
          aria-live="polite"
          aria-label="Hitung mundur ulang tahun"
        >
          {timeItems.map((item) => (
            <div className="countdown-card" key={item.label}>
              <span className="countdown-number">
                {formatNumber(item.value)}
              </span>

              <span className="countdown-label">{item.label}</span>
            </div>
          ))}
        </div>

        <p className="countdown-date">{targetDateText} WIB</p>

        <button
          type="button"
          className={`countdown-button ${
            timeLeft.isFinished ? "is-ready" : ""
          }`}
          disabled={!timeLeft.isFinished}
          onClick={onOpenGift}
        >
          {timeLeft.isFinished
            ? "Buka Hadiahmu 🎁"
            : "Tunggu sampai waktunya 🔒"}
        </button>

        <p className="countdown-footer">
          Karena sesuatu yang spesial layak untuk ditunggu.
        </p>
      </section>
    </main>
  );
}

export default CountdownScreen;
