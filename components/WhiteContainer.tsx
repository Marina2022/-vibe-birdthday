import { ReactNode } from "react";
import ContentWrapper from "./ContentWrapper";

interface WhiteContainerProps {
  children: ReactNode;
}

export default function WhiteContainer({ children }: WhiteContainerProps) {
  return (
    <section className="bg-background pb-8 md:pb-12">
      <div
        className="rounded-[20px] py-6 md:py-10 lg:py-12"
        style={{
          background:
            "radial-gradient(106.45% 66.36% at 67.67% 32.59%, #FFFFFF 0%, #D8D8D8 100%)",
        }}
      >
        <ContentWrapper>
          <div className="max-w-7xl mx-auto">{children}</div>
        </ContentWrapper>
      </div>
    </section>
  );
}
