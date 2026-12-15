import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { event } from "./eventConfig";
import "./styles.css";

const confetti = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 9) * -0.55}s`,
  duration: `${5 + (index % 6)}s`,
  color: ["#ffd86b", "#ff4fa3", "#55d6be", "#9f62ff", "#ff784e"][index % 5],
  rotate: `${(index * 47) % 360}deg`,
}));

function getTimeLeft() {
  const distance = new Date(event.dateISO).getTime() - Date.now();
  if (distance <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance / 3600000) % 24),
    minutes: Math.floor((distance / 60000) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

function Countdown() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const interval = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="countdown" aria-label="Cuenta regresiva para el evento">
      {Object.entries(time).map(([label, value]) => (
        <div className="time-card" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{{ days: "días", hours: "horas", minutes: "min", seconds: "seg" }[label]}</span>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const whatsappUrl = useMemo(
    () => `https://wa.me/${event.whatsappNumber}?text=${encodeURIComponent(event.whatsappMessage)}`,
    []
  );

  useEffect(() => {
    const close = (e) => e.key === "Escape" && setSelectedPhoto(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <main>
      <div className="confetti" aria-hidden="true">
        {confetti.map((piece) => (
          <i key={piece.id} style={{ "--left": piece.left, "--delay": piece.delay, "--duration": piece.duration, "--piece": piece.color, "--rotate": piece.rotate }} />
        ))}
      </div>

      <section className="hero">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="hero-copy">
          <p className="eyebrow">✦ {event.eyebrow} ✦</p>
          <h1>{event.title}</h1>
          <div className="name-wrap">
            <span className="spark">✦</span>
            <p className="celebrant">{event.celebrant}</p>
            <span className="spark">✦</span>
          </div>
          {event.age && <p className="age">Cumple {event.age}</p>}
          <p className="intro">{event.message}</p>
          <a className="gold-button" href="#detalles">Ver la invitación</a>
        </div>
        <div className="portrait-shell">
          <div className="portrait-ring">
            <img src={event.heroImage} alt={`Foto principal de ${event.celebrant}`} />
          </div>
          <span className="portrait-badge">Una noche para recordar</span>
        </div>
      </section>

      <section className="date-band" id="detalles">
        <p>Falta muy poco</p>
        <Countdown />
      </section>

      <section className="details section-pad">
        <div className="section-heading">
          <span>Todo lo que necesitas saber</span>
          <h2>Detalles de la celebración</h2>
        </div>
        <div className="detail-grid">
          <article className="detail-card coral">
            <span className="detail-icon">◷</span>
            <h3>Fecha y hora</h3>
            <p>{event.dateLabel}</p>
            <strong>{event.timeLabel}</strong>
          </article>
          <article className="detail-card violet">
            <span className="detail-icon">⌖</span>
            <h3>Lugar</h3>
            <p>{event.venue}</p>
            <strong>{event.address}</strong>
            <a href={event.mapUrl} target="_blank" rel="noreferrer">Abrir ubicación</a>
          </article>
          <article className="detail-card teal">
            <span className="detail-icon">✦</span>
            <h3>Vestimenta</h3>
            <p>El código de vestimenta es</p>
            <strong>{event.dressCode}</strong>
          </article>
        </div>
      </section>

      <section className="gallery-section section-pad">
        <div className="section-heading light">
          <span>Momentos que brillan</span>
          <h2>Mi galería</h2>
          <p>Toca una fotografía para verla completa.</p>
        </div>
        <div className="gallery">
          {event.photos.map((photo, index) => (
            <button className={`photo photo-${index + 1}`} key={photo.src} onClick={() => setSelectedPhoto(photo)} aria-label={`Ampliar ${photo.alt}`}>
              <img src={photo.src} alt={photo.alt} />
              <span>Ver foto</span>
            </button>
          ))}
        </div>
      </section>

      <section className="rsvp section-pad">
        <div className="rsvp-card">
          <span className="mini-crown">♕</span>
          <p className="eyebrow dark">Tu presencia es mi mejor regalo</p>
          <h2>¿Vienes a celebrar?</h2>
          <p>Confirma tu asistencia y prepárate para compartir una noche espectacular.</p>
          <a className="whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer">Confirmar por WhatsApp</a>
          <small>Con cariño, {event.celebrant}</small>
        </div>
      </section>

      <footer>Hecho por Raymel ✦ @rayir03 {new Date(event.dateISO).getFullYear()}</footer>

      {selectedPhoto && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Fotografía ampliada" onClick={() => setSelectedPhoto(null)}>
          <button onClick={() => setSelectedPhoto(null)} aria-label="Cerrar fotografía">×</button>
          <img src={selectedPhoto.src} alt={selectedPhoto.alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
