"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

// Video recenze chlazení (na výšku, vycentrované karty).
type Vid = {
  heading: string;
  quote: string;
  video: string;
  poster: string;
  len: string;
};

const VIDEOS: Vid[] = [
  {
    heading: "Přesně tenhle kurz mi chyběl",
    quote:
      "Montuju klimatizace a tepelná čerpadla a tahle příprava mi chyběla. Sedlo mi vybavení i to, že se učí prakticky na reálných zařízeních, ne jen teorie.",
    video: "/videos/videorecenze-chlazeni-1.mp4",
    poster: "/videos/videorecenze-chlazeni-1.jpg",
    len: "0:36",
  },
  {
    heading: "Našel jsem to na Facebooku a neváhal",
    quote:
      "Narazil jsem na to na Facebooku, zaujalo mě dělat chlaďařinu a kliknul jsem. Po kurzu je člověk vyškolený dost na to, aby na začátek fungoval samostatně.",
    video: "/videos/videorecenze-chlazeni-2.mp4",
    poster: "/videos/videorecenze-chlazeni-2.jpg",
    len: "0:35",
  },
  {
    heading: "Vždycky mě zajímalo, jak chlazení funguje",
    quote:
      "Vždycky mě zajímalo, jak chlazení funguje, a přišel jsem na doporučení kolegy. Negativa žádná, všechno potřebné tu je. Lektor si umí poradit s lidmi od dvaceti do sedmdesáti.",
    video: "/videos/videorecenze-chlazeni-3.mp4",
    poster: "/videos/videorecenze-chlazeni-3.jpg",
    len: "1:08",
  },
];

function VideoCard({ v }: { v: Vid }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const [playing, setPlaying] = useState(false);

  return (
    <div className="lp-video lp-video--portrait">
      <div
        className={`lp-video__thumb lp-video__thumb--portrait${playing ? " is-playing" : ""}`}
        onClick={() => !playing && setPlaying(true)}
      >
        {playing ? (
          <video
            src={`${base}${v.video}`}
            poster={`${base}${v.poster}`}
            controls
            autoPlay
            playsInline
          />
        ) : (
          <>
            <Image
              src={`${base}${v.poster}`}
              alt={`Videorecenze – ${v.heading}`}
              fill
              sizes="(max-width: 920px) 100vw, 340px"
              style={{ objectFit: "cover" }}
            />
            <button
              type="button"
              className="lp-video__play"
              aria-label={`Přehrát videorecenzi – ${v.heading}`}
              onClick={() => setPlaying(true)}
            >
              <Play />
            </button>
            <span className="lp-video__badge">Videorecenze · {v.len}</span>
          </>
        )}
      </div>
      <div className="lp-video__cap">
        <strong>{v.heading}</strong>
        {v.quote && <p>„{v.quote}"</p>}
      </div>
    </div>
  );
}

export function ChlVideoProof() {
  return (
    <div
      className="lp-videos"
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "24px",
      }}
    >
      {VIDEOS.map((v) => (
        <VideoCard v={v} key={v.video} />
      ))}
    </div>
  );
}
