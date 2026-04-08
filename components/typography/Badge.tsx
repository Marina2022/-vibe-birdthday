import { ReactNode, CSSProperties } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export default function Badge({
  children,
  className = "",
  style = {},
}: BadgeProps) {
  return (
    <div
      className={`inline-block ${className}`}
      style={{
        borderRadius: "52px",
        border: "1px solid #D387FF",
        padding: "8px 24px",
        ...style,
      }}
    >
      <span
        className="font-mono text-foreground"
        style={{
          fontSize: "20px",
          fontWeight: 500,
          lineHeight: "100%",
          letterSpacing: "0%",
        }}
      >
        {children}
      </span>
    </div>
  );
}
