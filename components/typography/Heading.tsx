import { ReactNode, CSSProperties } from "react";

interface HeadingProps {
  children: ReactNode;
  variant?: "h1" | "h2" | "h3";
  className?: string;
  style?: CSSProperties;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export default function Heading({
  children,
  variant = "h2",
  className = "",
  style = {},
  as,
}: HeadingProps) {
  const variants = {
    h1: {
      fontSize: "clamp(36px, 12vw, 98px)",
      fontWeight: 400,
      lineHeight: "100%",
      letterSpacing: "0%",
    },
    h2: {
      fontSize: "clamp(32px, 8vw, 50px)",
      fontWeight: 400,
      lineHeight: "100%",
      letterSpacing: "0%",
    },
    h3: {
      fontSize: "clamp(14px, 3.5vw, 24px)",
      fontWeight: 400,
      lineHeight: "100%",
      letterSpacing: "0%",
    },
  };

  const Component = as || (variant as keyof JSX.IntrinsicElements);
  const variantStyles = variants[variant];

  return (
    <Component
      className={`font-sans ${className}`}
      style={{ ...variantStyles, ...style }}
    >
      {children}
    </Component>
  );
}
