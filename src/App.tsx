import { useEffect, useRef, useState } from "react";
import "./App.css";

import CountdownScreen from "./components/CountdownScreen";
import GiftScreen from "./components/GiftScreen";
import SpecialDayScreen from "./components/SpecialDayScreen";
import LetterScreen from "./components/LetterScreen";
import CelebrateScreen from "./components/CelebrateScreen";
import GardenScreen from "./components/GardenScreen";
import MemoriesScreen from "./components/MemoriesScreen";
import WishesScreen from "./components/WishesScreen";
import ClosingScreen from "./components/ClosingScreen";
import MusicPlayer, { type MusicPlayerHandle } from "./components/MusicPlayer";
import TapHearts from "./components/TapHearts";

type Screen =
  | "countdown"
  | "gift"
  | "special-day"
  | "letter"
  | "celebrate"
  | "garden"
  | "memories"
  | "wishes"
  | "closing";

const HER_NAME = "Maulia";
const MY_NAME = "Fasya";

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("countdown");
  const [isMusicVisible, setIsMusicVisible] = useState(false);

  const musicPlayerRef = useRef<MusicPlayerHandle>(null);

  useEffect(() => {
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
  }, [currentScreen]);

  const openScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const renderCurrentScreen = () => {
    if (currentScreen === "gift") {
      return (
        <GiftScreen
          onGiftOpened={() => {
            setIsMusicVisible(true);
            void musicPlayerRef.current?.play();
          }}
          onContinue={() => openScreen("special-day")}
        />
      );
    }

    if (currentScreen === "special-day") {
      return (
        <SpecialDayScreen
          herName={HER_NAME}
          onContinue={() => openScreen("letter")}
        />
      );
    }

    if (currentScreen === "letter") {
      return (
        <LetterScreen
          herName={HER_NAME}
          senderName={MY_NAME}
          onContinue={() => openScreen("celebrate")}
        />
      );
    }

    if (currentScreen === "celebrate") {
      return (
        <CelebrateScreen
          herName={HER_NAME}
          onContinue={() => openScreen("garden")}
        />
      );
    }

    if (currentScreen === "garden") {
      return (
        <GardenScreen
          herName={HER_NAME}
          onContinue={() => openScreen("memories")}
        />
      );
    }

    if (currentScreen === "memories") {
      return (
        <MemoriesScreen
          herName={HER_NAME}
          onContinue={() => openScreen("wishes")}
        />
      );
    }

    if (currentScreen === "wishes") {
      return (
        <WishesScreen
          herName={HER_NAME}
          onContinue={() => openScreen("closing")}
        />
      );
    }

    if (currentScreen === "closing") {
      return (
        <ClosingScreen
          herName={HER_NAME}
          senderName={MY_NAME}
          onReplay={() => {
            musicPlayerRef.current?.reset();
            setIsMusicVisible(false);
            openScreen("countdown");
          }}
        />
      );
    }

    return <CountdownScreen onOpenGift={() => openScreen("gift")} />;
  };

  return (
    <div className="app-shell">
      <div key={currentScreen} className="screen-transition">
        {renderCurrentScreen()}
      </div>

      <TapHearts />

      <MusicPlayer ref={musicPlayerRef} isVisible={isMusicVisible} />
    </div>
  );
}

export default App;
