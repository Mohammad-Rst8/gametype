// src/game/GameScene.ts
import Phaser from "phaser";

export default class GameScene extends Phaser.Scene {
  public cannon!: Phaser.Physics.Arcade.Image;
  public bullets!: Phaser.Physics.Arcade.Group;

  constructor() {
    super({ key: "GameScene" });
  }

  preload(): void {
    // تصاویر را در پوشه‌ی public/assets قرار بده:
    // public/assets/cannon.png , public/assets/bullet.png
    this.load.image("cannon", "/cannon.jpg");
    this.load.image("bullet", "/bullet.png");
  }

  create(): void {
    // توپ را اضافه کن (با فیزیک تا راحت velocity بزنیم)
    this.cannon = this.physics.add.image(750, 300, "cannon").setImmovable(true);

    // گروه گلوله‌ها (آرکید)
    this.bullets = this.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      maxSize: 60,
      runChildUpdate: false,
    });

    // (اختیاری) زمینه/دیگر آبجکت‌ها را اینجا اضافه کن

    // اعلام اینکه Scene آماده است؛ React سپس می‌تواند متدها را صدا بزند
    this.events.emit("ready", this);
  }

  /**
   * تابع عمومی که React صدا می‌زند.
   * letter را می‌گیریم اما فعلاً فقط جهت‌نما نیست — تو می‌تونی بر اساس letter هدف‌گیری کنی.
   */
  public shootBullet(letter?: string): void {
    const bullet = this.bullets.get(this.cannon.x - 30, this.cannon.y, "bullet") as Phaser.Physics.Arcade.Image | null;
    if (!bullet) return;

    // نمایش و فعال‌سازی
    bullet.setActive(true);
    bullet.setVisible(true);

    // اطمینان از وجود body (در صورت لزوم فعالش کن)
    if (!bullet.body) {
      this.physics.world.enable(bullet);
    }
    const body = bullet.body as Phaser.Physics.Arcade.Body;
    body.setAllowGravity(false);
    body.setVelocityX(-420); // سرعت به چپ، عدد رو تنظیم کن

    // حذف گلوله وقتی از صحنه خارج شد (در update هم می‌شه چک کرد)
    // این روش ساده: در update از بین می‌بریم تا از event های worldbounds پیچیده اجتناب کنیم
  }

  update(): void {
    // پاکسازی گلوله‌های بیرون از صفحه
    this.bullets.getChildren().forEach((c) => {
      const b = c as Phaser.Physics.Arcade.Image;
      if (b.x < -50) {
        b.destroy();
      }
    });
  }
}
