import { ReactNode } from "react";

interface ContentWrapperProps {
  children: ReactNode;
  className?: string;
}

export default function ContentWrapper({
  children,
  className = "",
}: ContentWrapperProps) {
  return (
    <div
      className={`text-center lg:text-left ${className}`.trim()}
      style={{
        paddingLeft: "clamp(16px, 4vw, 44px)",
        paddingRight: "clamp(16px, 4vw, 44px)",
      }}
    >
      {children}
    </div>
  );
}
