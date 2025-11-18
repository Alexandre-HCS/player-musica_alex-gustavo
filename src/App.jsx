import { useRef, useState } from "react";

export default function App() {
  const audioRef = useRef(null);

  const playlist = [
    { title: "W/Brasil", file: "/sounds/W_Brasil.mp3", cover: "/images/W_Brasil.jpg" },
    { title: "Música 2", file: "/sounds/Death_of_a_Bachelor.mp3", cover: "/images/Death_of_a_Bachelor.jpg" },
    { title: "Música 3", file: "/musics/music3.mp3", cover: "https://via.placeholder.com/300x300/333333/ffffff?text=Música+3" },
    { title: "Música 4", file: "/musics/music4.mp3", cover: "https://via.placeholder.com/300x300/444444/ffffff?text=Música+4" },
    { title: "Música 5", file: "/musics/music5.mp3", cover: "https://via.placeholder.com/300x300/555555/ffffff?text=Música+5" },
    { title: "Música 6", file: "/musics/music6.mp3", cover: "https://via.placeholder.com/300x300/666666/ffffff?text=Música+6" },
    { title: "Música 7", file: "/musics/music7.mp3", cover: "https://via.placeholder.com/300x300/777777/ffffff?text=Música+7" },
    // Adicione quantas quiser...
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playTrack = (index) => {
    if (index === currentIndex && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setCurrentIndex(index);
      setIsPlaying(true);
      setTimeout(() => audioRef.current?.play(), 100);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#000",
      color: "#fff",
      fontFamily: "'Segoe UI', Arial, sans-serif",
      padding: "40px 20px"
    }}>

      {/* HEADER COM LOGO + NOME */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto 60px auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px"
      }}>
        <svg width="80" height="50" viewBox="0 0 280 80">
          <path d="M20,40 Q60,10 100,40 T180,40 Q220,70 260,40" 
                stroke="#1DB954" strokeWidth="8" fill="none" strokeLinecap="round"/>
        </svg>
        
        <h1 style={{
          fontSize: "3.5rem",
          fontWeight: "900",
          margin: 0,
          letterSpacing: "1px",
          background: "linear-gradient(90deg, #1DB954, #fff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>
          Viva Music
        </h1>
      </div>

      {/* GRID DE MÚSICAS - 3 por linha, sem espaço cinza */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "40px 30px",
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        {playlist.map((track, index) => (
          <div
            key={index}
            onClick={() => playTrack(index)}
            style={{
              backgroundColor: "#111",
              borderRadius: "16px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "24px 20px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              border: currentIndex === index ? "3px solid #1DB954" : "2px solid transparent",
              boxShadow: currentIndex === index 
                ? "0 0 30px rgba(29, 185, 84, 0.5)" 
                : "0 8px 25px rgba(0,0,0,0.4)",
              transform: currentIndex === index ? "translateY(-8px)" : "none"
            }}
          >
            {/* Título */}
            <h3 style={{
              margin: "0 0 18px 0",
              fontSize: "1.25rem",
              fontWeight: "600",
              textAlign: "center",
              color: "#fff"
            }}>
              {track.title}
            </h3>

            {/* Capa do álbum */}
            <div style={{
              width: "220px",
              height: "220px",
              borderRadius: "12px",
              overflow: "hidden",
              marginBottom: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.7)"
            }}>
              <img
                src={track.cover}
                alt={track.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.4s"
                }}
                onMouseEnter={(e) => e.target.style.transform = "scale(1.08)"}
                onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
              />
            </div>

            {/* Botão Play/Pause */}
            <div style={{
              backgroundColor: currentIndex === index && isPlaying ? "#1DB954" : "#222",
              width: "70px",
              height: "70px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              transition: "all 0.3s",
              boxShadow: "0 8px 20px rgba(0,0,0,0.6)"
            }}>
              {currentIndex === index && isPlaying ? "❚❚" : "▶"}
            </div>
          </div>
        ))}
      </div>

      {/* Audio escondido */}
      <audio
        ref={audioRef}
        src={playlist[currentIndex]?.file}
        onEnded={() => {
          const next = (currentIndex + 1) % playlist.length;
          setCurrentIndex(next);
          setTimeout(() => audioRef.current?.play(), 600);
        }}
      />
    </div>
  );
}
