import Image from "next/image";
import ContentWrapper from "./ContentWrapper";
import Heading from "./typography/Heading";
import Text from "./typography/Text";
import Marquee from "./Marquee";

const benefits = [
  {
    text: "Откроет перед вами стратегию развития компании",
  },
  {
    text: "Поможет понять суть компании и её идеологию",
  },
  {
    text: "Создаст новые партнёрства и коллаборации",
  },
  {
    text: "Станет феерией продуктовой концепции",
  },
  {
    text: "Выделит вас среди всех остальных — это ваш звёздный час",
  },
];

export default function ValueSection() {
  return (
    <section className="bg-background pt-0 md:pt-4 pb-0 md:pb-24">
      <ContentWrapper>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-start gap-8">
            {/* Left - Heading */}
            <div className="md:max-w-[48%] text-left">
              <Heading
                variant="h2"
                className="font-normal uppercase tracking-normal text-foreground"
                style={{ fontSize: "clamp(28px, 7vw, 50px)" }}
                as="h2"
              >
                ЭТО БОЛЬШЕ,
                <br />
                ЧЕМ ПРАЗДНИК —
                <br />
                <span style={{ color: "#D387FF", whiteSpace: "nowrap" }}>
                  ЭТО ДЕНЬ, КОТОРЫЙ:
                </span>
              </Heading>
            </div>

            {/* Right - Benefits */}
            <div className="md:max-w-[45%] space-y-4 md:space-y-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 md:gap-4 justify-start text-left w-full"
                >
                  <Image
                    src="/images/4star.svg"
                    alt="star"
                    width={24}
                    height={24}
                    className="flex-shrink-0"
                  />
                  <Text
                    variant="body"
                    className="text-white value-benefit-text text-left"
                    as="span"
                  >
                    {benefit.text}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ContentWrapper>
      {/* Mobile-only Marquee at end of section (40px gap from content) */}
      <div className="mt-10 lg:hidden">
        <Marquee />
      </div>
    </section>
  );
}
