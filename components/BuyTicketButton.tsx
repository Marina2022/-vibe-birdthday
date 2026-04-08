"use client";

type Props = {
  className?: string;
  style?: React.CSSProperties;
};

export default function BuyTicketButton({ className = "", style = {} }: Props) {
  const handleClick = () => {
    window.open("https://for-vibe.ru/product/019c46da-d844-73ad-9609-fc6e87ff8395/019211d6-616c-727b-bffe-39332476946d", "_blank");
  };

  const baseClass =
    "bg-primary text-white font-mono flex items-center justify-center cursor-pointer transition-all duration-300 hover:-translate-y-1 w-full max-w-[390px]";

  const baseStyle: React.CSSProperties = {
    borderRadius: "50px",
    height: "60px",
    fontSize: "clamp(18px, 5vw, 24px)",
    fontWeight: 500,
    lineHeight: "100%",
    letterSpacing: "0%",
    boxShadow: "0px 4px 32px 0px #CB72FF99",
  };

  return (
    <button
      onClick={handleClick}
      className={`${baseClass} ${className}`.trim()}
      style={{ ...baseStyle, ...style }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0px 8px 48px 0px #CB72FFCC";
        e.currentTarget.style.background = "#A85FD2";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0px 4px 32px 0px #CB72FF99";
        e.currentTarget.style.background = "#D387FF";
      }}
    >
      купить билет
    </button>
  );
}
