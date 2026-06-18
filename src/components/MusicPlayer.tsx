import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import "./MusicPlayer.css";

type Track = {
  title: string;
  artist: string;
  src: string;
};

const TRACKS: Track[] = [
  {
    title: "calm-piano",
    artist: "alex-morgan",
    src: "/music/alex-morgan-calm-piano-541028.mp3",
  },
  {
    title: "pop-instrumental",
    artist: "alanajordan",
    src: "/music/alanajordan-indie-pop-background-instrumental-01-369254.mp3",
  },
  {
    title: "jazz",
    artist: "waveloom",
    src: "/music/waveloom-jazz-chill-516754.mp3",
  },
];

export type MusicPlayerHandle = {
  play: () => Promise<void>;
  pause: () => void;
  reset: () => void;
};

type MusicPlayerProps = {
  isVisible: boolean;
};

function formatTime(time: number) {
  if (!Number.isFinite(time)) {
    return "0:00";
  }

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
  function MusicPlayer({ isVisible }, ref) {
    const audioRef = useRef<HTMLAudioElement>(null);

    const [isOpen, setIsOpen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [trackIndex, setTrackIndex] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [errorMessage, setErrorMessage] = useState("");

    const currentTrack = TRACKS[trackIndex];

    const playCurrentTrack = useCallback(async () => {
      const audio = audioRef.current;

      if (!audio) {
        return;
      }

      try {
        await audio.play();
        setIsPlaying(true);
        setErrorMessage("");
      } catch {
        setIsPlaying(false);
        setErrorMessage("Tekan tombol play untuk memulai musik.");
      }
    }, []);

    const pauseCurrentTrack = useCallback(() => {
      audioRef.current?.pause();
      setIsPlaying(false);
    }, []);

    const resetPlayer = useCallback(() => {
      const audio = audioRef.current;

      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }

      setIsOpen(false);
      setIsPlaying(false);
      setTrackIndex(0);
      setCurrentTime(0);
      setDuration(0);
      setErrorMessage("");
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        play: playCurrentTrack,
        pause: pauseCurrentTrack,
        reset: resetPlayer,
      }),
      [pauseCurrentTrack, playCurrentTrack, resetPlayer],
    );

    useEffect(() => {
      if (!isVisible) {
        setIsOpen(false);
      }
    }, [isVisible]);

    useEffect(() => {
      if (audioRef.current) {
        audioRef.current.volume = 0.3;
      }
    }, []);

    const changeTrack = (nextIndex: number, shouldPlay = isPlaying) => {
      const audio = audioRef.current;

      if (!audio) {
        return;
      }

      const normalizedIndex = (nextIndex + TRACKS.length) % TRACKS.length;

      setTrackIndex(normalizedIndex);
      setCurrentTime(0);
      setDuration(0);
      setErrorMessage("");

      audio.pause();

      window.setTimeout(() => {
        audio.load();

        if (shouldPlay) {
          void playCurrentTrack();
        }
      }, 0);
    };

    const showPreviousTrack = () => {
      changeTrack(trackIndex - 1, true);
    };

    const showNextTrack = () => {
      changeTrack(trackIndex + 1, true);
    };

    const togglePlayback = () => {
      if (isPlaying) {
        pauseCurrentTrack();
        return;
      }

      void playCurrentTrack();
    };

    const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
      const audio = audioRef.current;
      const nextTime = Number(event.target.value);

      if (!audio || !Number.isFinite(nextTime)) {
        return;
      }

      audio.currentTime = nextTime;
      setCurrentTime(nextTime);
    };

    return (
      <aside
        className={`music-player-shell ${isVisible ? "is-visible" : ""} ${
          isOpen ? "is-open" : ""
        } ${isPlaying ? "is-playing" : ""}`}
        aria-hidden={!isVisible}
        aria-label="Pemutar musik"
      >
        <button
          type="button"
          className="music-player-tab"
          onClick={() => setIsOpen((current) => !current)}
          aria-label={
            isOpen ? "Sembunyikan pemutar musik" : "Tampilkan pemutar musik"
          }
        >
          <span className="music-tab-icon" aria-hidden="true">
            ♪
          </span>

          {isPlaying && (
            <span className="music-mini-equalizer" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          )}
        </button>

        <section className="music-player-panel">
          <header className="music-player-header">
            <div>
              <p>Now playing</p>
              <h2>Birthday Playlist</h2>
            </div>

            <button
              type="button"
              className="music-close-button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup panel musik"
            >
              ×
            </button>
          </header>

          <div className="music-current-track">
            <div className="music-disc" aria-hidden="true">
              <div className="music-disc-center">♡</div>
            </div>

            <div className="music-track-information">
              <h3>{currentTrack.title}</h3>
              <p>{currentTrack.artist}</p>
            </div>
          </div>

          <div className="music-progress-area">
            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(currentTime, duration || 0)}
              onChange={handleSeek}
              aria-label="Posisi musik"
            />

            <div className="music-time">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="music-main-controls">
            <button
              type="button"
              onClick={showPreviousTrack}
              aria-label="Lagu sebelumnya"
            >
              ‹
            </button>

            <button
              type="button"
              className="music-play-button"
              onClick={togglePlayback}
              aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
            >
              {isPlaying ? "Ⅱ" : "▶"}
            </button>

            <button
              type="button"
              onClick={showNextTrack}
              aria-label="Lagu berikutnya"
            >
              ›
            </button>
          </div>

          {errorMessage && (
            <p className="music-error-message">{errorMessage}</p>
          )}

          <div className="music-playlist">
            <p className="music-playlist-label">Choose a song</p>

            {TRACKS.map((track, index) => (
              <button
                type="button"
                key={track.src}
                className={`music-playlist-item ${
                  index === trackIndex ? "is-active" : ""
                }`}
                onClick={() => changeTrack(index, true)}
              >
                <span className="music-track-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="music-track-name">
                  <strong>{track.title}</strong>
                  <small>{track.artist}</small>
                </span>

                {index === trackIndex && isPlaying && (
                  <span className="music-track-equalizer" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                )}
              </button>
            ))}
          </div>

          <p className="music-player-note">
            Musik akan tetap berjalan saat kamu membuka halaman berikutnya.
          </p>

          <audio
            ref={audioRef}
            src={currentTrack.src}
            preload="metadata"
            onTimeUpdate={(event) => {
              setCurrentTime(event.currentTarget.currentTime);
            }}
            onLoadedMetadata={(event) => {
              setDuration(event.currentTarget.duration);
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={showNextTrack}
            onError={() => {
              setIsPlaying(false);
              setErrorMessage(
                "File musik tidak ditemukan. Periksa nama dan folder musik.",
              );
            }}
          />
        </section>
      </aside>
    );
  },
);

export default MusicPlayer;
