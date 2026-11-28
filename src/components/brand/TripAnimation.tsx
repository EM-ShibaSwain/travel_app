"use client";

import { useEffect, useRef, useState } from "react";
import { TRIPS } from "./trips";
import styles from "./BrandPanel.module.css";

const TRAVEL_MS = 6500; // start → end
const HOLD_MS = 1600; // pause on "Arrived"
const FADE_MS = 700; // crossfade between trips (matches CSS)

type Phase = "run" | "arrived" | "exit";

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * Looping trip illustration: the vehicle drives each route, the travelled part
 * turns solid, then roads, places and the booking crossfade to the next trip.
 * With reduced motion it shows each trip statically and only swaps between them.
 */
export function TripAnimation() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("run");
  const routeRef = useRef<SVGPathElement>(null);
  const vehicleRef = useRef<SVGGElement>(null);
  const carRef = useRef<SVGGElement>(null);

  const trip = TRIPS[index];

  useEffect(() => {
    const route = routeRef.current;
    const vehicle = vehicleRef.current;
    const car = carRef.current;
    if (!route || !vehicle || !car) return;

    const length = route.getTotalLength();
    route.style.strokeDasharray = `${length} ${length}`;

    const place = (progress: number) => {
      const d = progress * length;
      const pt = route.getPointAtLength(d);
      // Heading from a point slightly ahead (or behind, at the very end).
      const a = route.getPointAtLength(Math.max(0, Math.min(length, d - 2)));
      const b = route.getPointAtLength(Math.min(length, Math.max(0, d + 2)));
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      vehicle.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      car.setAttribute("transform", `rotate(${angle.toFixed(1)})`);
      route.style.strokeDashoffset = `${length * (1 - progress)}`;
    };

    const timers: ReturnType<typeof setTimeout>[] = [];
    let raf = 0;
    const next = () => {
      setIndex((i) => (i + 1) % TRIPS.length);
      setPhase("run");
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      place(0.6);
      timers.push(setTimeout(next, 7000));
      return () => timers.forEach(clearTimeout);
    }

    place(0);
    let startedAt: number | null = null;
    const tick = (now: number) => {
      if (startedAt === null) startedAt = now;
      const t = Math.min(1, (now - startedAt) / TRAVEL_MS);
      place(easeInOut(t));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      setPhase("arrived");
      timers.push(setTimeout(() => setPhase("exit"), HOLD_MS));
      timers.push(setTimeout(next, HOLD_MS + FADE_MS));
    };
    // Let the new trip fade in before the vehicle sets off.
    timers.push(setTimeout(() => (raf = requestAnimationFrame(tick)), index === 0 ? 400 : FADE_MS));

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, [index]);

  const arrived = phase !== "run";

  return (
    <>
      <div className={styles.top}>
        <span key={`ref-${index}`} className={`mono ${styles.swap}`}>
          TODAY · {trip.ref}
        </span>
        <span className={styles.status} aria-live="polite">
          <span className={`${styles.dot} ${arrived ? styles.dotArrived : ""}`} aria-hidden="true" />
          {arrived ? `Arrived · ${trip.to.time}` : "In progress"}
        </span>
      </div>

      <svg
        viewBox="0 0 520 340"
        className={styles.map}
        role="img"
        aria-label={`Illustration of trip ${trip.ref} from ${trip.from.name} to ${trip.to.name}`}
      >
        <g key={index} className={`${styles.trip} ${phase === "exit" ? styles.tripExit : ""}`}>
          <path d={trip.lanes} fill="none" stroke="#1E2024" strokeWidth="1" strokeDasharray="2 4" />
          <path d={trip.roads} fill="none" stroke="#26282D" strokeWidth="1.2" strokeLinecap="round" />
          <path d={trip.coast} fill="none" stroke="#34373D" strokeWidth="1.5" />
          <path d={trip.waves} fill="none" stroke="#34373D" strokeWidth="1.2" strokeLinecap="round" />

          {/* Remaining road, then the travelled part drawn over it. */}
          <path d={trip.route} fill="none" stroke="#5E6167" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 7" />
          <path
            ref={routeRef}
            d={trip.route}
            fill="none"
            stroke="#F3F3F0"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="0 10000"
          />

          <circle cx={trip.start[0]} cy={trip.start[1]} r="6" fill="#141517" stroke="#F3F3F0" strokeWidth="2" />
          <circle
            cx={trip.end[0]}
            cy={trip.end[1]}
            r="6"
            fill={arrived ? "#141517" : "#F3F3F0"}
            stroke="#F3F3F0"
            strokeWidth="2"
            className={styles.endPin}
          />

          <text x={trip.from.lx} y={trip.from.ly} textAnchor={trip.from.anchor ?? "start"} className={styles.label}>
            {trip.from.name} · {trip.from.time}
          </text>
          <text
            x={trip.to.lx}
            y={trip.to.ly}
            textAnchor={trip.to.anchor ?? "start"}
            className={`${styles.label} ${arrived ? styles.labelStrong : ""}`}
          >
            {trip.to.name} · drop {trip.to.time}
          </text>

          <g ref={vehicleRef} transform={`translate(${trip.start[0]} ${trip.start[1]})`}>
            <circle r="16" fill="#E8590C" opacity="0.14" className={styles.pulse} />
            {/* Small top-down car, nose pointing along +x; rotated to the road heading. */}
            <g ref={carRef} className={styles.car}>
              <rect x="-10.5" y="-5.5" width="21" height="11" rx="4" fill="#000" opacity="0.4" transform="translate(1.2 1.6)" />
              <rect x="-8" y="-7" width="3.6" height="1.8" rx="0.9" fill="#0B0B0C" />
              <rect x="4" y="-7" width="3.6" height="1.8" rx="0.9" fill="#0B0B0C" />
              <rect x="-8" y="5.2" width="3.6" height="1.8" rx="0.9" fill="#0B0B0C" />
              <rect x="4" y="5.2" width="3.6" height="1.8" rx="0.9" fill="#0B0B0C" />
              <rect x="-10.5" y="-5.5" width="21" height="11" rx="4" fill="#E8590C" />
              <rect x="-7.6" y="-4.2" width="3.4" height="8.4" rx="1.4" fill="#141517" opacity="0.75" />
              <rect x="-3.8" y="-4.4" width="5" height="8.8" rx="1.2" fill="#F08A4B" />
              <rect x="1.6" y="-4.2" width="4.4" height="8.4" rx="1.6" fill="#141517" opacity="0.85" />
              <circle cx="9.6" cy="-3.3" r="0.95" fill="#FFF3D1" />
              <circle cx="9.6" cy="3.3" r="0.95" fill="#FFF3D1" />
            </g>
          </g>
        </g>
      </svg>
    </>
  );
}
