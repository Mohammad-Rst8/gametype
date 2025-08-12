// src/pages/Game.tsx  (یا هر جایی که قبلاً بود)
import React, { useRef } from "react";
import CannonColumn from "./components/CannonColumn";
import PhaserCanvas from "./components/PhaserCanvas";

export default function Game() {
  // ref برای نگهداری API ای که از PhaserCanvas میاد
  const phaserApiRef = useRef<{ shoot: (letter?: string) => void } | null>(null);

  // این تابع را CannonColumn صدا می‌زند
  const shootBullet = (letter: string) => {
    console.log(`شلیک از حرف ${letter}`);
    // فقط صدا می‌زنیم — همه‌ی منطق شلیک داخل PhaserScene است
    phaserApiRef.current?.shoot(letter);
  };

  return (
    <div className="h-screen flex w-full" style={{ backgroundImage: "url(/bg.jpg)" }}>
      {/* ناحیه بازی */}
      <div className="flex-1">
        <PhaserCanvas onReady={(api) => (phaserApiRef.current = api)} />
      </div>

      {/* ستون دکمه‌ها */}
      <CannonColumn onShoot={shootBullet} />
    </div>
  );
}
