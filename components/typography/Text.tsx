import { ReactNode, CSSProperties } from "react";

interface TextProps {
  children: ReactNode;
  variant?: "body" | "small" | "large";
  className?: string;
  style?: CSSProperties;
  as?: "p" | "span" | "div";
}

export default function Text({
  children,
  variant = "body",
  className = "",
  style = {},
  as = "p",
}: TextProps) {
  const variants = {
    body: {
      // fontSize: "clamp(14px, 1.333vw, 16px)",
      fontSize: "16px",
      fontWeight: 400,
      lineHeight: "150%",
      letterSpacing: "0%",
    },
    small: {
      fontSize: "clamp(12px, 3vw, 14px)",
      fontWeight: 400,
      lineHeight: "150%",
      letterSpacing: "0%",
    },
    large: {
      fontSize: "clamp(18px, 4.5vw, 28px)",
      fontWeight: 400,
      lineHeight: "150%",
      letterSpacing: "0%",
    },
  };

  const Component = as;
  const variantStyles = variants[variant];

  return (
    <Component
      className={`font-mono ${className}`}
      style={{ ...variantStyles, ...style }}
    >
      {children}
    </Component>
  );
}
