
"use client";

import { forwardRef, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import HTMLFlipBook from "react-pageflip";

const Page = forwardRef<
  HTMLDivElement,
  {
    children: ReactNode;
    className?: string;
  }
>(({ children, className = "" }, ref) => (
  <div ref={ref} className={`book-page ${className}`}>
    {children}
  </div>
));

Page.displayName = "Page";

function HuskyIcon({ size = 76 }: { size?: number }) {
  return (
    <Image
      src="/husky_silhouette.png"
      alt="Husky silhouette"
      width={877}
      height={923}
      priority
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
      }}
    />
  );
}

type FlowerType = "daisy" | "rose" | "layered";

function Flower({
  x,
  y,
  color,
  delay,
  size = 1,
  type = "daisy",
}: {
  x: number;
  y: number;
  color: string;
  delay: number;
  size?: number;
  type?: FlowerType;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="bouquet-flower-sway">
        <g
          className="bouquet-flower-head"
          style={{ "--flower-delay": `${delay}s` } as CSSProperties}
        >
          {type === "rose" ? (
            <>
              <circle r="21" fill={color} />
              <path
                d="M-15 2 C-22 -13 -3 -25 12 -16 C27 -7 21 13 5 17 C-10 21 -18 8 -8 0 C-1 -7 10 -4 10 4 C9 10 2 11 -2 7"
                fill="#fff0f5"
                stroke={color}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M-5 -3 C-1 -10 9 -8 10 0"
                fill="none"
                stroke="#d98eaa"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              {Array.from({
                length: type === "layered" ? 12 : 10,
              }).map((_, index) => (
                <ellipse
                  key={index}
                  cx="0"
                  cy={type === "layered" ? "-18" : "-16"}
                  rx={type === "layered" ? "8" : "7.5"}
                  ry={type === "layered" ? "16" : "13"}
                  fill={color}
                  transform={`rotate(${
                    (360 / (type === "layered" ? 12 : 10)) * index
                  })`}
                />
              ))}

              {type === "layered" &&
                Array.from({ length: 8 }).map((_, index) => (
                  <ellipse
                    key={`inner-${index}`}
                    cx="0"
                    cy="-10"
                    rx="5"
                    ry="9"
                    fill="#f8d9e4"
                    transform={`rotate(${index * 45 + 22.5})`}
                  />
                ))}

              <circle r="8" fill="#e9bd72" />
              <circle
                cx="-2.5"
                cy="-2.5"
                r="2.5"
                fill="#fff0bd"
              />
            </>
          )}
        </g>
      </g>
    </g>
  );
}

function FlowerBouquet() {
  const [bloomed, setBloomed] = useState(false);

  const flowers: Array<{
    x: number;
    y: number;
    color: string;
    delay: number;
    size: number;
    type: FlowerType;
  }> = [
    { x: 210, y: 66, color: "#e9a6bd", delay: 0.05, size: 1.05, type: "rose" },
    { x: 155, y: 91, color: "#f3bfd0", delay: 0.12, size: 0.92, type: "daisy" },
    { x: 267, y: 91, color: "#d98eaa", delay: 0.18, size: 0.96, type: "layered" },
    { x: 105, y: 132, color: "#eaa9c0", delay: 0.24, size: 0.86, type: "layered" },
    { x: 205, y: 126, color: "#f4c5d5", delay: 0.3, size: 0.92, type: "daisy" },
    { x: 315, y: 137, color: "#e6a0b9", delay: 0.36, size: 0.86, type: "rose" },
    { x: 143, y: 174, color: "#d98eaa", delay: 0.42, size: 0.88, type: "daisy" },
    { x: 250, y: 171, color: "#f1b6ca", delay: 0.48, size: 0.94, type: "layered" },
    { x: 190, y: 198, color: "#e8a4bc", delay: 0.54, size: 0.82, type: "rose" },
    { x: 292, y: 207, color: "#f3bfd0", delay: 0.6, size: 0.78, type: "daisy" },
    { x: 92, y: 190, color: "#f0b4c9", delay: 0.66, size: 0.72, type: "daisy" },
    { x: 230, y: 225, color: "#d98eaa", delay: 0.72, size: 0.72, type: "rose" },
    { x: 155, y: 230, color: "#f4c5d5", delay: 0.78, size: 0.7, type: "layered" },
  ];

  return (
    <div className={`bouquet-interactive ${bloomed ? "is-bloomed" : ""}`}>
      <svg
        className="bouquet-art"
        viewBox="0 0 420 440"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="A full bouquet of pink flowers"
      >
        <defs>
          <linearGradient id="wrapGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbe3ec" />
            <stop offset="52%" stopColor="#f3c7d8" />
            <stop offset="100%" stopColor="#e6a9c1" />
          </linearGradient>

          <linearGradient id="wrapFold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff5f8" />
            <stop offset="100%" stopColor="#f6d7e3" />
          </linearGradient>

          <linearGradient id="ribbonGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d18aa7" />
            <stop offset="100%" stopColor="#ad6685" />
          </linearGradient>
        </defs>

        {/* SPARKLES */}
        <g className="bouquet-sparkles">
          <path d="M48 112 L54 126 L68 132 L54 138 L48 152 L42 138 L28 132 L42 126Z" fill="#d69ab3" />
          <path d="M365 105 L370 117 L382 122 L370 127 L365 139 L360 127 L348 122 L360 117Z" fill="#d69ab3" />
          <path d="M62 238 L66 247 L75 251 L66 255 L62 264 L58 255 L49 251 L58 247Z" fill="#e2a9be" />
          <path d="M344 245 L348 254 L357 258 L348 262 L344 271 L340 262 L331 258 L340 254Z" fill="#e2a9be" />

          <circle cx="83" cy="83" r="4" fill="#e6b2c5" />
          <circle cx="340" cy="75" r="4" fill="#e6b2c5" />
          <circle cx="28" cy="190" r="3" fill="#d69ab3" />
          <circle cx="390" cy="185" r="3" fill="#d69ab3" />
          <circle cx="110" cy="55" r="2.5" fill="#e6b2c5" />
          <circle cx="302" cy="48" r="2.5" fill="#e6b2c5" />
        </g>

        {/* STEMS */}
        <g className="bouquet-stems">
          <path d="M210 80 Q205 190 210 315" stroke="#78977b" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M155 100 Q165 205 205 315" stroke="#78977b" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M267 100 Q250 205 215 315" stroke="#78977b" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M105 140 Q130 230 200 315" stroke="#78977b" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M315 145 Q285 235 220 315" stroke="#78977b" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M143 180 Q160 245 205 315" stroke="#78977b" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M250 175 Q240 245 215 315" stroke="#78977b" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M190 205 Q190 255 205 315" stroke="#78977b" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M292 210 Q270 265 220 315" stroke="#78977b" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M92 193 Q125 260 195 315" stroke="#78977b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M230 228 Q225 270 215 315" stroke="#78977b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M155 233 Q175 270 205 315" stroke="#78977b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>

        {/* LEAVES */}
        <g className="bouquet-leaves">
          <path d="M143 230 Q75 175 72 218 Q94 253 143 230Z" fill="#91ae91" />
          <path d="M150 254 Q83 222 92 264 Q117 286 150 254Z" fill="#a4b99a" />
          <path d="M176 270 Q120 245 127 282 Q151 299 176 270Z" fill="#91ae91" />
          <path d="M276 228 Q344 170 350 216 Q329 252 276 228Z" fill="#91ae91" />
          <path d="M267 255 Q333 220 325 262 Q300 286 267 255Z" fill="#a4b99a" />
          <path d="M244 278 Q300 242 295 281 Q271 301 244 278Z" fill="#91ae91" />
          <path d="M205 250 Q165 205 182 194 Q214 218 205 250Z" fill="#78977b" />
          <path d="M224 250 Q260 205 246 194 Q217 219 224 250Z" fill="#78977b" />
        </g>

        {/* FLOWERS */}
        <g className="bouquet-flowers">
          {flowers.map((flower, index) => (
            <Flower key={index} {...flower} />
          ))}
        </g>

        {/* WRAPPING PAPER */}
        <g className="bouquet-wrap">
          <path d="M48 267 Q210 315 372 267 L315 405 Q210 438 105 405Z" fill="url(#wrapGradient)" stroke="#dba3b9" strokeWidth="2" />
          <path d="M48 267 Q210 322 372 267 L350 310 Q210 360 70 310Z" fill="url(#wrapFold)" opacity="0.95" />
          <path d="M105 405 L210 330 L315 405 Q210 438 105 405Z" fill="#e9b8ca" opacity="0.55" />
          <path d="M48 267 Q210 315 372 267" fill="none" stroke="#d69ab3" strokeWidth="2" />
        </g>

        {/* RIBBON */}
        <g className="bouquet-ribbon">
          <path d="M210 331 C173 294 135 323 184 359 L210 340Z" fill="url(#ribbonGradient)" stroke="#bd7894" strokeWidth="1.5" />
          <path d="M210 331 C247 294 285 323 236 359 L210 340Z" fill="url(#ribbonGradient)" stroke="#bd7894" strokeWidth="1.5" />
          <path d="M199 337 L185 390 L211 369 L233 390 L221 337Z" fill="#c785a1" />
          <circle cx="210" cy="335" r="11" fill="#bd7894" />
          <circle cx="207" cy="332" r="3" fill="#e8b6c8" opacity="0.8" />
        </g>
      </svg>

      <button
        type="button"
        className="bloom-button"
        onClick={() => setBloomed((value) => !value)}
        aria-pressed={bloomed}
      >
        {bloomed ? "Close the bouquet" : "Bloom the bouquet"}
      </button>
    </div>
  );
}

export default function LoveBook() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Mulai musik ketika cover pertama kali diklik.
  const startMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      audio.volume = 0.4;

      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Gagal memutar musik:", error);
        setIsPlaying(false);
      }
    }
  };

  // Tombol untuk pause dan play musik.
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Gagal memutar musik:", error);
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <main className="love-book-container">

      {/* AUDIO PLAYER */}
      <audio
        ref={audioRef}
        src="/kiss%20me.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <header className="book-heading">
        <span className="eyebrow">
          A LITTLE LETTER FOR NADINE
        </span>

        <h1>Nadine's Letter</h1>

        <p>
          Every page have a little surprise.
        </p>
      </header>

      <section className="book-wrapper">
        <HTMLFlipBook
          width={400}
          height={565}
          size="fixed"
          minWidth={300}
          maxWidth={400}
          minHeight={420}
          maxHeight={565}
          showCover={true}
          usePortrait={true}
          autoSize={false}
          mobileScrollSupport={true}
          drawShadow={true}
          flippingTime={1000}
          maxShadowOpacity={0.25}
          className="love-flipbook"
        >
          {/* PAGE 01 - COVER */}
          <Page className="cover-page">
            <div
              className="cover-content"
              onClick={startMusic}
              style={{ cursor: "pointer" }}
            >
              <HuskyIcon size={76} />

              <span className="cover-small">
                A LITTLE LETTER
              </span>

              <h2>For Nadine</h2>

              <div className="cover-divider" />

              <p>Open this little letter</p>
            </div>

            <span className="page-number">01</span>
          </Page>

          {/* PAGE 02 */}
          <Page>
            <div className="page-content">
              <h2>Hi, Nadine!</h2>

              <p>
                I don&apos;t know where to begin, but I know
                that you love flowers from your repost
                on tiktok video I saw before.
              </p>

              <p>
                So I decided to put some of those flowers
                into this little letter.
              </p>

              <p>
                PS. I don&apos;t know what your favorite flowers.
                So, I put some kind of flowers.
              </p>

              <span className="signature">
                Cheers, Owen.
              </span>
            </div>

            <span className="page-number">02</span>
          </Page>

          {/* PAGE 03 */}
          <Page>
            <div className="page-content">
              <h2>Hi, Nadine!</h2>

              <div
                className="photo-placeholder memory-photo"
                style={{
                  height: 200,
                  margin: "5px 0 15px",
                  padding: 0,
                  overflow: "hidden",
                  display: "block",
                  border: "1px solid #f3e5e9",
                  background: "#fff2f6",
                }}
              >
                <Image
                  src="/kiss%20me.jpeg"
                  alt="Kiss Me"
                  width={1200}
                  height={800}
                  priority
                  draggable={false}
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              </div>

              <p>
                Honestly, I don&apos;t know what song you listen
                recently, but Kiss Me by Sixpence None The Richer
                still fit, right? :D
              </p>
            </div>

            <span className="page-number">03</span>
          </Page>

          {/* PAGE 04 */}
          <Page>
            <div className="page-content">
              <h2>Hi, Nadine!</h2>

              <ul className="love-list">
                <li>The page after this,</li>
                <li>You will be see some flowers.</li>
                <li>Just some virtual flowers.</li>
                <li>But, we can buy the real one later!</li>
              </ul>
            </div>

            <span className="page-number">04</span>
          </Page>

          {/* PAGE 05 - INTERACTIVE FLOWER BOUQUET */}
          <Page className="bouquet-page">
            <div className="bouquet-page-content">
              <FlowerBouquet />
            </div>

            <span className="page-number">05</span>
          </Page>

          {/* PAGE 06 */}
          <Page className="ending-page">
            <div className="cover-content">
              <HuskyIcon size={86} />

              <h2>See You!</h2>

              <p>
                Maaf yaa udah judes dan bikin kamu marah
              </p>

              <p>
                JANGAN MARAH LAGI YAAA :D
              </p>

              <div className="cover-divider" />

              <span>Btw, it&apos;s Shiro silhouette</span>
            </div>

            <span className="page-number">06</span>
          </Page>
        </HTMLFlipBook>
      </section>

      {/* MUSIC CONTROL */}
      <button
        type="button"
        className="music-button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        <span>{isPlaying ? "♫" : "♪"}</span>
        <span>{isPlaying ? "Pause Music" : "Play Music"}</span>
      </button>

      <footer className="book-footer">
        Made with love © 2026 by Owen
      </footer>
    </main>
  );
}
