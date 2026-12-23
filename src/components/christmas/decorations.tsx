import Image from "next/image";

import styles from "@/components/christmas/christmas.module.css";
import { christmasTheme } from "@/config/christmas";
import { cn } from "@/lib/utils";

const ART = "/images/christmas";

/* ---------------------------------------------------------------- Căciulița */

/** Poziții în procente din pătratul logo-ului (logo-v3.png). */
const HATS = {
  letter: { left: "12.6%", top: "10.6%", width: "20%", rotate: "-6deg" },
  children: [
    { left: "4.6%", top: "46.6%", width: "12.5%", rotate: "-4deg" },
    { left: "67.4%", top: "47.4%", width: "12.5%", rotate: "4deg" },
    { left: "78.4%", top: "47.4%", width: "12.5%", rotate: "2deg" },
  ],
} as const;

function SantaHat({ style }: { style: React.CSSProperties }) {
  return (
    <span
      aria-hidden="true"
      style={style}
      className="pointer-events-none absolute block aspect-[100/82]"
    >
      {/* Imaginea are o margine de 5% în jur, pentru puf și umbră. */}
      <Image
        src={`${ART}/hat.webp`}
        alt=""
        width={550}
        height={460}
        sizes="130px"
        className="absolute -left-[5%] -top-[6%] h-auto w-[110%] max-w-none"
      />
    </span>
  );
}

/**
 * Căciulițe peste logo. Părintele trebuie să fie `relative` și pătrat.
 * Pe logo-ul mare primesc căciulă și copiii; pe cel mic ar fi doar niște pete.
 */
export function LogoHats({ withChildren = false }: { withChildren?: boolean }) {
  if (!christmasTheme.enabled) return null;
  return (
    <>
      <SantaHat style={HATS.letter} />
      {withChildren
        ? HATS.children.map((hat) => <SantaHat key={hat.left} style={hat} />)
        : null}
    </>
  );
}

/* ---------------------------------------------------------------- Ghirlande */

/**
 * Ghirlandă care se repetă pe toată lățimea părintelui (`relative`).
 * Implicit: beteală aurie cu becuri. `pine`: brad cu beteală, funde și globuri,
 * pentru marginea meniului.
 */
export function LightGarland({
  pine = false,
  className,
}: {
  pine?: boolean;
  className?: string;
}) {
  if (!christmasTheme.enabled) return null;
  const name = pine ? "garland" : "tinsel";
  const layers = [
    { file: name, animation: undefined },
    { file: `${name}-lights-a`, animation: styles.twinkleA },
    { file: `${name}-lights-b`, animation: styles.twinkleB },
  ];
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 print:hidden",
        pine ? styles.garland : styles.tinsel,
        className,
      )}
    >
      {layers.map((layer) => (
        <div
          key={layer.file}
          className={cn(styles.layer, layer.animation)}
          style={{ backgroundImage: `url(${ART}/${layer.file}.webp)` }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------ Aranjamente pe carduri */

const CLUSTERS = ["a", "b", "c", "d"] as const;

/**
 * Buchet de brad cu fundă și podoabe, prins de colțul din dreapta sus al unui
 * card (`relative`). `seed` alege modelul, ca vecinii să difere. `small`:
 * pentru carduri cu text, iese puțin în afara colțului ca să nu-l acopere.
 */
export function CardOrnament({
  seed = 0,
  small = false,
  className,
}: {
  seed?: string | number;
  small?: boolean;
  className?: string;
}) {
  if (!christmasTheme.enabled) return null;
  const hash =
    typeof seed === "number"
      ? seed
      : Array.from(seed).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return (
    <Image
      src={`${ART}/cluster-${CLUSTERS[hash % CLUSTERS.length] ?? "a"}.webp`}
      alt=""
      aria-hidden="true"
      width={360}
      height={360}
      sizes="120px"
      className={cn(
        "pointer-events-none absolute z-10 h-auto max-w-none",
        styles.sway,
        small ? "-right-4 -top-5 w-[84px]" : "-top-1 right-0 w-[112px]",
        className,
      )}
    />
  );
}

/* ----------------------------------------------------------- Colț și cadouri */

/**
 * Crengi bogate cu fundă, beteală și globuri, pentru un colț de sus.
 * `compact`: mai mici, pentru rama caruselului, ca să nu acopere logo-ul.
 */
export function FirCorner({
  side = "left",
  compact = false,
  className,
}: {
  side?: "left" | "right";
  compact?: boolean;
  className?: string;
}) {
  if (!christmasTheme.enabled) return null;
  return (
    <Image
      src={`${ART}/corner.webp`}
      alt=""
      aria-hidden="true"
      width={800}
      height={800}
      sizes="260px"
      className={cn(
        "pointer-events-none absolute top-0 h-auto max-w-none",
        compact ? "w-[104px] sm:w-[190px]" : "w-[200px] lg:w-[250px]",
        side === "left" ? "left-0" : "right-0 -scale-x-100",
        className,
      )}
    />
  );
}

/** Grămadă de cadouri. Poziția și lățimea vin din `className`. */
export function Gifts({ className }: { className?: string }) {
  if (!christmasTheme.enabled) return null;
  return (
    <Image
      src={`${ART}/gifts.webp`}
      alt=""
      aria-hidden="true"
      width={760}
      height={500}
      sizes="320px"
      className={cn("pointer-events-none h-auto max-w-none", className)}
    />
  );
}

/* ------------------------------------------------------------------- Footer */

/** Zăpadă așezată pe marginea de sus a footerului (`relative`). */
export function SnowDrift() {
  if (!christmasTheme.enabled) return null;
  return (
    <svg
      aria-hidden="true"
      height="30"
      className="pointer-events-none absolute inset-x-0 top-0 w-full"
    >
      <defs>
        <pattern
          id="christmas-snow"
          width="420"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0H420V12C396 12 390 24 362 24 336 24 332 13 308 14 280 15 276 29 244 28 214 27 212 14 186 14 160 14 158 23 132 23 104 23 102 11 74 13 48 15 40 24 24 21 12 19 10 12 0 12Z"
            fill="#DCE6EA"
          />
          <path
            d="M0 0H420V8C396 8 390 20 362 20 336 20 332 9 308 10 280 11 276 25 244 24 214 23 212 10 186 10 160 10 158 19 132 19 104 19 102 7 74 9 48 11 40 20 24 17 12 15 10 8 0 8Z"
            fill="#FFFFFF"
          />
        </pattern>
      </defs>
      <rect width="100%" height="30" fill="url(#christmas-snow)" />
    </svg>
  );
}

/** Sătucul ninsorii, cu bradul împodobit, la baza footerului. */
export function WinterVillage() {
  if (!christmasTheme.enabled) return null;
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none print:hidden", styles.village)}
      style={{ backgroundImage: `url(${ART}/footer-scene.webp)` }}
    />
  );
}
