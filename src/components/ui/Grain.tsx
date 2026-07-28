/**
 * Page-wide film grain. An inline SVG turbulence tile rather than an image
 * request — it costs nothing and stops the large flat fields from banding.
 *
 * Blend mode and strength are themed: soft-light at 16% over black, multiply
 * at 5.5% over bone. Soft-light on a light page lifts it into milkiness
 * instead of texturing it.
 */
export default function Grain() {
  return (
    <div
      aria-hidden
      className="grain pointer-events-none fixed inset-0 z-[70]"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.42'/%3E%3C/svg%3E\")",
      }}
    />
  );
}
