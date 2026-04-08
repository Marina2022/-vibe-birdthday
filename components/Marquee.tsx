export default function Marquee() {
  const MarqueeContent = () => (
    <>
      {[...Array(10)].map((_, i) => (
        <div key={i} className="flex items-center">
          <span
            className="text-primary-foreground font-sans uppercase mx-4 md:mx-8 text-center"
            style={{
              fontSize: "clamp(16px, 4vw, 28px)",
              fontWeight: 400,
              lineHeight: "100%",
              letterSpacing: "0%",
            }}
          >
            ВРЕМЯ ПЕРВЫХ
          </span>
          <span
            className="text-primary-foreground font-sans"
            style={{
              fontSize: "clamp(16px, 4vw, 28px)",
              fontWeight: 400,
              lineHeight: "100%",
            }}
          >
            —
          </span>
        </div>
      ))}
    </>
  );

  return (
    <div
      className="relative z-10 py-3 overflow-hidden"
      style={{
        background:
          "radial-gradient(40.34% 463.73% at 50% 50%, #D387FF 0%, #E1ACFF 100%)",
      }}
    >
      <div className="animate-marquee whitespace-nowrap flex">
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </div>
  );
}
