interface DressCodeCardProps {
  image: string;
  label: string;
  textColor: string;
  alt: string;
}

export default function DressCodeCard({
  image,
  label,
  textColor,
  alt,
}: DressCodeCardProps) {
  return (
    <div
      className="relative overflow-hidden flex items-end justify-center pb-4"
      style={{
        width: "calc(73px + 12.25vw)",
        height: "calc(99px + 16.75vw)",
        maxWidth: "250px",
        maxHeight: "350px",
        borderRadius: "20px",
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <span
        className="font-sans uppercase"
        style={{
          fontSize: "clamp(11px, 2.75vw, 14px)",
          fontWeight: 400,
          lineHeight: "100%",
          letterSpacing: "0%",
          color: textColor,
        }}
      >
        {label}
      </span>
    </div>
  );
}
