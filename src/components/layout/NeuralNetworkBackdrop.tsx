import { useEffect, useRef } from "react";
import "../../styles/layout/neural-network-backdrop.css";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

type SectionId = "home" | "projects" | "skills" | "experience" | "contact";

type NeuralNetworkBackdropProps = {
  konamiProgress?: number;
  gravityMode?: boolean;
  blackHoleMode?: boolean;
  sectionId?: SectionId;
};

type SectionTuning = {
  speedMultiplier: number;
  connectionDistance: number;
  mouseDistance: number;
  nodeAlpha: number;
  glowAlpha: number;
};

function getSectionTuning(section: SectionId): SectionTuning {
  switch (section) {
    case "home":
      return {
        speedMultiplier: 0.45,
        connectionDistance: 110,
        mouseDistance: 120,
        nodeAlpha: 0.55,
        glowAlpha: 0.1,
      };
    case "projects":
      return {
        speedMultiplier: 1.35,
        connectionDistance: 220,
        mouseDistance: 210,
        nodeAlpha: 0.9,
        glowAlpha: 0.28,
      };
    case "skills":
      return {
        speedMultiplier: 0.6,
        connectionDistance: 190,
        mouseDistance: 150,
        nodeAlpha: 0.95,
        glowAlpha: 0.3,
      };
    case "experience":
      return {
        speedMultiplier: 0.3,
        connectionDistance: 125,
        mouseDistance: 140,
        nodeAlpha: 0.62,
        glowAlpha: 0.12,
      };
    case "contact":
      return {
        speedMultiplier: 1.05,
        connectionDistance: 150,
        mouseDistance: 320,
        nodeAlpha: 0.92,
        glowAlpha: 0.24,
      };
    default:
      return {
        speedMultiplier: 1,
        connectionDistance: 150,
        mouseDistance: 180,
        nodeAlpha: 0.75,
        glowAlpha: 0.18,
      };
  }
}

export default function NeuralNetworkBackdrop({
  konamiProgress = 0,
  gravityMode = false,
  blackHoleMode = false,
  sectionId = "home",
}: NeuralNetworkBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const progressRef = useRef(konamiProgress);
  const gravityModeRef = useRef(gravityMode);
  const blackHoleModeRef = useRef(blackHoleMode);
  const sectionIdRef = useRef<SectionId>(sectionId);

  useEffect(() => {
    progressRef.current = konamiProgress;
  }, [konamiProgress]);

  useEffect(() => {
    gravityModeRef.current = gravityMode;
  }, [gravityMode]);

  useEffect(() => {
    blackHoleModeRef.current = blackHoleMode;
  }, [blackHoleMode]);

  useEffect(() => {
    sectionIdRef.current = sectionId;
  }, [sectionId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];

    const pointer = { x: 0, y: 0 };
    let isPointerInside = false;

    const NODE_COUNT_BASE = prefersReducedMotion ? 28 : 52;
    const BASE_MAX_SPEED = prefersReducedMotion ? 0.18 : 0.35;
    const MAX_KONAMI_STEPS = 10;

    // Big Bang lifecycle tuning
    const COLLAPSE_RADIUS = 55;
    const COLLAPSE_RATIO = 0.82;
    const COLLAPSE_HOLD_FRAMES = 45;

    const BIG_BANG_FLASH_DURATION = 900;
    const BIG_BANG_GRAVITY_PAUSE = 2200;
    const BIG_BANG_COOLDOWN = 3500;

    let collapseFrames = 0;
    let bigBangStartedAt = -Infinity;
    let gravityPausedUntil = 0;
    let bigBangCooldownUntil = 0;

    const bigBangCenter = {
      x: 0,
      y: 0,
    };

    const getCssVar = (name: string, fallback: string) => {
      const value = getComputedStyle(document.body).getPropertyValue(name).trim();
      return value || fallback;
    };

    const makeNode = (): Node => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * BASE_MAX_SPEED * 2,
      vy: (Math.random() - 0.5) * BASE_MAX_SPEED * 2,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      pointer.x = width * 0.5;
      pointer.y = height * 0.5;

      const area = width * height;
      const scaledCount = Math.max(
        22,
        Math.min(90, Math.round((area / 1400000) * NODE_COUNT_BASE))
      );

      nodes = Array.from({ length: scaledCount }, makeNode);
      collapseFrames = 0;
    };

    const getCollapseState = () => {
      if (nodes.length === 0) {
        return {
          ratio: 0,
          centerX: width * 0.5,
          centerY: height * 0.5,
        };
      }

      let centerX = 0;
      let centerY = 0;

      for (const node of nodes) {
        centerX += node.x;
        centerY += node.y;
      }

      centerX /= nodes.length;
      centerY /= nodes.length;

      let collapsedCount = 0;

      for (const node of nodes) {
        const dist = Math.hypot(node.x - centerX, node.y - centerY);

        if (dist <= COLLAPSE_RADIUS) {
          collapsedCount += 1;
        }
      }

      return {
        ratio: collapsedCount / nodes.length,
        centerX,
        centerY,
      };
    };

    const triggerBigBang = (
      centerX: number,
      centerY: number,
      now: number
    ) => {
      bigBangCenter.x = centerX;
      bigBangCenter.y = centerY;

      bigBangStartedAt = now;
      gravityPausedUntil = now + BIG_BANG_GRAVITY_PAUSE;
      bigBangCooldownUntil = now + BIG_BANG_COOLDOWN;
      collapseFrames = 0;

      for (const node of nodes) {
        const angle = Math.random() * Math.PI * 2;
        const spawnRadius = Math.random() * 18;

        node.x = centerX + Math.cos(angle) * spawnRadius;
        node.y = centerY + Math.sin(angle) * spawnRadius;

        const explosionSpeed = 1.4 + Math.random() * 3.2;
        const tangentialKick = (Math.random() - 0.5) * 0.8;

        node.vx =
          Math.cos(angle) * explosionSpeed -
          Math.sin(angle) * tangentialKick;

        node.vy =
          Math.sin(angle) * explosionSpeed +
          Math.cos(angle) * tangentialKick;
      }
    };

    const draw = () => {
      const surface = getCssVar("--surface", "#0f172a");
      const accent = getCssVar("--accent", "#8b5cf6");
      const text = getCssVar("--text-1", "#e5e7eb");

      const progress = progressRef.current;
      const gravityActive = gravityModeRef.current;
      const blackHoleActive = blackHoleModeRef.current;
      const tuning = getSectionTuning(sectionIdRef.current);

      const progressRatio = Math.max(
        0,
        Math.min(1, progress / MAX_KONAMI_STEPS)
      );
      const litCount = Math.round(
        progressRatio * Math.min(nodes.length, 18)
      );

      const now = performance.now();
      const time = now * 0.001;

      const orbitCenterX =
        width * 0.5 + Math.cos(time * 0.8) * width * 0.08;
      const orbitCenterY =
        height * 0.5 + Math.sin(time * 1.1) * height * 0.06;

      const gravityCenterX =
        blackHoleActive && isPointerInside ? pointer.x : orbitCenterX;
      const gravityCenterY =
        blackHoleActive && isPointerInside ? pointer.y : orbitCenterY;

      const maxSpeed = BASE_MAX_SPEED * tuning.speedMultiplier;
      const connectionDistance = tuning.connectionDistance;
      const mouseDistance = tuning.mouseDistance;

      const gravitySuppressed = now < gravityPausedUntil;
      const effectiveGravityActive = gravityActive && !gravitySuppressed;

      const timeSinceBigBang = now - bigBangStartedAt;
      const explosionActive =
        timeSinceBigBang >= 0 &&
        timeSinceBigBang < BIG_BANG_GRAVITY_PAUSE;

      ctx.clearRect(0, 0, width, height);

      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, surface);
      bg.addColorStop(1, "#000000");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Bright flash + expanding shockwave.
      const bangAge = now - bigBangStartedAt;

      if (bangAge >= 0 && bangAge < BIG_BANG_FLASH_DURATION) {
        const bangProgress = bangAge / BIG_BANG_FLASH_DURATION;
        const eased = 1 - Math.pow(1 - bangProgress, 3);
        const flashAlpha = Math.pow(1 - bangProgress, 2);

        const maxRadius = Math.max(width, height) * 0.75;
        const radius = 20 + eased * maxRadius;

        ctx.save();
        ctx.globalCompositeOperation = "screen";

        const flash = ctx.createRadialGradient(
          bigBangCenter.x,
          bigBangCenter.y,
          0,
          bigBangCenter.x,
          bigBangCenter.y,
          radius
        );

        flash.addColorStop(
          0,
          `rgba(255, 255, 255, ${flashAlpha})`
        );
        flash.addColorStop(
          0.08,
          hexToRgba(text, flashAlpha * 0.9)
        );
        flash.addColorStop(
          0.25,
          hexToRgba(accent, flashAlpha * 0.65)
        );
        flash.addColorStop(1, hexToRgba(accent, 0));

        ctx.fillStyle = flash;
        ctx.beginPath();
        ctx.arc(
          bigBangCenter.x,
          bigBangCenter.y,
          radius,
          0,
          Math.PI * 2
        );
        ctx.fill();

        ctx.strokeStyle = `rgba(255, 255, 255, ${flashAlpha * 0.8})`;
        ctx.lineWidth = 1 + flashAlpha * 5;
        ctx.beginPath();
        ctx.arc(
          bigBangCenter.x,
          bigBangCenter.y,
          radius * 0.72,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        ctx.restore();
      }

      for (const node of nodes) {
        if (effectiveGravityActive) {
          const dx = gravityCenterX - node.x;
          const dy = gravityCenterY - node.y;
          const dist = Math.max(20, Math.hypot(dx, dy));

          const nx = dx / dist;
          const ny = dy / dist;

          const blackHoleBoost = blackHoleActive ? 2.2 : 1;
          const pull =
            Math.min(0.045, 1 / dist) * 2.2 * blackHoleBoost;
          const swirl = blackHoleActive ? 0.032 : 0.018;

          node.vx += nx * pull - ny * swirl;
          node.vy += ny * pull + nx * swirl;

          node.vx *= blackHoleActive ? 0.975 : 0.985;
          node.vy *= blackHoleActive ? 0.975 : 0.985;
        }

        const allowedMaxSpeed = explosionActive
          ? Math.max(4.5, maxSpeed)
          : maxSpeed;

        const speed = Math.hypot(node.vx, node.vy);

        if (speed > allowedMaxSpeed) {
          const ratio = allowedMaxSpeed / speed;
          node.vx *= ratio;
          node.vy *= ratio;
        }

        if (explosionActive) {
          node.vx *= 0.994;
          node.vy *= 0.994;
        }

        node.x += node.vx;
        node.y += node.vy;

        if (!effectiveGravityActive) {
          if (node.x <= 0 || node.x >= width) node.vx *= -1;
          if (node.y <= 0 || node.y >= height) node.vy *= -1;

          node.x = Math.max(0, Math.min(width, node.x));
          node.y = Math.max(0, Math.min(height, node.y));
        } else {
          const margin = 60;

          if (node.x < -margin) node.x = width + margin;
          if (node.x > width + margin) node.x = -margin;
          if (node.y < -margin) node.y = height + margin;
          if (node.y > height + margin) node.y = -margin;
        }
      }

      // Detect when most of the network has collapsed into one dense point.
      // Black-hole mode acts as the "extra black hole" requirement.
      if (
        blackHoleActive &&
        gravityActive &&
        !explosionActive &&
        now >= bigBangCooldownUntil
      ) {
        const collapse = getCollapseState();

        if (collapse.ratio >= COLLAPSE_RATIO) {
          collapseFrames += 1;
        } else {
          collapseFrames = Math.max(0, collapseFrames - 2);
        }

        if (collapseFrames >= COLLAPSE_HOLD_FRAMES) {
          triggerBigBang(
            collapse.centerX,
            collapse.centerY,
            now
          );
        }
      } else {
        collapseFrames = 0;
      }

      if (effectiveGravityActive) {
        const coreRadius = blackHoleActive ? 190 : 140;

        const coreGlow = ctx.createRadialGradient(
          gravityCenterX,
          gravityCenterY,
          0,
          gravityCenterX,
          gravityCenterY,
          coreRadius
        );

        coreGlow.addColorStop(
          0,
          hexToRgba(accent, blackHoleActive ? 0.42 : 0.28)
        );
        coreGlow.addColorStop(
          0.28,
          hexToRgba(accent, blackHoleActive ? 0.2 : 0.12)
        );
        coreGlow.addColorStop(1, hexToRgba(accent, 0));

        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(
          gravityCenterX,
          gravityCenterY,
          coreRadius,
          0,
          Math.PI * 2
        );
        ctx.fill();

        if (blackHoleActive) {
          ctx.fillStyle = hexToRgba("#000000", 0.9);
          ctx.beginPath();
          ctx.arc(
            gravityCenterX,
            gravityCenterY,
            16,
            0,
            Math.PI * 2
          );
          ctx.fill();

          ctx.strokeStyle = hexToRgba(text, 0.7);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(
            gravityCenterX,
            gravityCenterY,
            24,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        } else {
          ctx.fillStyle = hexToRgba(text, 0.85);
          ctx.beginPath();
          ctx.arc(
            gravityCenterX,
            gravityCenterY,
            4.5,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const aLit = i < litCount;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bLit = j < litCount;

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDistance) {
            const alpha = 1 - dist / connectionDistance;
            const gravityBoost = effectiveGravityActive ? 1.35 : 1;
            const boost =
              (aLit || bLit ? 0.55 : 0.22) * gravityBoost;

            ctx.strokeStyle = hexToRgba(accent, alpha * boost);
            ctx.lineWidth = effectiveGravityActive
              ? 1.25
              : aLit || bLit
                ? 1.6
                : 1;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (isPointerInside) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouseDistance) {
            const alpha = 1 - dist / mouseDistance;
            ctx.strokeStyle = hexToRgba(
              text,
              alpha * 0.18
            );
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const isLit = i < litCount;

        if (isLit) {
          ctx.fillStyle = hexToRgba(
            accent,
            0.2 + progressRatio * 0.25
          );
          ctx.beginPath();
          ctx.arc(node.x, node.y, 11, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = hexToRgba(text, 0.95);
          ctx.beginPath();
          ctx.arc(node.x, node.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = hexToRgba(
            text,
            tuning.nodeAlpha
          );
          ctx.beginPath();
          ctx.arc(node.x, node.y, 1.8, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = hexToRgba(
            accent,
            tuning.glowAlpha
          );
          ctx.beginPath();
          ctx.arc(node.x, node.y, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(draw);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      isPointerInside = true;
    };

    const handlePointerLeave = () => {
      isPointerInside = false;
      pointer.x = width * 0.5;
      pointer.y = height * 0.5;
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div className="neuralBackdrop" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="neuralBackdrop__canvas"
      />
      <div className="neuralBackdrop__veil" />
    </div>
  );
}

function hexToRgba(color: string, alpha: number) {
  const normalized = color.trim();

  if (normalized.startsWith("rgba(")) {
    const values = normalized
      .slice(5, -1)
      .split(",")
      .map((value) => value.trim());

    if (values.length >= 3) {
      return `rgba(${values[0]}, ${values[1]}, ${values[2]}, ${alpha})`;
    }
  }

  if (normalized.startsWith("rgb(")) {
    const values = normalized
      .slice(4, -1)
      .split(",")
      .map((value) => value.trim());

    if (values.length >= 3) {
      return `rgba(${values[0]}, ${values[1]}, ${values[2]}, ${alpha})`;
    }
  }

  let hex = normalized.replace("#", "");

  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((char) => char + char)
      .join("");
  }

  const int = Number.parseInt(hex, 16);

  if (Number.isNaN(int)) {
    return `rgba(255, 255, 255, ${alpha})`;
  }

  const r = (int >> 16) & 255;
  const g = (int >> 8) & 255;
  const b = int & 255;

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
