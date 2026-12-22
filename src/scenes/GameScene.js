import * as Phaser from 'phaser';
import { WALK } from '../assets.js';
import { createSfx } from '../audio.js';
import { WORLD_H, WORLD_W, scareBoars, spawnBoar, updateBoar } from '../logic/boar.js';
import { frameAt } from '../logic/frames.js';
import { classifyHit } from '../logic/hit.js';
import { levelConfig } from '../logic/level.js';
import { applyHit } from '../logic/scoring.js';
import { addKill, addPoints, createSession, tickSession } from '../logic/session.js';
import { MAG_SIZE, createWeapon, fire, reloadProgress, startReload, tickWeapon } from '../logic/weapon.js';
import { label } from './ui.js';

const SCOPE_ZOOM = 2.6;
const DRAG_SPEED = 1.3;
const AIM_MIN_Y = 260;
const AIM_MAX_Y = WORLD_H - 20;
const LANE_DEPTH = { far: 10, mid: 20, near: 30 };
// A shot hits whatever is closest to the hunter first.
const LANE_ORDER = { near: 0, mid: 1, far: 2 };
const DEAD_LINGER = 1.6;
// Walk cycles per second.
const WALK_RATE = 1.5;
const FLEE_RATE = 3.6;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  init(data) {
    this.level = data.level ?? 1;
    this.startScore = data.score ?? 0;
  }

  create() {
    this.cfg = levelConfig(this.level);
    this.session = createSession(this.cfg, this.startScore);
    this.weapon = createWeapon();
    this.sfx = createSfx(this.sound.context);
    this.boars = [];
    this.aim = { x: WORLD_W / 2, y: 540 };
    this.scoped = false;
    this.zoomFactor = 1;
    this.swayTime = 0;
    this.spawnIn = 0.4;
    this.finished = false;
    this.dragId = null;
    this.view = { x: 0, y: 0, zoom: 1 };

    // The world camera zooms with the scope; the UI camera never does.
    this.uiCam = this.cameras.add(0, 0, this.scale.width, this.scale.height);

    this.world(this.add.image(0, 0, 'bg_far').setOrigin(0).setDisplaySize(WORLD_W, WORLD_H))
      .setScrollFactor(0.6, 1)
      .setDepth(0);
    this.world(this.add.image(0, 0, 'bg_mid').setOrigin(0).setDisplaySize(WORLD_W, WORLD_H)).setDepth(5);
    this.world(this.add.image(0, 0, 'bg_front').setOrigin(0).setDisplaySize(WORLD_W, WORLD_H)).setDepth(50);

    this.createHud();
    this.createControls();
    this.layout();

    this.scale.on('resize', this.layout, this);
    this.events.once('shutdown', () => this.scale.off('resize', this.layout, this));

    // A few boars are already out when the level starts.
    for (let i = 0; i < 3; i++) {
      const boar = this.addBoar();
      boar.model.x = WORLD_W * (0.2 + 0.3 * i) + Math.random() * 200;
    }
  }

  world(object) {
    this.uiCam.ignore(object);
    return object;
  }

  ui(object) {
    this.cameras.main.ignore(object);
    return object.setDepth(object.depth || 100);
  }

  createHud() {
    this.scopeMask = this.ui(this.add.graphics()).setDepth(60).setVisible(false);
    this.scopeImage = this.ui(this.add.image(0, 0, 'scope')).setDepth(61).setVisible(false);
    this.crosshair = this.ui(this.add.image(0, 0, 'crosshair')).setDepth(62);
    this.flash = this.ui(this.add.rectangle(0, 0, 10, 10, 0xffffff, 1)).setOrigin(0).setDepth(63).setAlpha(0);

    this.levelText = this.ui(label(this, 0, 0, '', 28)).setOrigin(0, 0);
    this.timeText = this.ui(label(this, 0, 0, '', 40)).setOrigin(0.5, 0);
    this.killText = this.ui(label(this, 0, 0, '', 28)).setOrigin(1, 0);
    // Ammo count on a dark backing so it reads against any foreground art.
    this.ammoPanel = this.ui(this.add.rectangle(0, 0, 150, 70, 0x000000, 0.45)).setOrigin(0, 1).setDepth(99);
    this.ammoIcon = this.ui(this.add.image(0, 0, 'icon_bullet')).setDisplaySize(26, 52).setOrigin(0.5, 1);
    this.ammoText = this.ui(label(this, 0, 0, '', 36)).setOrigin(0, 0.5);
    // Sweeps around the reload button while the rifle reloads.
    this.reloadRing = this.ui(this.add.graphics()).setDepth(101);
  }

  createControls() {
    const button = (key, size, onPress) => {
      const image = this.ui(this.add.image(0, 0, key)).setDisplaySize(size, size).setAlpha(0.85).setInteractive();
      image.on('pointerdown', () => {
        image.setAlpha(1);
        onPress();
      });
      const release = () => image.setAlpha(0.85);
      image.on('pointerup', release);
      image.on('pointerout', release);
      return image;
    };
    this.fireButton = button('btn_fire', 170, () => this.shoot());
    this.scopeButton = button('btn_scope', 120, () => this.toggleScope());
    this.reloadButton = button('btn_reload', 110, () => this.reload());

    // A touch that starts on a button never aims; any other touch drags the aim.
    this.input.on('pointerdown', (pointer, over) => {
      if (over.length === 0 && this.dragId === null) {
        this.dragId = pointer.id;
        this.dragLast = { x: pointer.x, y: pointer.y };
      }
    });
    this.input.on('pointermove', (pointer) => {
      if (pointer.id !== this.dragId || !pointer.isDown) return;
      const scale = DRAG_SPEED / this.view.zoom;
      this.aim.x = clamp(this.aim.x + (pointer.x - this.dragLast.x) * scale, 0, WORLD_W);
      this.aim.y = clamp(this.aim.y + (pointer.y - this.dragLast.y) * scale, AIM_MIN_Y, AIM_MAX_Y);
      this.dragLast = { x: pointer.x, y: pointer.y };
    });
    const endDrag = (pointer) => {
      if (pointer.id === this.dragId) this.dragId = null;
    };
    this.input.on('pointerup', endDrag);
    this.input.on('pointerupoutside', endDrag);

    // Keyboard, for playing on a computer.
    this.input.keyboard?.on('keydown-SPACE', () => this.shoot());
    this.input.keyboard?.on('keydown-SHIFT', () => this.toggleScope());
    this.input.keyboard?.on('keydown-R', () => this.reload());
  }

  layout() {
    const { width, height } = this.scale;
    this.cameras.main.setSize(width, height);
    this.uiCam.setSize(width, height);
    this.flash.setSize(width, height);

    this.levelText.setPosition(24, 14);
    this.timeText.setPosition(width / 2, 10);
    this.killText.setPosition(width - 24, 14);
    // Ammo sits with the weapon buttons, just above reload.
    this.ammoPanel.setPosition(width - 365, height - 158);
    this.ammoIcon.setPosition(width - 337, height - 167);
    this.ammoText.setPosition(width - 313, height - 193);

    this.fireButton.setPosition(width - 120, height - 120);
    this.scopeButton.setPosition(width - 100, height - 290);
    this.reloadButton.setPosition(width - 290, height - 90);
  }

  addBoar() {
    const model = spawnBoar(this.cfg, Math.random);
    const prefix = model.type === 'king' ? 'king' : 'boar';
    const sprite = this.world(this.add.image(model.x, model.y, WALK[prefix][0]))
      .setOrigin(0.5, 1)
      .setDisplaySize(model.w, model.h)
      .setDepth(LANE_DEPTH[model.lane]);
    const boar = { model, sprite, prefix, frames: WALK[prefix], cycle: Math.random(), deadFor: 0 };
    this.boars.push(boar);
    return boar;
  }

  /** Where a shot fired now would land: the aim plus scope sway. */
  aimPoint() {
    if (!this.scoped) return this.aim;
    return {
      x: this.aim.x + Math.sin(this.swayTime * 1.1) * 5,
      y: this.aim.y + Math.sin(this.swayTime * 1.7 + 1) * 3.5,
    };
  }

  toScreen(point) {
    return { x: (point.x - this.view.x) * this.view.zoom, y: (point.y - this.view.y) * this.view.zoom };
  }

  toggleScope() {
    if (this.finished) return;
    this.scoped = !this.scoped;
    this.swayTime = 0;
  }

  reload() {
    if (this.finished) return;
    if (startReload(this.weapon)) this.sfx.reload();
  }

  shoot() {
    if (this.finished) return;
    const result = fire(this.weapon);
    if (result === 'blocked') return;
    if (result === 'reloading') {
      this.sfx.empty();
      this.sfx.reload();
      return;
    }

    this.sfx.shot();
    const point = { ...this.aimPoint() };
    const target = [...this.boars]
      .sort((a, b) => LANE_ORDER[a.model.lane] - LANE_ORDER[b.model.lane])
      .map((boar) => ({ boar, hit: classifyHit(boar.model, point) }))
      .find((candidate) => candidate.hit);

    if (target) this.hitBoar(target.boar, target.hit, point);
    else this.miss(point);

    // Recoil kicks the aim up; the flash and shake sell the shot.
    this.aim.y = clamp(this.aim.y - 16 / this.zoomFactor, AIM_MIN_Y, AIM_MAX_Y);
    this.cameras.main.shake(90, 0.004);
    this.flash.setAlpha(0.3);
    this.tweens.add({ targets: this.flash, alpha: 0, duration: 120 });

    if (this.weapon.rounds === 0 && startReload(this.weapon)) this.sfx.reload();
  }

  hitBoar(boar, hit, point) {
    const { killed, points } = applyHit(boar.model, hit);
    if (killed) {
      addKill(this.session, points);
      boar.sprite
        .setTexture(`${boar.prefix}_dead`)
        .setDisplaySize(boar.model.w, boar.model.h)
        .setPosition(boar.model.x, boar.model.y)
        .setRotation(0);
      this.sfx.squeal();
      this.popup(point, hit === 'head' ? `爆头！+${points}` : `+${points}`, hit === 'head' ? '#ffd23f' : '#ffffff');
      return;
    }
    // A wounded boar king bolts away from the shooter's last shot.
    addPoints(this.session, points);
    boar.model.state = 'flee';
    this.sfx.squeal();
    this.popup(point, `+${points} 再来一枪！`, '#ffb199');
    boar.sprite.setTint(0xff7777);
    this.time.delayedCall(160, () => boar.sprite.clearTint());
  }

  miss(point) {
    scareBoars(this.boars.map((boar) => boar.model), point);
    const dust = this.world(this.add.circle(point.x, point.y, 6, 0xd8c8a0, 0.9)).setDepth(40);
    this.tweens.add({
      targets: dust,
      scale: 4,
      alpha: 0,
      duration: 350,
      onComplete: () => dust.destroy(),
    });
  }

  popup(worldPoint, text, color) {
    const at = this.toScreen(worldPoint);
    const popup = this.ui(label(this, at.x, at.y - 30, text, 34, color)).setDepth(70);
    this.tweens.add({
      targets: popup,
      y: at.y - 110,
      alpha: 0,
      duration: 900,
      ease: 'Quad.easeIn',
      onComplete: () => popup.destroy(),
    });
  }

  update(_time, delta) {
    const dt = Math.min(delta / 1000, 0.05);
    this.swayTime += dt;

    if (!this.finished) {
      tickSession(this.session, dt);
      tickWeapon(this.weapon, dt);
      this.spawnIn -= dt;
      const alive = this.boars.filter((boar) => boar.model.state !== 'dead').length;
      if (this.spawnIn <= 0 && alive < this.cfg.maxAlive) {
        this.addBoar();
        this.spawnIn = this.cfg.spawnEvery;
      }
    }

    this.updateBoars(dt);
    this.updateCamera(dt);
    this.updateHud();

    if (!this.finished && this.session.status !== 'playing') this.finish();
  }

  updateBoars(dt) {
    for (const boar of this.boars) {
      const { model, sprite } = boar;
      updateBoar(model, dt, Math.random);

      if (model.state === 'dead') {
        boar.deadFor += dt;
        sprite.setAlpha(clamp((DEAD_LINGER - boar.deadFor) / 0.5, 0, 1));
        if (boar.deadFor >= DEAD_LINGER) model.gone = true;
        continue;
      }

      // Legs cycle through the walk frames while the body bobs and rocks with
      // each step; a grazing boar nods gently instead.
      let key = boar.frames[0];
      let bob = 0;
      let tilt = 0;
      if (model.state === 'graze') {
        // There is no grazing picture for the boar king; it just stands.
        if (boar.prefix === 'boar') key = 'boar_graze';
        boar.cycle += dt * 0.5;
        tilt = Math.sin(boar.cycle * Math.PI * 2) * 0.03;
      } else {
        const fleeing = model.state === 'flee';
        boar.cycle += dt * (fleeing ? FLEE_RATE : WALK_RATE);
        key = frameAt(boar.frames, boar.cycle);
        const step = boar.cycle * Math.PI * 2;
        bob = Math.abs(Math.sin(step)) * model.h * (fleeing ? 0.07 : 0.035);
        tilt = Math.sin(step) * (fleeing ? 0.07 : 0.03);
      }
      sprite
        .setPosition(model.x, model.y - bob)
        .setFlipX(model.dir < 0)
        .setRotation(tilt * model.dir);
      if (sprite.texture.key !== key) sprite.setTexture(key).setDisplaySize(model.w, model.h);
    }

    this.boars = this.boars.filter((boar) => {
      if (boar.model.gone) boar.sprite.destroy();
      return !boar.model.gone;
    });
  }

  updateCamera(dt) {
    const { width, height } = this.scale;
    const target = this.scoped ? SCOPE_ZOOM : 1;
    this.zoomFactor += (target - this.zoomFactor) * Math.min(1, dt * 14);

    // At zoom 1 the world always covers the screen, whatever its shape.
    const zoom = Math.max(height / WORLD_H, width / WORLD_W) * this.zoomFactor;
    const viewW = width / zoom;
    const viewH = height / zoom;
    const point = this.aimPoint();
    this.view = {
      x: clamp(point.x - viewW / 2, 0, WORLD_W - viewW),
      y: clamp(point.y - viewH / 2, 0, WORLD_H - viewH),
      zoom,
    };
    this.cameras.main.setZoom(zoom).centerOn(this.view.x + viewW / 2, this.view.y + viewH / 2);

    // The crosshair sits wherever the aim point lands on screen, so it can
    // still reach the edges of the world where the view cannot scroll further.
    const at = this.toScreen(point);
    const scopeOn = this.zoomFactor > 1.4;
    this.crosshair.setPosition(at.x, at.y).setVisible(!scopeOn);
    this.scopeImage.setVisible(scopeOn);
    this.scopeMask.setVisible(scopeOn);
    if (scopeOn) {
      const size = height * 0.96;
      const half = size / 2;
      this.scopeImage.setPosition(at.x, at.y).setDisplaySize(size, size);
      this.scopeMask.clear().fillStyle(0x000000, 1);
      this.scopeMask.fillRect(0, 0, width, at.y - half + 1);
      this.scopeMask.fillRect(0, at.y + half - 1, width, height);
      this.scopeMask.fillRect(0, 0, at.x - half + 1, height);
      this.scopeMask.fillRect(at.x + half - 1, 0, width, height);
    }
  }

  updateHud() {
    const { session, weapon } = this;
    const seconds = Math.ceil(session.timeLeft);
    this.levelText.setText(`第 ${this.level} 关   分数 ${session.score}`);
    this.timeText
      .setText(`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`)
      .setColor(seconds <= 10 ? '#ff6b5a' : '#ffffff');
    this.killText.setText(`野猪 ${session.kills}/${session.target}`);
    this.ammoText
      .setText(`${weapon.rounds}/${MAG_SIZE}`)
      .setColor(weapon.rounds === 0 ? '#ff6b5a' : '#ffffff');

    const progress = reloadProgress(weapon);
    const { x, y, displayWidth } = this.reloadButton;
    this.reloadRing.clear();
    this.reloadButton.setTint(weapon.reloading ? 0x888888 : 0xffffff);
    if (weapon.reloading) {
      const start = -Math.PI / 2;
      this.reloadRing.lineStyle(8, 0xffb040, 1);
      this.reloadRing.beginPath();
      this.reloadRing.arc(x, y, displayWidth / 2 - 6, start, start + progress * Math.PI * 2);
      this.reloadRing.strokePath();
    }
  }

  finish() {
    this.finished = true;
    this.scoped = false;
    const { session } = this;
    this.time.delayedCall(1100, () =>
      this.scene.start('Result', {
        won: session.status === 'won',
        level: this.level,
        score: session.score,
        timeBonus: session.timeBonus,
        kills: session.kills,
        target: session.target,
      }),
    );
  }
}
