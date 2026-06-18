import { useEffect, useRef, useState } from "react";

type TapHeart = {
  id: number;
  x: number;
  y: number;
  symbol: string;
  rotation: number;
};

const SYMBOLS = ["♡", "♥", "✦"];

function TapHearts() {
  const [hearts, setHearts] = useState<TapHeart[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement;

      if (
        target.closest(".music-player-shell") ||
        target.closest(".memory-lightbox")
      ) {
        return;
      }

      const id = nextId.current++;
      const symbol = SYMBOLS[id % SYMBOLS.length];

      const newHeart: TapHeart = {
        id,
        x: event.clientX,
        y: event.clientY,
        symbol,
        rotation: -20 + ((id * 17) % 40),
      };

      setHearts((currentHearts) => [...currentHearts.slice(-10), newHeart]);

      window.setTimeout(() => {
        setHearts((currentHearts) =>
          currentHearts.filter((heart) => heart.id !== id),
        );
      }, 950);
    };

    window.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <div className="tap-heart-layer" aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="tap-heart"
          style={{
            left: heart.x,
            top: heart.y,
            rotate: `${heart.rotation}deg`,
          }}
        >
          {heart.symbol}
        </span>
      ))}
    </div>
  );
}

export default TapHearts;
