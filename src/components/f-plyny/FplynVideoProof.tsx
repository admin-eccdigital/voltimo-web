"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

// Video recenze F-plyny (na výšku, jedna vycentrovaná karta).
const V = {
  heading: "Šla jsem si pro znalosti i certifikát",
  quote:
    "Praxi jsem měla, chtěla jsem víc znalostí a hlavně certifikát. Naučila jsem se spoustu nového do praxe i teorie. Bylo to těžké, ale lektor všechno trpělivě vysvětlil. Teď mě čeká ještě chlazení a elektrikář.",
  video: "/videos/videorecenze-fplyny-1.mp4",
  poster: "/videos/videorecenze-fplyny-1.jpg",
  len: "1:18",
};

export function FplynVideoProof() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const [playing, setPlaying] = useState(false);

  return (
    <div className="lp-videos lp-videos--single">
      <div className="lp-video lp-video--portrait">
        <div
          className={`lp-video__thumb lp-video__thumb--portrait${playing ? " is-playing" : ""}`}
          onClick={() => !playing && setPlaying(true)}
        >
          {playing ? (
            <video
              src={`${base}${V.video}`}
              poster={`${base}${V.poster}`}
              controls
              autoPlay
              playsInline
            />
          ) : (
            <>
              <Image
                src={`${base}${V.poster}`}
                alt={`Videorecenze – ${V.heading}`}
                fill
                sizes="(max-width: 920px) 100vw, 340px"
                style={{ objectFit: "cover" }}
              />
              <button
                type="button"
                className="lp-video__play"
                aria-label={`Přehrát videorecenzi – ${V.heading}`}
                onClick={() => setPlaying(true)}
              >
                <Play />
              </button>
              <span className="lp-video__badge">Videorecenze · {V.len}</span>
            </>
          )}
        </div>
        <div className="lp-video__cap">
          <strong>{V.heading}</strong>
          {V.quote && <p>„{V.quote}"</p>}
        </div>
      </div>
    </div>
  );
}
