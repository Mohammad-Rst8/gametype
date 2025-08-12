// src/components/PhaserCanvas.tsx
import React, { useEffect, useRef } from "react";
import Phaser from "phaser";
import GameScene from "./GameScene";

type Api = {
  shoot: (letter?: string) => void;
};

export default function PhaserCanvas({ onReady }: { onReady?: (api: Api) => void }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: containerRef.current, // mount داخل این div
      width: 900,
      height: 600,
      backgroundColor: "#1e1e1e",
      physics: { default: "arcade", arcade: { debug: false } },
      scene: GameScene,
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    // گرفتن instance از scene و منتظر بودن تا "ready" شو
    const tryGetScene = () => {
      const sc = game.scene.getScene("GameScene") as GameScene | undefined;
      if (sc) {
        // صبر کن تا Scene رویداد ready emit کنه
        sc.events.once("ready", (sceneInstance: GameScene) => {
          // آماده شد — به بیرون API بده
          onReady?.({
            shoot: (letter?: string) => {
              sceneInstance.shootBullet(letter);
            },
          });
        });
      } else {
        // اگر هنوز ساخته نشده، کمی بعد دوباره چک کن
        setTimeout(tryGetScene, 50);
      }
    };
    tryGetScene();

    return () => {
      game.destroy(true);
      gameRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={containerRef} style={{ width: "100%", height: 600 }} />;
}
