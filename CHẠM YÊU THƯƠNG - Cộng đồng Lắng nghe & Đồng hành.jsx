import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  MessageCircleHeart,
  Compass,
  Store,
  Users,
  ShieldCheck,
  Calendar,
  BookOpen,
  Volume2,
  VolumeX,
  Play,
  SkipForward,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
  Download,
  Send,
  ArrowRight,
  ArrowLeft,
  Mail,
  Music,
  Palette,
  Brush,
  Coffee,
  ChevronDown,
  RefreshCw,
  Info,
  Lock,
  PhoneCall,
} from "lucide-react";

/**
 * ============================================================================
 * CHẠM YÊU THƯƠNG — SINGLE-FILE REACT APPLICATION
 * ============================================================================
 * Architecture & Safety Notes:
 * - Single-file self-contained React component (`App` default export).
 * - Formspree endpoint: https://formspree.io/f/xkjbkjry
 * - Zero private sharing content persisted to localStorage.
 * - No fake payment confirmations, no fake live booking calendars, no fabricated
 *   clinical credentials.
 * - Three.js 3D Cinematic Intro with automatic/manual low-power fallback.
 * - Optional Web Audio API gentle ambient chime (off by default, user-triggered).
 * ============================================================================
 */

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkjbkjry";

// ----------------------------------------------------------------------------
// 1. GENTLE OPTIONAL WEB AUDIO SYNTHESIZER (NO AUTO-PLAY)
// ----------------------------------------------------------------------------
class GentleAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.masterGain = null;
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  start() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.06;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      this.isPlaying = true;
      const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 392.0, 329.63];
      let idx = 0;

      const playChime = () => {
        if (!this.isPlaying || !this.ctx || !this.masterGain) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(notes[idx % notes.length], now);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(0.45, now + 0.35);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
        osc.connect(env);
        env.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 3.3);
        idx++;
        this.timer = window.setTimeout(playChime, 2400);
      };
      playChime();
    } catch {
      this.isPlaying = false;
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}

// ----------------------------------------------------------------------------
// 2. BRAND CHARACTER SYSTEM (SVG ILLUSTRATIONS)
// ----------------------------------------------------------------------------
const CharacterAvatar = ({
  character = "cham",
  pose = "wave",
  size = 96,
  className = "",
}) => {
  const tilt =
    pose === "think" ? -6 : pose === "listen" ? 4 : pose === "cheer" ? -3 : 0;

  return (
    <motion.div
      className={`inline-flex items-center justify-center select-none ${className}`}
      animate={{
        y: pose === "cheer" ? [0, -8, 0] : [0, -4, 0],
        rotate: [tilt, tilt + 2, tilt],
      }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      style={{ width: size, height: size }}
      aria-label={`Nhân vật ${character}`}
    >
      {character === "cham" && (
        <svg viewBox="0 0 140 140" className="w-full h-full drop-shadow-md">
          {/* Ears */}
          <ellipse cx="48" cy="36" rx="13" ry="32" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2.5" transform="rotate(-10 48 36)" />
          <ellipse cx="48" cy="38" rx="6.5" ry="22" fill="#FBCFE8" transform="rotate(-10 48 38)" />
          <ellipse cx="92" cy="36" rx="13" ry="32" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2.5" transform="rotate(10 92 36)" />
          <ellipse cx="92" cy="38" rx="6.5" ry="22" fill="#FBCFE8" transform="rotate(10 92 36)" />
          {/* Body */}
          <ellipse cx="70" cy="108" rx="28" ry="22" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2.5" />
          {/* Envelope / Heart */}
          <rect x="52" y="96" width="36" height="24" rx="6" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2" />
          <path d="M54 98 L70 110 L86 98" fill="none" stroke="#F59E0B" strokeWidth="2" />
          {/* Head */}
          <circle cx="70" cy="70" r="31" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2.5" />
          {/* Bow */}
          <polygon points="70,41 55,32 58,47" fill="#F472B6" />
          <polygon points="70,41 85,32 82,47" fill="#F472B6" />
          <circle cx="70" cy="41" r="5" fill="#EC4899" />
          {/* Cheeks */}
          <ellipse cx="49" cy="76" rx="6.5" ry="4" fill="#F9A8D4" opacity="0.8" />
          <ellipse cx="91" cy="76" rx="6.5" ry="4" fill="#F9A8D4" opacity="0.8" />
          {/* Eyes */}
          {pose === "listen" ? (
            <>
              <path d="M53 69 Q58 63 63 69" fill="none" stroke="#4C1D95" strokeWidth="3" strokeLinecap="round" />
              <path d="M77 69 Q82 63 87 69" fill="none" stroke="#4C1D95" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="58" cy="69" r="4.5" fill="#3B0764" />
              <circle cx="59.5" cy="67.5" r="1.6" fill="#FFFFFF" />
              <circle cx="82" cy="69" r="4.5" fill="#3B0764" />
              <circle cx="83.5" cy="67.5" r="1.6" fill="#FFFFFF" />
            </>
          )}
          {/* Mouth */}
          <path d="M65 78 Q70 83 75 78" fill="none" stroke="#7E22CE" strokeWidth="2.4" strokeLinecap="round" />
          {/* Wave hand */}
          {pose === "wave" && (
            <ellipse cx="108" cy="86" rx="9" ry="6.5" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" transform="rotate(-25 108 86)" />
          )}
        </svg>
      )}

      {character === "may" && (
        <svg viewBox="0 0 140 140" className="w-full h-full drop-shadow-md">
          <path
            d="M36 96 Q20 96 20 80 Q20 65 34 63 Q37 42 58 42 Q68 42 75 49 Q83 36 100 40 Q116 44 116 62 Q126 66 125 81 Q124 96 106 96 Z"
            fill="#F0F9FF"
            stroke="#7DD3FC"
            strokeWidth="3"
          />
          <ellipse cx="48" cy="76" rx="6" ry="3.8" fill="#BAE6FD" />
          <ellipse cx="94" cy="76" rx="6" ry="3.8" fill="#BAE6FD" />
          <circle cx="58" cy="70" r="4" fill="#0369A1" />
          <circle cx="84" cy="70" r="4" fill="#0369A1" />
          <path d="M66 78 Q71 83 76 78" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          {pose === "paint" && (
            <path d="M108 88 L126 68" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          )}
        </svg>
      )}

      {character === "bong" && (
        <svg viewBox="0 0 140 140" className="w-full h-full drop-shadow-md">
          <circle cx="42" cy="44" r="13" fill="#D97706" />
          <circle cx="42" cy="44" r="7" fill="#FDE68A" />
          <circle cx="98" cy="44" r="13" fill="#D97706" />
          <circle cx="98" cy="44" r="7" fill="#FDE68A" />
          <ellipse cx="70" cy="108" rx="30" ry="22" fill="#F59E0B" />
          <ellipse cx="70" cy="109" rx="17" ry="13" fill="#FEF3C7" />
          <circle cx="70" cy="72" r="32" fill="#F59E0B" />
          <ellipse cx="70" cy="79" rx="13" ry="9" fill="#FEF3C7" />
          <ellipse cx="70" cy="75" rx="5.5" ry="3.8" fill="#78350F" />
          <circle cx="56" cy="67" r="4.3" fill="#451A03" />
          <circle cx="57.5" cy="65.5" r="1.5" fill="#FFF" />
          <circle cx="84" cy="67" r="4.3" fill="#451A03" />
          <circle cx="85.5" cy="65.5" r="1.5" fill="#FFF" />
          <path d="M64 83 Q70 88 76 83" fill="none" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
          {pose === "gift" && (
            <rect x="57" y="99" width="26" height="20" rx="4" fill="#FB7185" stroke="#FFF" strokeWidth="1.5" />
          )}
        </svg>
      )}

      {character === "nang" && (
        <svg viewBox="0 0 140 140" className="w-full h-full drop-shadow-md">
          <polygon
            points="70,14 85,48 122,52 94,76 102,113 70,94 38,113 46,76 18,52 55,48"
            fill="#FACC15"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <ellipse cx="52" cy="72" rx="6" ry="3.6" fill="#FB7185" opacity="0.7" />
          <ellipse cx="88" cy="72" rx="6" ry="3.6" fill="#FB7185" opacity="0.7" />
          <circle cx="59" cy="66" r="4.2" fill="#451A03" />
          <circle cx="60.5" cy="64.5" r="1.5" fill="#FFF" />
          <circle cx="81" cy="66" r="4.2" fill="#451A03" />
          <circle cx="82.5" cy="64.5" r="1.5" fill="#FFF" />
          <path d="M64 75 Q70 82 76 75" fill="none" stroke="#92400E" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      )}
    </motion.div>
  );
};

// ----------------------------------------------------------------------------
// 3. 3D FANTASY ADVENTURE GAME CINEMATIC INTRO (THREE.JS + FALLBACK)
// ----------------------------------------------------------------------------
const INTRO_SCENES = [
  {
    id: 1,
    duration: 4600,
    boyMood: "Trầm tư",
    caption: "Cảnh 1 · Thế giới đêm kỳ ảo — Một cậu bé ngồi trên đồi cỏ, ngước nhìn bầu trời.",
    sunrise: 0,
    starVisible: false,
  },
  {
    id: 2,
    duration: 4200,
    boyMood: "Tò mò",
    caption: "Cảnh 2 · Ngôi sao xuất hiện — Một đốm sáng vàng hóa thành ngôi sao 3D rực rỡ.",
    sunrise: 0.12,
    starVisible: true,
  },
  {
    id: 3,
    duration: 4200,
    boyMood: "Ngạc nhiên",
    caption: "Cảnh 3 · Ngôi sao tìm thấy cậu bé — Nghiêng đầu tò mò và bay vòng quanh.",
    sunrise: 0.28,
    starVisible: true,
  },
  {
    id: 4,
    duration: 4500,
    boyMood: "Mỉm cười",
    caption: "Cảnh 4 · Khoảnh khắc chạm đến trái tim — Hoa bừng sáng, cỏ lấp lánh.",
    sunrise: 0.55,
    starVisible: true,
  },
  {
    id: 5,
    duration: 4500,
    boyMood: "Bình yên",
    caption: "Cảnh 5 · Thế giới bừng sáng — Bình minh vàng, cam, hồng và tím lan tỏa.",
    sunrise: 1.0,
    starVisible: true,
  },
  {
    id: 6,
    duration: 999999,
    boyMood: "Bình yên",
    caption: "Cảnh 6 · CHẠM YÊU THƯƠNG",
    sunrise: 0.85,
    starVisible: true,
  },
];

const CinematicIntro = ({ onComplete, audioEngine }) => {
  const mountRef = useRef(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [lowPower, setLowPower] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [lineStep, setLineStep] = useState(0);
  const [exiting, setExiting] = useState(false);

  const sceneRef = useRef(INTRO_SCENES[0]);
  sceneRef.current = INTRO_SCENES[sceneIdx];

  // Auto-detect low-end/mobile preference
  useEffect(() => {
    const isSmall = window.innerWidth < 768;
    const lowCores = (navigator.hardwareConcurrency || 4) <= 2;
    if (isSmall && lowCores) setLowPower(true);
  }, []);

  // Scene progression timer
  useEffect(() => {
    if (sceneIdx >= INTRO_SCENES.length - 1) return;
    const t = window.setTimeout(() => {
      setSceneIdx((prev) => Math.min(prev + 1, INTRO_SCENES.length - 1));
    }, INTRO_SCENES[sceneIdx].duration);
    return () => clearTimeout(t);
  }, [sceneIdx]);

  // Sequential lines in Scene 6
  useEffect(() => {
    if (sceneIdx !== 5) {
      setLineStep(0);
      return;
    }
    const timers = [
      window.setTimeout(() => setLineStep(1), 300),
      window.setTimeout(() => setLineStep(2), 1400),
      window.setTimeout(() => setLineStep(3), 2500),
      window.setTimeout(() => setLineStep(4), 3500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [sceneIdx]);

  // Three.js WebGL 3D World
  useEffect(() => {
    if (lowPower || webglFailed || !mountRef.current) return;
    let frameId = 0;
    let renderer = null;
    let cleanupResize = () => {};

    const initThree = async () => {
      try {
        const THREE = await import("three");
        const container = mountRef.current;
        if (!container) return;

        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x161248, 0.018);

        const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 300);
        camera.position.set(0, 14, 42);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.25;
        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        // Lighting
        const ambient = new THREE.AmbientLight(0x818cf8, 1.1);
        scene.add(ambient);

        const moonLight = new THREE.DirectionalLight(0xc084fc, 1.6);
        moonLight.position.set(-20, 30, 15);
        scene.add(moonLight);

        const starLight = new THREE.PointLight(0xfacc15, 3.2, 45);
        starLight.position.set(6, 10, 6);
        scene.add(starLight);

        // Glowing Moon
        const moonGeo = new THREE.SphereGeometry(4.2, 32, 32);
        const moonMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
        const moon = new THREE.Mesh(moonGeo, moonMat);
        moon.position.set(-22, 24, -55);
        scene.add(moon);

        // Hill & Valley
        const hillGeo = new THREE.ConeGeometry(22, 11, 32);
        const hillMat = new THREE.MeshStandardMaterial({
          color: 0x1e1b4b,
          roughness: 0.85,
          metalness: 0.1,
        });
        const hill = new THREE.Mesh(hillGeo, hillMat);
        hill.position.set(0, -5.5, 0);
        scene.add(hill);

        // Boy character (stylized 3D silhouette + glowing coat)
        const boyGroup = new THREE.Group();
        const boyHead = new THREE.Mesh(
          new THREE.SphereGeometry(1.05, 24, 24),
          new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.5 })
        );
        boyHead.position.y = 2.4;
        const boyHair = new THREE.Mesh(
          new THREE.SphereGeometry(1.14, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.65),
          new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.7 })
        );
        boyHair.position.y = 2.55;
        const boyCoat = new THREE.Mesh(
          new THREE.ConeGeometry(1.25, 2.3, 20),
          new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.6 })
        );
        boyCoat.position.y = 1.05;
        boyGroup.add(boyHead, boyHair, boyCoat);
        boyGroup.position.set(0, 0.2, 1.5);
        scene.add(boyGroup);

        // Star Character (5-pointed rounded cluster)
        const starGroup = new THREE.Group();
        const starCore = new THREE.Mesh(
          new THREE.OctahedronGeometry(1.25, 2),
          new THREE.MeshStandardMaterial({
            color: 0xfacc15,
            emissive: 0xf59e0b,
            emissiveIntensity: 1.4,
            roughness: 0.2,
          })
        );
        starGroup.add(starCore);
        for (let i = 0; i < 5; i++) {
          const angle = (i / 5) * Math.PI * 2;
          const ray = new THREE.Mesh(
            new THREE.ConeGeometry(0.45, 1.6, 12),
            new THREE.MeshStandardMaterial({
              color: 0xfef08a,
              emissive: 0xfacc15,
              emissiveIntensity: 1.1,
            })
          );
          ray.position.set(Math.cos(angle) * 1.15, Math.sin(angle) * 1.15, 0);
          ray.rotation.z = angle - Math.PI / 2;
          starGroup.add(ray);
        }
        starGroup.position.set(14, 14, -8);
        starGroup.visible = false;
        scene.add(starGroup);

        // Floating Islands
        const islands = [];
        for (let i = 0; i < 7; i++) {
          const isl = new THREE.Mesh(
            new THREE.ConeGeometry(2.2 + (i % 3) * 0.9, 4.2, 7),
            new THREE.MeshStandardMaterial({
              color: i % 2 === 0 ? 0x4c1d95 : 0x1d4ed8,
              roughness: 0.8,
            })
          );
          isl.rotation.x = Math.PI;
          const angle = (i / 7) * Math.PI * 2;
          isl.position.set(Math.cos(angle) * 24, 5 + (i % 3) * 4, Math.sin(angle) * 24 - 10);
          scene.add(isl);
          islands.push({ mesh: isl, baseY: isl.position.y, phase: i });
        }

        // Glowing Flowers on hill
        const flowers = [];
        for (let i = 0; i < 28; i++) {
          const f = new THREE.Mesh(
            new THREE.SphereGeometry(0.22, 8, 8),
            new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xf472b6 : 0x34d399 })
          );
          const a = (i / 28) * Math.PI * 2;
          const r = 3.2 + (i % 5) * 1.3;
          f.position.set(Math.cos(a) * r, -1.6 - (i % 4) * 0.7, Math.sin(a) * r);
          scene.add(f);
          flowers.push(f);
        }

        // Particles & Constellations
        const count = 900;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const palette = [
          new THREE.Color(0x38bdf8),
          new THREE.Color(0xc084fc),
          new THREE.Color(0xf472b6),
          new THREE.Color(0xfacc15),
          new THREE.Color(0x34d399),
        ];
        for (let i = 0; i < count; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 110;
          positions[i * 3 + 1] = Math.random() * 55 - 8;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 110;
          const col = palette[i % palette.length];
          colors[i * 3] = col.r;
          colors[i * 3 + 1] = col.g;
          colors[i * 3 + 2] = col.b;
        }
        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        const particles = new THREE.Points(
          particleGeo,
          new THREE.PointsMaterial({ size: 0.55, vertexColors: true, transparent: true, opacity: 0.9 })
        );
        scene.add(particles);

        const handleResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", handleResize);
        cleanupResize = () => window.removeEventListener("resize", handleResize);

        const clock = new THREE.Clock();
        const nightCol = new THREE.Color(0x161248);
        const dawnCol = new THREE.Color(0xfb923c);
        let sunriseLerp = 0;

        const animate = () => {
          frameId = requestAnimationFrame(animate);
          const t = clock.getElapsedTime();
          const cur = sceneRef.current;

          sunriseLerp += (cur.sunrise - sunriseLerp) * 0.03;
          scene.fog.color.copy(nightCol).lerp(dawnCol, sunriseLerp * 0.45);
          starLight.intensity = 1.6 + sunriseLerp * 4.2;

          // Camera fly-through & tracking
          const targetCamPos =
            cur.id === 1
              ? new THREE.Vector3(Math.sin(t * 0.25) * 12, 8.5, 19)
              : cur.id === 2
              ? new THREE.Vector3(4, 6.5, 15)
              : cur.id === 3
              ? new THREE.Vector3(-3, 4.5, 11.5)
              : cur.id === 4
              ? new THREE.Vector3(0, 3.6, 9.2)
              : cur.id === 5
              ? new THREE.Vector3(Math.sin(t * 0.35) * 16, 13, 24)
              : new THREE.Vector3(0, 8, 22);

          camera.position.lerp(targetCamPos, 0.025);
          camera.lookAt(0, 2.2, 0);

          // Boy gentle breathing
          boyGroup.position.y = 0.2 + Math.sin(t * 2) * 0.08;
          boyHead.rotation.y = Math.sin(t * 0.8) * 0.22;

          // Star animation
          starGroup.visible = cur.starVisible;
          if (cur.starVisible) {
            const orbitR = cur.id >= 3 ? 3.2 : 8.5;
            const speed = cur.id === 4 ? 1.5 : 0.9;
            starGroup.position.x = Math.cos(t * speed) * orbitR;
            starGroup.position.y = (cur.id === 5 ? 9.5 : 3.6) + Math.sin(t * 2.2) * 0.7;
            starGroup.position.z = 1.5 + Math.sin(t * speed) * orbitR;
            starGroup.rotation.z += 0.025;
            starGroup.rotation.y += 0.02;
            starLight.position.copy(starGroup.position);
          }

          // Islands float
          islands.forEach((item) => {
            item.mesh.position.y = item.baseY + Math.sin(t * 0.8 + item.phase) * 0.9;
          });

          // Flowers glow
          flowers.forEach((f, idx) => {
            const s = 0.85 + sunriseLerp * 0.8 + Math.sin(t * 3 + idx) * 0.2;
            f.scale.setScalar(s);
          });

          particles.rotation.y = t * 0.025;
          renderer.render(scene, camera);
        };
        animate();
      } catch {
        setWebglFailed(true);
      }
    };

    initThree();
    return () => {
      cancelAnimationFrame(frameId);
      cleanupResize();
      if (renderer) {
        renderer.dispose();
      }
    };
  }, [lowPower, webglFailed]);

  const handleEnterSite = () => {
    setExiting(true);
    window.setTimeout(() => onComplete(), 650);
  };

  const handleToggleAudio = () => {
    const next = audioEngine.toggle();
    setAudioOn(next);
  };

  const currentScene = INTRO_SCENES[sceneIdx];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.08 : 1 }}
      transition={{ duration: 0.65, ease: "easeInOut" }}
      className="fixed inset-0 z-50 overflow-hidden text-white select-none"
      style={{
        background:
          sceneIdx >= 4
            ? "radial-gradient(circle at 50% 25%, #f59e0b 0%, #ec4899 35%, #5b21b6 72%, #0f172a 100%)"
            : "radial-gradient(circle at 50% 20%, #3b0764 0%, #1e1b4b 45%, #090d26 100%)",
      }}
    >
      {/* 3D WebGL Mount or Lightweight Fallback */}
      {!lowPower && !webglFailed ? (
        <div ref={mountRef} className="absolute inset-0 w-full h-full" />
      ) : (
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.95, 0.6] }}
            transition={{ duration: 7, repeat: Infinity }}
            className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-amber-300/25 blur-3xl"
          />
          <motion.div
            animate={{ x: [-20, 20, -20] }}
            transition={{ duration: 9, repeat: Infinity }}
            className="absolute top-1/3 right-10 w-80 h-80 rounded-full bg-fuchsia-500/25 blur-3xl"
          />
          <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-indigo-950 via-purple-900/80 to-transparent rounded-t-[100%]" />
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex items-end gap-6">
            <CharacterAvatar character="cham" pose="listen" size={96} />
            {currentScene.starVisible && <CharacterAvatar character="nang" pose="cheer" size={84} />}
          </div>
        </div>
      )}

      {/* Top Controls */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-8 py-4">
        <div className="flex items-center gap-2 bg-black/35 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs sm:text-sm">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Cảnh {currentScene.id}/6</span>
          <span className="hidden sm:inline text-white/70">· Biểu cảm: {currentScene.boyMood}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleAudio}
            className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 backdrop-blur-md px-3.5 py-2 rounded-full text-xs sm:text-sm border border-white/20 transition"
          >
            {audioOn ? <Volume2 className="w-4 h-4 text-amber-300" /> : <VolumeX className="w-4 h-4" />}
            <span>{audioOn ? "Tắt nhạc nhẹ" : "Nhạc nền (tùy chọn)"}</span>
          </button>

          <button
            type="button"
            onClick={() => setLowPower((p) => !p)}
            className="bg-white/15 hover:bg-white/25 backdrop-blur-md px-3 py-2 rounded-full text-xs border border-white/20 transition"
          >
            {lowPower ? "Chế độ 3D" : "Bản nhẹ"}
          </button>

          <button
            type="button"
            onClick={handleEnterSite}
            className="flex items-center gap-1.5 bg-amber-400/90 hover:bg-amber-300 text-slate-950 font-semibold px-4 py-2 rounded-full text-xs sm:text-sm shadow-lg transition"
          >
            <SkipForward className="w-4 h-4" />
            <span>Bỏ qua intro</span>
          </button>
        </div>
      </div>

      {/* Scene Narrative Overlay */}
      <div className="relative z-20 flex flex-col items-center justify-end min-h-[calc(100vh-88px)] px-4 pb-10 sm:pb-16 text-center">
        {sceneIdx < 5 ? (
          <div className="max-w-2xl bg-slate-950/50 backdrop-blur-md border border-white/15 rounded-3xl px-6 py-4 shadow-2xl">
            <p className="text-sm sm:text-lg font-medium text-amber-100">{currentScene.caption}</p>
            <div className="mt-3 flex items-center justify-center gap-2">
              {INTRO_SCENES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSceneIdx(i)}
                  aria-label={`Chuyển đến cảnh ${s.id}`}
                  className={`h-2 rounded-full transition-all ${
                    i === sceneIdx ? "w-8 bg-amber-300" : "w-2 bg-white/35"
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl bg-slate-950/60 backdrop-blur-xl border border-amber-200/30 rounded-[2rem] p-6 sm:p-10 shadow-2xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-4 h-4" /> CHẠM YÊU THƯƠNG
            </div>

            {lineStep >= 1 && (
              <p className="text-lg sm:text-2xl font-light text-amber-100">
                “Đôi khi, chỉ cần một ánh sáng nhỏ...”
              </p>
            )}
            {lineStep >= 2 && (
              <p className="text-lg sm:text-2xl font-light text-pink-100">
                “...cũng đủ khiến một ngày trở nên dịu dàng hơn.”
              </p>
            )}
            {lineStep >= 3 && (
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white pt-1">
                CHÀO MỪNG BẠN ĐẾN VỚI CHẠM YÊU THƯƠNG
              </h1>
            )}
            {lineStep >= 4 && (
              <p className="text-sm sm:text-base text-white/90">
                “Một nơi để được lắng nghe, thấu hiểu và đồng hành.”
              </p>
            )}

            <div className="pt-4">
              <button
                type="button"
                onClick={handleEnterSite}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-300 via-yellow-300 to-pink-300 text-slate-950 font-bold px-7 py-4 rounded-full shadow-xl hover:scale-105 active:scale-95 transition text-sm sm:text-base"
              >
                <span>BẮT ĐẦU HÀNH TRÌNH CÙNG CHẠM</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

// ----------------------------------------------------------------------------
// 4. FORMSPREE SUBMISSION HELPER (NO URL LEAKS, REAL CONFIRMATION)
// ----------------------------------------------------------------------------
async function submitToFormspree(payload) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) {
      let msg = "Không thể gửi biểu mẫu lúc này. Vui lòng thử lại sau.";
      try {
        const data = await res.json();
        if (data?.errors?.[0]?.message) msg = data.errors[0].message;
      } catch {
        // ignore parse error
      }
      return { ok: false, error: msg };
    }
    return { ok: true };
  } catch {
    clearTimeout(timeout);
    return {
      ok: false,
      error: "Kết nối bị gián đoạn hoặc quá thời gian. Vui lòng kiểm tra mạng và thử lại.",
    };
  }
}

// ----------------------------------------------------------------------------
// 5. DATA FOR SECTIONS
// ----------------------------------------------------------------------------
const ENCOURAGEMENT_CARDS = [
  {
    title: "Ánh sáng dịu dàng",
    text: "Bạn không cần phải mạnh mẽ mọi lúc. Hôm nay được phép chậm lại một nhịp cũng đã rất dũng cảm rồi.",
    accent: "from-amber-100 to-rose-100",
  },
  {
    title: "Hành trình riêng",
    text: "Mỗi bông hoa nở ở một mùa khác nhau. Nhịp trưởng thành của bạn luôn có giá trị riêng.",
    accent: "from-purple-100 to-sky-100",
  },
  {
    title: "Được lắng nghe",
    text: "Cảm xúc của bạn xứng đáng được gọi tên và tôn trọng mà không cần phải biện minh.",
    accent: "from-emerald-100 to-amber-100",
  },
  {
    title: "Một bước nhỏ",
    text: "Chỉ cần hít sâu, uống một ngụm nước ấm và cho mình thêm chút dịu dàng nhé.",
    accent: "from-pink-100 to-indigo-100",
  },
];

const SELF_DISCOVERY_CATEGORIES = [
  "Hiểu về cảm xúc",
  "Khám phá bản thân",
  "Tình bạn và giao tiếp",
  "Học tập và áp lực",
  "Ước mơ và định hướng nghề nghiệp",
  "Kỹ năng sống",
];

const WORKSHOPS_DEMO = [
  {
    id: "ws-sing",
    title: "WORKSHOP HÁT HÒ",
    badge: "Sự kiện minh họa",
    icon: Music,
    desc: "Cùng hát những bài hát yêu thích, nghe nhạc, chia sẻ cảm xúc qua âm nhạc và tạo những khoảnh khắc vui vẻ.",
    program: "Khởi động giọng nhẹ nhàng · Chia sẻ ca khúc chữa lành · Hợp ca tự do.",
    time: "Chưa mở lịch chính thức (minh họa)",
    location: "Quán cà phê cộng đồng (tự chịu chi phí tiền nước)",
    mode: "Trực tiếp / Online",
    fee: "Theo thông báo từng đợt",
    seats: "Đang cập nhật",
  },
  {
    id: "ws-talk",
    title: "WORKSHOP NÓI CHUYỆN",
    badge: "Sự kiện minh họa",
    icon: MessageCircleHeart,
    desc: "Gặp gỡ, trò chuyện, kết nối, chơi trò chơi và chia sẻ những câu chuyện.",
    program: "Vòng tròn lắng nghe · Trò chơi kết nối · Thẻ câu hỏi suy ngẫm.",
    time: "Chưa mở lịch chính thức (minh họa)",
    location: "Không gian hẹn (tự chịu chi phí tiền nước nếu tại quán)",
    mode: "Trực tiếp",
    fee: "Theo thông báo từng đợt",
    seats: "Đang cập nhật",
  },
  {
    id: "ws-paint",
    title: "WORKSHOP VẼ TRANH",
    badge: "Sự kiện minh họa",
    icon: Brush,
    desc: "Cùng sáng tạo, vẽ những điều mình thích và thể hiện cảm xúc qua màu sắc.",
    program: "Phác thảo cảm xúc · Phối màu tự do · Triển lãm mini.",
    time: "Chưa mở lịch chính thức (minh họa)",
    location: "Không gian sáng tạo (tự chịu chi phí tiền nước nếu tại quán)",
    mode: "Trực tiếp",
    fee: "Theo thông báo từng đợt",
    seats: "Đang cập nhật",
  },
  {
    id: "ws-color",
    title: "WORKSHOP TÔ MÀU",
    badge: "Sự kiện minh họa",
    icon: Palette,
    desc: "Tô màu những bức tranh đáng yêu, thư giãn và tận hưởng thời gian sáng tạo.",
    program: "Thư giãn 5 phút · Bộ tranh nhân vật CHẠM · Gửi lời nhắn cho chính mình.",
    time: "Chưa mở lịch chính thức (minh họa)",
    location: "Online hoặc quán cà phê (tự chịu chi phí tiền nước)",
    mode: "Online / Trực tiếp",
    fee: "Theo thông báo từng đợt",
    seats: "Đang cập nhật",
  },
];

const COMMUNITY_EVENTS = [
  { name: "Workshop làm thiệp", tag: "Sáng tạo", note: "Gửi lời chúc và sự dịu dàng qua từng nét cắt dán." },
  { name: "Viết nhật ký", tag: "Chữa lành", note: "Thực hành ghi lại cảm xúc hằng ngày một cách nhẹ nhàng." },
  { name: "Định hướng nghề nghiệp", tag: "Tương lai", note: "Trò chuyện cởi mở về điểm mạnh và lựa chọn học tập." },
  { name: "Hoạt động âm nhạc", tag: "Kết nối", note: "Lắng nghe và chia sẻ câu chuyện đằng sau giai điệu." },
  { name: "Ngày hội kết nối", tag: "Cộng đồng", note: "Gặp gỡ bạn bè đồng trang lứa trong môi trường an toàn." },
  { name: "Hoạt động sáng tạo", tag: "Trải nghiệm", note: "Khám phá các hình thức nghệ thuật thư giãn." },
];

const SHARE_TOPICS = [
  "Học tập",
  "Gia đình",
  "Bạn bè",
  "Tình cảm",
  "Áp lực",
  "Cảm xúc",
  "Tự tin",
  "Khám phá bản thân",
  "Tương lai",
  "Nghề nghiệp",
  "Khó khăn trong cuộc sống",
  "Chưa biết",
  "Khác",
];

const SUPPORT_TYPES = [
  "Chỉ cần lắng nghe",
  "Góp ý và góc nhìn",
  "Cùng tìm hướng giải quyết",
  "Hiểu bản thân",
  "Định hướng học tập hoặc nghề nghiệp",
  "Chưa biết",
];

const FORMAT_OPTIONS = [
  "Nhắn tin trực tuyến",
  "Gặp trực tiếp theo lịch được xác nhận",
  "Tham gia hoạt động nhóm",
  "Chỉ gửi lời chia sẻ",
];

// ----------------------------------------------------------------------------
// 6. MAIN APPLICATION
// ----------------------------------------------------------------------------
export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [page, setPage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [audioEngine] = useState(() => new GentleAudioEngine());

  // Self-discovery state
  const [activeCategory, setActiveCategory] = useState(SELF_DISCOVERY_CATEGORIES[0]);
  const [journalDraft, setJournalDraft] = useState(""); // Ephemeral only - never saved to localStorage
  const [journalEntries, setJournalEntries] = useState([]); // Session memory only
  const [quizAnswer, setQuizAnswer] = useState(null);

  // Tiệm Yêu Thương - Gift card state
  const [cardIdx, setCardIdx] = useState(0);
  const canvasRef = useRef(null);

  // Tiệm Yêu Thương - Custom design order form
  const [customForm, setCustomForm] = useState({
    nickname: "",
    productType: "Website an ủi",
    theme: "Góc Trú Mưa Dịu Dàng",
    colors: "Vàng ấm, tím mộng mơ, hồng phấn",
    style: "Cute Modern Fantasy",
    content: "",
    referenceLink: "",
    contact: "",
  });
  const [customStatus, setCustomStatus] = useState({ state: "idle", message: "" });

  // Workshop / Event registration modal state
  const [regModal, setRegModal] = useState(null); // { title, isDemo }
  const [regForm, setRegForm] = useState({ name: "", contact: "", note: "" });
  const [regStatus, setRegStatus] = useState({ state: "idle", message: "" });

  // Collaborator form
  const [collabForm, setCollabForm] = useState({
    name: "",
    contact: "",
    role: "Người đồng hành lắng nghe",
    skills: "",
    experience: "",
    reason: "",
    message: "",
  });
  const [collabStatus, setCollabStatus] = useState({ state: "idle", message: "" });

  // 8-Step Envelope Form ("Gửi đến CHẠM")
  const [step, setStep] = useState(1);
  const [shareForm, setShareForm] = useState({
    topic: "Cảm xúc",
    supportType: "Chỉ cần lắng nghe",
    packageType: "GÓI CHẠM NHẸ – 0đ",
    format: "Nhắn tin trực tuyến",
    preferredDate: "",
    preferredTime: "",
    story: "",
    desiredOutcome: "",
    note: "",
    companionStyle: "Dịu dàng",
    nickname: "",
    contactMethod: "Email / Zalo / Instagram",
    contactInfo: "",
    convenientTime: "",
    consent: false,
  });
  const [shareStatus, setShareStatus] = useState({ state: "idle", message: "" });

  // Policy modal
  const [policyModal, setPolicyModal] = useState(null); // "privacy" | "terms" | null

  const navItems = useMemo(
    () => [
      { id: "home", label: "Trang chủ" },
      { id: "about", label: "Giới thiệu" },
      { id: "listening", label: "Dịch vụ lắng nghe" },
      { id: "companions", label: "Đội ngũ" },
      { id: "share", label: "Gửi đến CHẠM" },
      { id: "understand", label: "Góc hiểu mình" },
      { id: "shop", label: "Tiệm yêu thương" },
      { id: "events", label: "Gặp nhau tại CHẠM" },
      { id: "join", label: "Đồng hành" },
      { id: "safety", label: "Quyền riêng tư" },
    ],
    []
  );

  const navigateTo = (targetPage) => {
    setPage(targetPage);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Download encouragement card as PNG
  const downloadGiftCard = () => {
    const card = ENCOURAGEMENT_CARDS[cardIdx];
    const canvas = canvasRef.current || document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 900, 540);
    grad.addColorStop(0, "#fdf4ff");
    grad.addColorStop(0.5, "#fef3c7");
    grad.addColorStop(1, "#e0f2fe");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 540);

    ctx.strokeStyle = "#f472b6";
    ctx.lineWidth = 6;
    ctx.strokeRect(28, 28, 844, 484);

    ctx.fillStyle = "#5b21b6";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText("CHẠM YÊU THƯƠNG · " + card.title, 70, 120);

    ctx.fillStyle = "#1e1b4b";
    ctx.font = "28px sans-serif";
    const words = card.text.split(" ");
    let line = "";
    let y = 220;
    for (const w of words) {
      const test = line + w + " ";
      if (ctx.measureText(test).width > 740) {
        ctx.fillText(line, 70, y);
        line = w + " ";
        y += 46;
      } else {
        line = test;
      }
    }
    ctx.fillText(line, 70, y);

    ctx.fillStyle = "#7c3aed";
    ctx.font = "italic 22px sans-serif";
    ctx.fillText("“Đôi khi, chỉ cần một ánh sáng nhỏ...”", 70, 460);

    const link = document.createElement("a");
    link.download = `cham-yeu-thuong-${cardIdx + 1}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // Submit 8-step sharing form
  const handleShareSubmit = async (e) => {
    e.preventDefault();
    if (shareStatus.state === "submitting") return;
    if (!shareForm.story.trim() || !shareForm.contactInfo.trim()) {
      setShareStatus({
        state: "error",
        message: "Vui lòng điền nội dung chia sẻ và thông tin liên hệ trước khi gửi.",
      });
      return;
    }
    if (!shareForm.consent) {
      setShareStatus({
        state: "error",
        message: "Vui lòng đồng ý với điều khoản xử lý dữ liệu quyền riêng tư.",
      });
      return;
    }

    setShareStatus({ state: "submitting", message: "Đang gửi phong thư đến CHẠM..." });
    const result = await submitToFormspree({
      form_type: "gui_den_cham_8_buoc",
      topic: shareForm.topic,
      support_type: shareForm.supportType,
      package: shareForm.packageType,
      format: shareForm.format,
      preferred_date: shareForm.packageType.includes("SÂU") ? shareForm.preferredDate : "Không áp dụng",
      preferred_time: shareForm.packageType.includes("SÂU") ? shareForm.preferredTime : "Không áp dụng",
      story: shareForm.story,
      desired_outcome: shareForm.desiredOutcome,
      note: shareForm.note,
      companion_style: shareForm.companionStyle,
      nickname: shareForm.nickname || "Ẩn danh",
      contact_method: shareForm.contactMethod,
      contact_info: shareForm.contactInfo,
      convenient_time: shareForm.convenientTime,
    });

    if (result.ok) {
      setShareStatus({
        state: "success",
        message:
          "Phong thư của bạn đã đến với CHẠM!\n\nCảm ơn bạn đã tin tưởng và chia sẻ. Chúng mình sẽ xem xét yêu cầu và phản hồi theo thông tin bạn cung cấp nhé!",
      });
    } else {
      setShareStatus({ state: "error", message: result.error });
    }
  };

  // Submit custom design form
  const handleCustomSubmit = async (e) => {
    e.preventDefault();
    if (customStatus.state === "submitting") return;
    if (!customForm.nickname.trim() || !customForm.contact.trim()) {
      setCustomStatus({ state: "error", message: "Vui lòng nhập tên/biệt danh và thông tin liên hệ." });
      return;
    }
    setCustomStatus({ state: "submitting", message: "Đang gửi ý tưởng cho CHẠM..." });
    const res = await submitToFormspree({
      form_type: "thiet_ke_theo_yeu_cau_4000d",
      price_note: "4.000đ / sản phẩm thiết kế theo yêu cầu",
      status: "Chờ xác nhận",
      ...customForm,
    });
    if (res.ok) {
      setCustomStatus({
        state: "success",
        message: "Ý tưởng của bạn đã được ghi nhận ở trạng thái CHỜ XÁC NHẬN. CHẠM sẽ liên hệ lại sớm nhất.",
      });
    } else {
      setCustomStatus({ state: "error", message: res.error });
    }
  };

  // Submit workshop/event registration
  const handleRegSubmit = async (e) => {
    e.preventDefault();
    if (!regModal || regStatus.state === "submitting") return;
    if (!regForm.name.trim() || !regForm.contact.trim()) {
      setRegStatus({ state: "error", message: "Vui lòng nhập tên/biệt danh và thông tin liên hệ." });
      return;
    }
    setRegStatus({ state: "submitting", message: "Đang gửi đăng ký..." });
    const res = await submitToFormspree({
      form_type: "dang_ky_workshop_su_kien",
      event_title: regModal.title,
      is_demo_event: regModal.isDemo ? "Có (sự kiện minh họa)" : "Không",
      ...regForm,
    });
    if (res.ok) {
      setRegStatus({
        state: "success",
        message: "Đăng ký đã được gửi tới CHẠM. Chúng mình sẽ xác nhận qua thông tin liên hệ bạn cung cấp.",
      });
    } else {
      setRegStatus({ state: "error", message: res.error });
    }
  };

  // Submit collaborator form
  const handleCollabSubmit = async (e) => {
    e.preventDefault();
    if (collabStatus.state === "submitting") return;
    if (!collabForm.name.trim() || !collabForm.contact.trim()) {
      setCollabStatus({ state: "error", message: "Vui lòng nhập tên/biệt danh và thông tin liên hệ." });
      return;
    }
    setCollabStatus({ state: "submitting", message: "Đang gửi hồ sơ đồng hành..." });
    const res = await submitToFormspree({
      form_type: "dong_hanh_cong_tac_vien",
      ...collabForm,
    });
    if (res.ok) {
      setCollabStatus({
        state: "success",
        message: "Cảm ơn bạn đã muốn đồng hành cùng CHẠM! Hồ sơ của bạn đã được tiếp nhận.",
      });
    } else {
      setCollabStatus({ state: "error", message: res.error });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFDF9] via-[#FDF4FF] to-[#F0F9FF] text-slate-800 flex flex-col">
      {/* Cinematic 3D Intro */}
      <AnimatePresence>
        {showIntro && (
          <CinematicIntro
            audioEngine={audioEngine}
            onComplete={() => {
              audioEngine.stop();
              setShowIntro(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Header Navigation */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-lg border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateTo("home")}
            className="flex items-center gap-2.5 text-left group"
          >
            <CharacterAvatar character="nang" pose="wave" size={38} />
            <div>
              <span className="font-extrabold text-base sm:text-lg bg-gradient-to-r from-purple-700 via-pink-600 to-amber-500 bg-clip-text text-transparent">
                CHẠM YÊU THƯƠNG
              </span>
              <span className="block text-[10px] text-slate-500 -mt-1">
                Lắng nghe · Thấu hiểu · Đồng hành
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  page === item.id
                    ? "bg-purple-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-purple-50 hover:text-purple-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowIntro(true)}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full border border-purple-200 text-purple-700 hover:bg-purple-50 transition"
            >
              <Play className="w-3.5 h-3.5" /> Intro 3D
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Mở menu"
              className="lg:hidden p-2 rounded-xl bg-purple-50 text-purple-700"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden bg-white border-b border-purple-100 px-4 py-3 space-y-1"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`block w-full text-left px-4 py-2.5 rounded-2xl text-sm font-semibold ${
                    page === item.id ? "bg-purple-600 text-white" : "text-slate-700 hover:bg-purple-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowIntro(true);
                }}
                className="block w-full text-left px-4 py-2.5 rounded-2xl text-sm font-semibold text-amber-700 bg-amber-50"
              >
                Xem lại Intro 3D
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {/* ---------------- HOME PAGE ---------------- */}
            {page === "home" && (
              <div className="space-y-16">
                {/* Hero Section */}
                <section className="relative rounded-[2.5rem] bg-gradient-to-br from-purple-100/90 via-pink-50 to-amber-100/80 border border-white shadow-xl p-6 sm:p-12 overflow-hidden">
                  <div className="grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-6">
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 text-purple-700 text-xs sm:text-sm font-semibold shadow-sm">
                        <Heart className="w-4 h-4 text-pink-500" /> Dự án cộng đồng dành cho học sinh
                      </span>
                      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                        “Đôi khi, điều chúng ta cần chỉ là một người chịu lắng nghe.”
                      </h1>
                      <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                        CHẠM YÊU THƯƠNG là nơi bạn có thể chia sẻ, khám phá bản thân, kết nối và tìm thấy những điều tích cực trong hành trình trưởng thành.
                      </p>

                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => navigateTo("share")}
                          className="flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold text-sm shadow-lg hover:brightness-105 transition"
                        >
                          <MessageCircleHeart className="w-4 h-4" /> MÌNH MUỐN ĐƯỢC LẮNG NGHE
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateTo("understand")}
                          className="flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-white text-purple-800 border border-purple-200 font-bold text-sm shadow-sm hover:bg-purple-50 transition"
                        >
                          <Compass className="w-4 h-4" /> KHÁM PHÁ BẢN THÂN
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateTo("shop")}
                          className="flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-amber-300/90 text-slate-900 font-bold text-sm shadow-sm hover:bg-amber-300 transition"
                        >
                          <Store className="w-4 h-4" /> GHÉ THĂM TIỆM YÊU THƯƠNG
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateTo("join")}
                          className="flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-sky-100 text-sky-900 border border-sky-200 font-bold text-sm hover:bg-sky-200/70 transition"
                        >
                          <Users className="w-4 h-4" /> THAM GIA CÙNG CHÚNG MÌNH
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                      <div className="bg-white/80 rounded-3xl p-4 text-center shadow-sm border border-purple-100">
                        <CharacterAvatar character="cham" pose="wave" size={92} />
                        <p className="font-bold text-purple-900 mt-2">CHẠM CHẠM</p>
                        <p className="text-xs text-slate-500">Mang phong thư dịu dàng</p>
                      </div>
                      <div className="bg-white/80 rounded-3xl p-4 text-center shadow-sm border border-sky-100">
                        <CharacterAvatar character="may" pose="listen" size={92} />
                        <p className="font-bold text-sky-900 mt-2">MÂY</p>
                        <p className="text-xs text-slate-500">Tượng trưng cho sự dịu dàng</p>
                      </div>
                      <div className="bg-white/80 rounded-3xl p-4 text-center shadow-sm border border-amber-100">
                        <CharacterAvatar character="bong" pose="gift" size={92} />
                        <p className="font-bold text-amber-900 mt-2">BÔNG</p>
                        <p className="text-xs text-slate-500">Tượng trưng cho sự ấm áp</p>
                      </div>
                      <div className="bg-white/80 rounded-3xl p-4 text-center shadow-sm border border-yellow-100">
                        <CharacterAvatar character="nang" pose="cheer" size={92} />
                        <p className="font-bold text-yellow-900 mt-2">NẮNG</p>
                        <p className="text-xs text-slate-500">Tượng trưng cho hy vọng</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Preview Sections */}
                <section className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-[2rem] p-6 border border-purple-100 shadow-sm space-y-3">
                    <h2 className="text-xl font-bold text-purple-900">Giới thiệu về CHẠM</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      “Có những điều chúng ta không biết phải nói cùng ai. Có những ngày mọi thứ dường như trở nên khó khăn hơn một chút...”
                    </p>
                    <button type="button" onClick={() => navigateTo("about")} className="text-sm font-bold text-purple-600 inline-flex items-center gap-1">
                      Đọc câu chuyện <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="bg-white rounded-[2rem] p-6 border border-pink-100 shadow-sm space-y-3">
                    <h2 className="text-xl font-bold text-pink-900">Dịch vụ lắng nghe</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Gói Chạm Nhẹ (0đ – Miễn phí) và Gói Chạm Sâu (10.000đ / lịch hẹn tối đa 2 tiếng, chờ CHẠM xác nhận).
                    </p>
                    <button type="button" onClick={() => navigateTo("listening")} className="text-sm font-bold text-pink-600 inline-flex items-center gap-1">
                      Xem chi tiết gói <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="bg-white rounded-[2rem] p-6 border border-amber-100 shadow-sm space-y-3">
                    <h2 className="text-xl font-bold text-amber-900">Tiệm yêu thương</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Quà tặng miễn phí, thiết kế theo yêu cầu (4.000đ) và các workshop sáng tạo thư giãn.
                    </p>
                    <button type="button" onClick={() => navigateTo("shop")} className="text-sm font-bold text-amber-600 inline-flex items-center gap-1">
                      Ghé thăm tiệm <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </section>

                <section className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-[2rem] p-6 border border-sky-100 shadow-sm space-y-2">
                    <h3 className="font-bold text-lg text-slate-900">Góc hiểu mình</h3>
                    <p className="text-sm text-slate-600">6 danh mục bài viết, thẻ thông điệp, nhật ký phiên và trắc nghiệm tham khảo.</p>
                    <button type="button" onClick={() => navigateTo("understand")} className="text-sm font-bold text-sky-700">Khám phá ngay →</button>
                  </div>
                  <div className="bg-white rounded-[2rem] p-6 border border-emerald-100 shadow-sm space-y-2">
                    <h3 className="font-bold text-lg text-slate-900">Workshop sắp tới</h3>
                    <p className="text-sm text-slate-600">Hát hò, nói chuyện, vẽ tranh, tô màu (các sự kiện minh họa được đánh dấu rõ ràng).</p>
                    <button type="button" onClick={() => navigateTo("events")} className="text-sm font-bold text-emerald-700">Xem lịch sự kiện →</button>
                  </div>
                  <div className="bg-white rounded-[2rem] p-6 border border-indigo-100 shadow-sm space-y-2">
                    <h3 className="font-bold text-lg text-slate-900">Đội ngũ đồng hành</h3>
                    <p className="text-sm text-slate-600">Những người bạn đồng hành lắng nghe không phán xét.</p>
                    <button type="button" onClick={() => navigateTo("companions")} className="text-sm font-bold text-indigo-700">Tìm hiểu thêm →</button>
                  </div>
                </section>
              </div>
            )}

            {/* ---------------- ABOUT PAGE ---------------- */}
            {page === "about" && (
              <div className="space-y-8">
                <div className="rounded-[2.5rem] bg-white p-8 sm:p-12 border border-purple-100 shadow-sm">
                  <p className="text-sm font-semibold text-purple-600 uppercase tracking-wider">Giới thiệu về CHẠM</p>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
                    “Có những điều chúng ta không biết phải nói cùng ai. Có những ngày mọi thứ dường như trở nên khó khăn hơn một chút. Và đôi khi, chúng ta chỉ mong có một người ngồi xuống, lắng nghe mà không phán xét.”
                  </h1>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    ["1. Chúng mình là ai?", "CHẠM YÊU THƯƠNG là dự án cộng đồng hướng đến học sinh, tạo không gian an toàn để lắng nghe, chia sẻ và trưởng thành cùng nhau."],
                    ["2. Vì sao CHẠM ra đời?", "Xuất phát từ mong muốn thu hẹp khoảng cách cô đơn trong đời sống học đường, nơi mỗi cảm xúc đều xứng đáng có chỗ trú ẩn."],
                    ["3. Sứ mệnh", "Mang đến sự lắng nghe chân thành, tài nguyên hiểu mình dễ tiếp cận và các hoạt động sáng tạo tích cực."],
                    ["4. Giá trị cốt lõi", "Tôn trọng · Không phán xét · Minh bạch · An toàn · Đồng hành."],
                    ["5. Những điều CHẠM mong muốn mang đến", "Một ánh sáng nhỏ đủ làm dịu ngày dài, những cuộc trò chuyện ấm áp và sự tự tin khám phá bản thân."],
                    ["6. Cam kết với cộng đồng", "Không tự ý công khai câu chuyện, luôn tôn trọng giới hạn hỗ trợ đồng đẳng và kết nối người lớn/chuyên gia khi cần."],
                  ].map(([title, desc]) => (
                    <div key={title} className="bg-white rounded-[2rem] p-6 border border-purple-100 shadow-sm space-y-2">
                      <h2 className="text-xl font-bold text-purple-900">{title}</h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ---------------- LISTENING PACKAGES ---------------- */}
            {page === "listening" && (
              <div className="space-y-8">
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Dịch vụ lắng nghe và đồng hành</h1>
                  <p className="text-sm sm:text-base text-slate-600">
                    Lưu ý: Dịch vụ là hoạt động lắng nghe và hỗ trợ đồng đẳng, không thay thế tư vấn tâm lý chuyên môn hoặc trị liệu.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white rounded-[2.25rem] p-8 border-2 border-purple-200 shadow-sm flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold">
                        GÓI CHẠM NHẸ
                      </span>
                      <div className="text-3xl font-extrabold text-slate-900">0đ – Miễn phí</div>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        <li>• Gửi yêu cầu được lắng nghe.</li>
                        <li>• Tiếp cận trò chuyện cơ bản, giới hạn thời gian.</li>
                        <li>• Tham gia hoạt động miễn phí nếu đủ điều kiện.</li>
                        <li>• Được gợi ý những nguồn hỗ trợ phù hợp.</li>
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShareForm((s) => ({ ...s, packageType: "GÓI CHẠM NHẸ – 0đ" }));
                        navigateTo("share");
                      }}
                      className="w-full py-3.5 rounded-2xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition"
                    >
                      Chọn Gói Chạm Nhẹ
                    </button>
                  </div>

                  <div className="bg-gradient-to-br from-amber-50 to-pink-50 rounded-[2.25rem] p-8 border-2 border-amber-300 shadow-md flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <span className="inline-block px-3 py-1 rounded-full bg-amber-300 text-slate-900 text-xs font-bold">
                        GÓI CHẠM SÂU
                      </span>
                      <div className="text-3xl font-extrabold text-slate-900">
                        10.000đ <span className="text-base font-medium text-slate-600">/ một lịch hẹn tối đa 2 tiếng</span>
                      </div>
                      <p className="text-xs text-amber-900 bg-white/70 rounded-xl p-3">
                        Đây là mức phí cho một lịch hẹn, không phải giá tính theo từng giờ. Không tự động gia hạn. Lịch hẹn chờ CHẠM xác nhận.
                      </p>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        <li>• Đặt lịch theo ngày và khung giờ mong muốn.</li>
                        <li>• Lựa chọn hình thức trực tuyến hoặc gặp trực tiếp nếu được xác nhận.</li>
                        <li>• Có khoảng thời gian chia sẻ và cùng nhìn nhận vấn đề.</li>
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShareForm((s) => ({ ...s, packageType: "GÓI CHẠM SÂU – 10.000đ / tối đa 2 tiếng" }));
                        navigateTo("share");
                      }}
                      className="w-full py-3.5 rounded-2xl bg-slate-900 text-amber-300 font-bold hover:bg-slate-800 transition"
                    >
                      Chọn Gói Chạm Sâu
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ---------------- COMPANIONS ---------------- */}
            {page === "companions" && (
              <div className="space-y-8">
                <div className="bg-white rounded-[2.25rem] p-8 sm:p-10 border border-purple-100 shadow-sm space-y-4">
                  <h1 className="text-3xl font-extrabold text-slate-900">Đội ngũ người đồng hành</h1>
                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                    “Người đồng hành của CHẠM có kinh nghiệm tham gia các workshop về tâm lý học, có cơ hội tiếp xúc và trao đổi với các chuyên gia tư vấn tâm lý nước ngoài, đặc biệt trong những chủ đề liên quan đến học tập, áp lực và sự phát triển của học sinh.”
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    ["cham", "CHẠM CHẠM", "Điều phối & tiếp nhận phong thư"],
                    ["may", "MÂY", "Đồng hành lắng nghe dịu dàng"],
                    ["bong", "BÔNG", "Kết nối & chăm sóc cộng đồng"],
                    ["nang", "NẮNG", "Sáng tạo nội dung & hoạt động"],
                  ].map(([char, name, role]) => (
                    <div key={name} className="bg-white rounded-3xl p-6 text-center border border-purple-100 shadow-sm">
                      <CharacterAvatar character={char} pose="listen" size={88} />
                      <h2 className="font-bold text-lg text-slate-900 mt-3">{name}</h2>
                      <p className="text-sm text-slate-500">{role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ---------------- 8-STEP ENVELOPE FORM ---------------- */}
            {page === "share" && (
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="text-center space-y-2">
                  <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold">
                    <Mail className="w-4 h-4" /> Biểu mẫu chia sẻ 8 bước
                  </span>
                  <h1 className="text-3xl font-extrabold text-slate-900">Gửi đến CHẠM</h1>
                </div>

                {/* Step Progress */}
                <div className="flex items-center justify-between gap-1.5 bg-white p-3 rounded-2xl border border-purple-100 overflow-x-auto">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setStep(n)}
                      className={`w-9 h-9 rounded-xl text-xs font-bold shrink-0 transition ${
                        step === n ? "bg-purple-600 text-white" : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={handleShareSubmit}
                  className="bg-white rounded-[2.25rem] p-6 sm:p-10 border border-purple-100 shadow-md space-y-6"
                >
                  {step === 1 && (
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold text-purple-900">Bước 1: Bạn muốn chia sẻ về điều gì?</h2>
                      <div className="flex flex-wrap gap-2">
                        {SHARE_TOPICS.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setShareForm((s) => ({ ...s, topic: t }))}
                            className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                              shareForm.topic === t
                                ? "bg-purple-600 text-white border-purple-600"
                                : "bg-purple-50/60 text-slate-700 border-purple-100"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold text-purple-900">Bước 2: Bạn mong muốn được hỗ trợ như thế nào?</h2>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {SUPPORT_TYPES.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setShareForm((s) => ({ ...s, supportType: item }))}
                            className={`p-3.5 rounded-2xl text-left text-sm font-semibold border ${
                              shareForm.supportType === item
                                ? "bg-purple-600 text-white border-purple-600"
                                : "bg-slate-50 text-slate-700 border-slate-200"
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold text-purple-900">Bước 3: Chọn gói</h2>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {["GÓI CHẠM NHẸ – 0đ", "GÓI CHẠM SÂU – 10.000đ / tối đa 2 tiếng"].map((pkg) => (
                          <button
                            key={pkg}
                            type="button"
                            onClick={() => setShareForm((s) => ({ ...s, packageType: pkg }))}
                            className={`p-5 rounded-2xl text-left border-2 transition ${
                              shareForm.packageType === pkg
                                ? "border-purple-600 bg-purple-50"
                                : "border-slate-200 bg-white"
                            }`}
                          >
                            <div className="font-bold text-slate-900">{pkg}</div>
                            <div className="text-xs text-slate-500 mt-1">
                              {pkg.includes("NHẸ") ? "Miễn phí · Trò chuyện cơ bản" : "Tối đa 2 tiếng · Chờ CHẠM xác nhận"}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold text-purple-900">Bước 4: Hình thức đồng hành</h2>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {FORMAT_OPTIONS.map((fmt) => (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => setShareForm((s) => ({ ...s, format: fmt }))}
                            className={`p-3.5 rounded-2xl text-left text-sm font-semibold border ${
                              shareForm.format === fmt
                                ? "bg-purple-600 text-white border-purple-600"
                                : "bg-slate-50 text-slate-700 border-slate-200"
                            }`}
                          >
                            {fmt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 5 && (
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold text-purple-900">Bước 5: Chọn lịch</h2>
                      {shareForm.packageType.includes("SÂU") ? (
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold mb-1">Ngày mong muốn</label>
                            <input
                              type="date"
                              value={shareForm.preferredDate}
                              onChange={(e) => setShareForm((s) => ({ ...s, preferredDate: e.target.value }))}
                              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold mb-1">Khung giờ mong muốn</label>
                            <input
                              type="text"
                              placeholder="VD: 19h30 - 20h30"
                              value={shareForm.preferredTime}
                              onChange={(e) => setShareForm((s) => ({ ...s, preferredTime: e.target.value }))}
                              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                            />
                          </div>
                          <p className="sm:col-span-2 text-xs text-slate-500">
                            Lịch hẹn chờ CHẠM xác nhận (không hiển thị lịch trống giả).
                          </p>
                        </div>
                      ) : (
                        <p className="text-sm text-slate-600 bg-purple-50 p-4 rounded-2xl">
                          Bước chọn lịch chỉ áp dụng khi bạn chọn <strong>GÓI CHẠM SÂU</strong>. Bạn có thể bấm Tiếp tục.
                        </p>
                      )}
                    </div>
                  )}

                  {step === 6 && (
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold text-purple-900">Bước 6: Chia sẻ câu chuyện</h2>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Nội dung chia sẻ *</label>
                        <textarea
                          rows={4}
                          value={shareForm.story}
                          onChange={(e) => setShareForm((s) => ({ ...s, story: e.target.value }))}
                          placeholder="Viết những điều bạn đang mang theo..."
                          className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold mb-1">Điều mong muốn nhận được</label>
                          <input
                            type="text"
                            value={shareForm.desiredOutcome}
                            onChange={(e) => setShareForm((s) => ({ ...s, desiredOutcome: e.target.value }))}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-1">Phong cách đồng hành mong muốn</label>
                          <select
                            value={shareForm.companionStyle}
                            onChange={(e) => setShareForm((s) => ({ ...s, companionStyle: e.target.value }))}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                          >
                            <option>Dịu dàng</option>
                            <option>Thẳng thắn</option>
                            <option>Tập trung giải pháp</option>
                            <option>Từ từ</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Ghi chú</label>
                        <input
                          type="text"
                          value={shareForm.note}
                          onChange={(e) => setShareForm((s) => ({ ...s, note: e.target.value }))}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>
                  )}

                  {step === 7 && (
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold text-purple-900">Bước 7: Thông tin liên hệ</h2>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold mb-1">Biệt danh</label>
                          <input
                            type="text"
                            value={shareForm.nickname}
                            onChange={(e) => setShareForm((s) => ({ ...s, nickname: e.target.value }))}
                            placeholder="Có thể dùng biệt danh"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-1">Phương thức liên hệ</label>
                          <input
                            type="text"
                            value={shareForm.contactMethod}
                            onChange={(e) => setShareForm((s) => ({ ...s, contactMethod: e.target.value }))}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-1">Thông tin liên hệ *</label>
                          <input
                            type="text"
                            value={shareForm.contactInfo}
                            onChange={(e) => setShareForm((s) => ({ ...s, contactInfo: e.target.value }))}
                            placeholder="Email hoặc kênh bạn muốn CHẠM phản hồi"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-1">Thời gian thuận tiện</label>
                          <input
                            type="text"
                            value={shareForm.convenientTime}
                            onChange={(e) => setShareForm((s) => ({ ...s, convenientTime: e.target.value }))}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 8 && (
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold text-purple-900">Bước 8: Kiểm tra và xác nhận</h2>
                      <div className="bg-purple-50/70 rounded-2xl p-4 text-sm space-y-1.5 text-slate-700">
                        <p><strong>Chủ đề:</strong> {shareForm.topic}</p>
                        <p><strong>Hỗ trợ:</strong> {shareForm.supportType}</p>
                        <p><strong>Gói:</strong> {shareForm.packageType}</p>
                        <p><strong>Hình thức:</strong> {shareForm.format}</p>
                        <p><strong>Phong cách:</strong> {shareForm.companionStyle}</p>
                        <p><strong>Liên hệ:</strong> {shareForm.contactInfo || "(Chưa nhập)"}</p>
                      </div>
                      <label className="flex items-start gap-2.5 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={shareForm.consent}
                          onChange={(e) => setShareForm((s) => ({ ...s, consent: e.target.checked }))}
                          className="mt-1 rounded border-slate-300"
                        />
                        <span>
                          Tôi đồng ý để CHẠM xử lý dữ liệu chia sẻ theo chính sách quyền riêng tư (không tự ý công khai câu chuyện).
                        </span>
                      </label>
                    </div>
                  )}

                  {shareStatus.state !== "idle" && (
                    <div
                      className={`p-4 rounded-2xl text-sm whitespace-pre-line flex items-start gap-2.5 ${
                        shareStatus.state === "success"
                          ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                          : shareStatus.state === "error"
                          ? "bg-rose-50 text-rose-900 border border-rose-200"
                          : "bg-purple-50 text-purple-900"
                      }`}
                    >
                      {shareStatus.state === "success" ? (
                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
                      ) : (
                        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      )}
                      <span>{shareStatus.message}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      disabled={step === 1}
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold disabled:opacity-40"
                    >
                      <ArrowLeft className="w-4 h-4" /> Quay lại
                    </button>

                    {step < 8 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => Math.min(8, s + 1))}
                        className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-bold hover:bg-purple-700"
                      >
                        Tiếp tục <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={shareStatus.state === "submitting"}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm font-bold shadow-md disabled:opacity-60"
                      >
                        <Send className="w-4 h-4" />
                        {shareStatus.state === "submitting" ? "Đang gửi..." : "Gửi phong thư đến CHẠM"}
                      </button>
                    )}
                  </div>
                </form>
              </div>
            )}

            {/* ---------------- UNDERSTAND MYSELF ---------------- */}
            {page === "understand" && (
              <div className="space-y-8">
                <div className="space-y-2">
                  <h1 className="text-3xl font-extrabold text-slate-900">Góc hiểu mình</h1>
                  <p className="text-sm text-slate-600">
                    Kết quả trắc nghiệm chỉ mang tính tham khảo, không chẩn đoán tâm lý. Nhật ký chỉ lưu trong phiên hiện tại (không lưu vào localStorage).
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {SELF_DISCOVERY_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                        activeCategory === cat
                          ? "bg-purple-600 text-white"
                          : "bg-white text-slate-700 border border-purple-100"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-[2rem] p-6 border border-purple-100 space-y-4">
                    <div className="flex items-center gap-2 text-purple-700 font-bold">
                      <BookOpen className="w-5 h-5" /> Bài viết & Thẻ thông điệp · {activeCategory}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Khi đối diện với <strong>{activeCategory}</strong>, việc gọi tên cảm xúc đầu tiên (ví dụ: lo âu, mệt mỏi, háo hức) giúp giảm bớt sự quá tải.
                    </p>
                    <div className="bg-amber-50 rounded-2xl p-4 text-sm text-amber-950">
                      <strong>Câu hỏi tự suy ngẫm:</strong> Hôm nay có điều nhỏ nào khiến bạn cảm thấy nhẹ lòng hơn dù chỉ 1%?
                    </div>
                    <div className="text-xs text-slate-500">
                      Tài liệu tham khảo: Cẩm nang kỹ năng sống học đường & thực hành chánh niệm cơ bản.
                    </div>
                  </div>

                  <div className="bg-white rounded-[2rem] p-6 border border-purple-100 space-y-4">
                    <h2 className="font-bold text-lg text-slate-900">Nhật ký phiên (tạm thời)</h2>
                    <textarea
                      rows={3}
                      value={journalDraft}
                      onChange={(e) => setJournalDraft(e.target.value)}
                      placeholder="Viết vài dòng cho riêng bạn..."
                      className="w-full rounded-2xl border border-slate-200 p-3 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!journalDraft.trim()) return;
                        setJournalEntries((prev) => [{ time: new Date().toLocaleTimeString(), text: journalDraft }, ...prev]);
                        setJournalDraft("");
                      }}
                      className="px-4 py-2 rounded-xl bg-purple-600 text-white text-sm font-semibold"
                    >
                      Lưu vào phiên
                    </button>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {journalEntries.map((entry, idx) => (
                        <div key={idx} className="bg-purple-50/70 rounded-xl p-3 text-xs text-slate-700">
                          <span className="font-bold text-purple-700">{entry.time}:</span> {entry.text}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Fun Non-Diagnostic Quiz */}
                <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-pink-100 space-y-4">
                  <h2 className="text-xl font-bold text-slate-900">Trắc nghiệm vui: Lúc mệt, bạn cần điều gì nhất?</h2>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {[
                      ["a", "Một cái ôm yên tĩnh", "Gợi ý: Thử một góc nghỉ ngơi không thông báo và trò chuyện cùng Mây."],
                      ["b", "Một người cùng gỡ rối", "Gợi ý: Viết ra 3 ý chính và gửi phong thư cho CHẠM."],
                      ["c", "Một chút sắc màu vui tươi", "Gợi ý: Ghé Tiệm Yêu Thương nhận thẻ động viên hoặc tô màu."],
                    ].map(([key, label, result]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setQuizAnswer(result)}
                        className={`p-4 rounded-2xl border text-left text-sm font-semibold ${
                          quizAnswer === result ? "border-pink-500 bg-pink-50" : "border-slate-200"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {quizAnswer && (
                    <p className="text-sm text-pink-900 bg-pink-50 p-4 rounded-2xl font-medium">{quizAnswer}</p>
                  )}
                </div>
              </div>
            )}

            {/* ---------------- TIỆM YÊU THƯƠNG ---------------- */}
            {page === "shop" && (
              <div className="space-y-12">
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Tiệm Yêu Thương</h1>
                  <p className="text-sm sm:text-base text-slate-600">
                    Cửa tiệm nhỏ trong thế giới CHẠM: quà tặng miễn phí, thiết kế theo yêu cầu và workshop.
                  </p>
                </div>

                {/* 1. Free Gift Cards */}
                <section className="bg-white rounded-[2.25rem] p-6 sm:p-10 border border-purple-100 shadow-sm space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-2xl font-bold text-purple-900">1. Góc quà tặng miễn phí</h2>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCardIdx((i) => (i + 1) % ENCOURAGEMENT_CARDS.length)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-50 text-purple-700 text-sm font-semibold"
                      >
                        <RefreshCw className="w-4 h-4" /> Đổi lời động viên
                      </button>
                      <button
                        type="button"
                        onClick={downloadGiftCard}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-300 text-slate-900 text-sm font-bold"
                      >
                        <Download className="w-4 h-4" /> Lưu ảnh PNG
                      </button>
                    </div>
                  </div>

                  <div
                    className={`rounded-[2rem] p-8 sm:p-12 bg-gradient-to-br ${ENCOURAGEMENT_CARDS[cardIdx].accent} border border-white shadow-inner text-center space-y-3`}
                  >
                    <CharacterAvatar character="bong" pose="gift" size={84} />
                    <h3 className="text-xl font-extrabold text-slate-900">{ENCOURAGEMENT_CARDS[cardIdx].title}</h3>
                    <p className="text-base sm:text-xl text-slate-700 max-w-xl mx-auto">
                      “{ENCOURAGEMENT_CARDS[cardIdx].text}”
                    </p>
                  </div>
                </section>

                {/* 2. Custom Design 4.000đ */}
                <section className="bg-white rounded-[2.25rem] p-6 sm:p-10 border border-amber-200 shadow-sm space-y-6">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-amber-200 text-amber-950 text-xs font-bold">
                      4.000đ / sản phẩm thiết kế theo yêu cầu
                    </span>
                    <h2 className="text-2xl font-bold text-slate-900 mt-2">2. Góc thiết kế theo yêu cầu</h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Gợi ý tên & lời tựa cho <strong>Website an ủi</strong>: “Góc Trú Mưa Dịu Dàng”, “Nơi Gió Ngừng Thổi”, “Ô Cửa Ánh Sáng Nhỏ”.
                    </p>
                  </div>

                  <form onSubmit={handleCustomSubmit} className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Tên hoặc biệt danh *"
                      value={customForm.nickname}
                      onChange={(e) => setCustomForm((s) => ({ ...s, nickname: e.target.value }))}
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Loại sản phẩm (VD: Website an ủi)"
                      value={customForm.productType}
                      onChange={(e) => setCustomForm((s) => ({ ...s, productType: e.target.value }))}
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Chủ đề"
                      value={customForm.theme}
                      onChange={(e) => setCustomForm((s) => ({ ...s, theme: e.target.value }))}
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Màu sắc yêu thích"
                      value={customForm.colors}
                      onChange={(e) => setCustomForm((s) => ({ ...s, colors: e.target.value }))}
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Phong cách"
                      value={customForm.style}
                      onChange={(e) => setCustomForm((s) => ({ ...s, style: e.target.value }))}
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Thông tin liên hệ *"
                      value={customForm.contact}
                      onChange={(e) => setCustomForm((s) => ({ ...s, contact: e.target.value }))}
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                    <textarea
                      rows={3}
                      placeholder="Nội dung cần xuất hiện"
                      value={customForm.content}
                      onChange={(e) => setCustomForm((s) => ({ ...s, content: e.target.value }))}
                      className="sm:col-span-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Link hình ảnh tham khảo (nếu có)"
                      value={customForm.referenceLink}
                      onChange={(e) => setCustomForm((s) => ({ ...s, referenceLink: e.target.value }))}
                      className="sm:col-span-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />

                    {customStatus.state !== "idle" && (
                      <div
                        className={`sm:col-span-2 p-4 rounded-2xl text-sm ${
                          customStatus.state === "success"
                            ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                            : customStatus.state === "error"
                            ? "bg-rose-50 text-rose-900 border border-rose-200"
                            : "bg-amber-50 text-amber-900"
                        }`}
                      >
                        {customStatus.message}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={customStatus.state === "submitting"}
                      className="sm:col-span-2 py-3.5 rounded-2xl bg-slate-900 text-amber-300 font-bold hover:bg-slate-800 transition"
                    >
                      {customStatus.state === "submitting" ? "Đang gửi..." : "GỬI Ý TƯỞNG CHO CHẠM"}
                    </button>
                  </form>
                </section>

                {/* 3. Workshops */}
                <section className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">3. Góc Workshop · Tạo những kỷ niệm đẹp</h2>
                    <p className="text-sm text-slate-600">
                      Lưu ý: Quán cà phê tự chịu chi phí tiền nước. Các sự kiện minh họa được đánh dấu rõ ràng.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {WORKSHOPS_DEMO.map((ws) => {
                      const Icon = ws.icon;
                      return (
                        <div key={ws.id} className="bg-white rounded-[2rem] p-6 border border-purple-100 shadow-sm space-y-4">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <Icon className="w-5 h-5 text-purple-600" />
                              <h3 className="font-extrabold text-lg text-slate-900">{ws.title}</h3>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
                              {ws.badge}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600">{ws.desc}</p>
                          <div className="text-xs text-slate-500 space-y-1 bg-slate-50 p-3.5 rounded-2xl">
                            <p><strong>Chương trình:</strong> {ws.program}</p>
                            <p><strong>Thời gian:</strong> {ws.time}</p>
                            <p><strong>Địa điểm:</strong> {ws.location}</p>
                            <p><strong>Hình thức:</strong> {ws.mode} · <strong>Chỗ:</strong> {ws.seats}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setRegStatus({ state: "idle", message: "" });
                              setRegForm({ name: "", contact: "", note: "" });
                              setRegModal({ title: ws.title, isDemo: true });
                            }}
                            className="w-full py-3 rounded-xl bg-purple-600 text-white text-sm font-bold hover:bg-purple-700"
                          >
                            Đăng ký quan tâm
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}

            {/* ---------------- COMMUNITY EVENTS ---------------- */}
            {page === "events" && (
              <div className="space-y-8">
                <div className="space-y-2">
                  <h1 className="text-3xl font-extrabold text-slate-900">Gặp nhau tại CHẠM</h1>
                  <p className="text-sm text-slate-600">
                    Các hoạt động cộng đồng (lịch cụ thể sẽ được cập nhật khi mở đăng ký chính thức).
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {COMMUNITY_EVENTS.map((ev) => (
                    <div key={ev.name} className="bg-white rounded-[2rem] p-6 border border-purple-100 shadow-sm flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-pink-50 text-pink-700 text-xs font-bold">
                          <Calendar className="w-3.5 h-3.5" /> {ev.tag}
                        </span>
                        <h2 className="text-xl font-bold text-slate-900">{ev.name}</h2>
                        <p className="text-sm text-slate-600">{ev.note}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setRegStatus({ state: "idle", message: "" });
                          setRegForm({ name: "", contact: "", note: "" });
                          setRegModal({ title: ev.name, isDemo: true });
                        }}
                        className="w-full py-2.5 rounded-xl border border-purple-200 text-purple-700 font-bold text-sm hover:bg-purple-50"
                      >
                        Đăng ký nhận thông báo
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ---------------- COLLABORATOR PAGE ---------------- */}
            {page === "join" && (
              <div className="max-w-2xl mx-auto space-y-6">
                <h1 className="text-3xl font-extrabold text-slate-900">Đồng hành cùng CHẠM</h1>
                <form
                  onSubmit={handleCollabSubmit}
                  className="bg-white rounded-[2.25rem] p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Tên hoặc biệt danh *"
                    value={collabForm.name}
                    onChange={(e) => setCollabForm((s) => ({ ...s, name: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Thông tin liên hệ *"
                    value={collabForm.contact}
                    onChange={(e) => setCollabForm((s) => ({ ...s, contact: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Mong muốn tham gia"
                    value={collabForm.role}
                    onChange={(e) => setCollabForm((s) => ({ ...s, role: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Kỹ năng"
                    value={collabForm.skills}
                    onChange={(e) => setCollabForm((s) => ({ ...s, skills: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Kinh nghiệm"
                    value={collabForm.experience}
                    onChange={(e) => setCollabForm((s) => ({ ...s, experience: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Lý do muốn đồng hành"
                    value={collabForm.reason}
                    onChange={(e) => setCollabForm((s) => ({ ...s, reason: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Lời nhắn"
                    value={collabForm.message}
                    onChange={(e) => setCollabForm((s) => ({ ...s, message: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                  />

                  {collabStatus.state !== "idle" && (
                    <div
                      className={`p-4 rounded-2xl text-sm ${
                        collabStatus.state === "success"
                          ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                          : collabStatus.state === "error"
                          ? "bg-rose-50 text-rose-900 border border-rose-200"
                          : "bg-purple-50 text-purple-900"
                      }`}
                    >
                      {collabStatus.message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={collabStatus.state === "submitting"}
                    className="w-full py-3.5 rounded-2xl bg-purple-600 text-white font-bold hover:bg-purple-700"
                  >
                    {collabStatus.state === "submitting" ? "Đang gửi..." : "Gửi hồ sơ đồng hành"}
                  </button>
                </form>
              </div>
            )}

            {/* ---------------- PRIVACY & SAFETY ---------------- */}
            {page === "safety" && (
              <div className="bg-white rounded-[2.25rem] p-8 sm:p-10 border border-purple-100 shadow-sm space-y-5">
                <div className="flex items-center gap-2.5 text-purple-800">
                  <ShieldCheck className="w-7 h-7" />
                  <h1 className="text-3xl font-extrabold text-slate-900">Quyền riêng tư và an toàn</h1>
                </div>
                <ul className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <li className="flex gap-2"><Lock className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" /> Không tự ý công khai câu chuyện và không dùng nội dung chia sẻ để truyền thông khi chưa có sự đồng ý.</li>
                  <li className="flex gap-2"><Info className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" /> Chỉ thu thập dữ liệu cần thiết; không cam kết bảo mật tuyệt đối trên môi trường mạng.</li>
                  <li className="flex gap-2"><Mail className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" /> Bạn có thể yêu cầu chỉnh sửa hoặc xóa dữ liệu bằng cách liên hệ trực tiếp với CHẠM.</li>
                  <li className="flex gap-2"><PhoneCall className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" /> Khi vấn đề vượt quá khả năng hỗ trợ đồng đẳng, CHẠM sẽ hướng bạn đến người lớn đáng tin cậy hoặc chuyên gia. CHẠM không phải dịch vụ khẩn cấp hoặc thay thế hỗ trợ chuyên môn.</li>
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CharacterAvatar character="cham" pose="wave" size={44} />
              <span className="font-extrabold text-white text-lg">CHẠM YÊU THƯƠNG</span>
            </div>
            <p className="text-sm text-slate-400">
              “CHẠM YÊU THƯƠNG – Một ánh sáng nhỏ, một sự lắng nghe, một hành trình dịu dàng hơn.”
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-bold text-white">Khám phá</p>
            {navItems.slice(0, 5).map((n) => (
              <button key={n.id} type="button" onClick={() => navigateTo(n.id)} className="block hover:text-amber-300">
                {n.label}
              </button>
            ))}
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-bold text-white">Cộng đồng & Pháp lý</p>
            <button type="button" onClick={() => setPolicyModal("privacy")} className="block hover:text-amber-300">
              Chính sách quyền riêng tư
            </button>
            <button type="button" onClick={() => setPolicyModal("terms")} className="block hover:text-amber-300">
              Điều khoản sử dụng
            </button>
            <button type="button" onClick={() => setShowIntro(true)} className="block text-amber-300 hover:underline">
              Xem lại Intro 3D
            </button>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-bold text-white">Lưu ý an toàn</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Hoạt động lắng nghe đồng đẳng, không thay thế tư vấn tâm lý chuyên môn hoặc dịch vụ khẩn cấp.
            </p>
          </div>
        </div>
      </footer>

      {/* Workshop / Event Registration Modal */}
      <AnimatePresence>
        {regModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="bg-white rounded-[2rem] max-w-md w-full p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900">{regModal.title}</h3>
                  {regModal.isDemo && (
                    <span className="text-xs text-amber-700 font-semibold">Sự kiện minh họa · Quán cà phê tự chịu chi phí tiền nước</span>
                  )}
                </div>
                <button type="button" onClick={() => setRegModal(null)} className="p-1 rounded-lg hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleRegSubmit} className="space-y-3">
                <input
                  type="text"
                  placeholder="Tên hoặc biệt danh *"
                  value={regForm.name}
                  onChange={(e) => setRegForm((s) => ({ ...s, name: e.target.value }))}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="Thông tin liên hệ *"
                  value={regForm.contact}
                  onChange={(e) => setRegForm((s) => ({ ...s, contact: e.target.value }))}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Ghi chú thêm"
                  value={regForm.note}
                  onChange={(e) => setRegForm((s) => ({ ...s, note: e.target.value }))}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                {regStatus.state !== "idle" && (
                  <p className={`text-xs p-3 rounded-xl ${regStatus.state === "success" ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
                    {regStatus.message}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={regStatus.state === "submitting"}
                  className="w-full py-3 rounded-xl bg-purple-600 text-white font-bold text-sm"
                >
                  {regStatus.state === "submitting" ? "Đang gửi..." : "Gửi đăng ký"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Policy Modal */}
      <AnimatePresence>
        {policyModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2rem] max-w-lg w-full p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-lg text-slate-900">
                  {policyModal === "privacy" ? "Chính sách quyền riêng tư" : "Điều khoản sử dụng"}
                </h3>
                <button type="button" onClick={() => setPolicyModal(null)} className="p-1 rounded-lg hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {policyModal === "privacy"
                  ? "CHẠM YÊU THƯƠNG chỉ thu thập thông tin cần thiết để phản hồi yêu cầu của bạn, không tự ý công khai câu chuyện và không lưu nội dung chia sẻ riêng tư vào localStorage."
                  : "Các gói lắng nghe mang tính hỗ trợ đồng đẳng, không thay thế tư vấn tâm lý chuyên môn hoặc dịch vụ khẩn cấp. Lịch hẹn và đơn thiết kế chờ CHẠM xác nhận."}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}