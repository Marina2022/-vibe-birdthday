import Marquee from "./Marquee";
import BuyTicketButton from "./BuyTicketButton";
import ContentWrapper from "./ContentWrapper";
import Heading from "./typography/Heading";
import Text from "./typography/Text";
import Badge from "./typography/Badge";

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] md:h-[770px] flex flex-col bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <picture>
          <source media="(min-width: 1025px)" srcSet="/images/hero.png" />
          <img
            src="/images/Mhero.png"
            alt="Толпа на мероприятии VIBE"
            className="w-full h-full object-contain object-bottom hero-tablet"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      </div>

      {/* Content */}
      <ContentWrapper className="flex-1 flex flex-col">
        <div className="relative z-10 flex flex-col flex-1 pt-6 md:pt-8">
          {/* Top Bar */}
          <div className="relative flex justify-around md:justify-between items-center gap-2">
            <div className="flex-none text-left font-sans font-normal leading-[100%] text-[18px] md:text-[clamp(14px,3.5vw,24px)]">
              <span className="block md:inline text-primary">6 ИЮНЯ</span>
              <span className="block md:inline text-white md:ml-2">2026</span>
            </div>

            {/* Mobile-only vertical separator between top items */}
            <div className="md:hidden flex items-center">
              <div className="w-[1px] h-[38px] bg-[#D387FF] mx-2" />
            </div>

            <div className="flex-none text-right font-sans font-normal leading-[100%] text-[18px] md:text-[clamp(14px,3.5vw,24px)]">
              <span className="text-primary">ЛОКОМОТИВ АРЕНА</span>
              <span className="block md:inline text-white md:ml-2">
                НОВОСИБИРСК
              </span>
            </div>
          </div>

          {/* Main Hero Content */}
          <div className="flex flex-col items-center text-center py-8 md:py-12 lg:py-16">
            {/* Mobile Badge - only visible on mobile */}
            <Badge className="md:hidden mb-6">главное событие года</Badge>

            <h1
              className="font-sans font-normal uppercase mb-6 text-[36px] md:text-[clamp(36px,12vw,98px)] leading-[100%] tracking-[0%] text-center"
              style={{ fontFamily: "UNCAGE, sans-serif" }}
            >
              <span className="block text-foreground">ДЕНЬ РОЖДЕНИЯ</span>
              <span className="block text-foreground mt-4 flex items-baseline justify-center gap-4 md:gap-8 flex-wrap">
                КОМПАНИИ
                <img
                  src="/logo.svg"
                  alt="VIBE"
                  className="w-[149px] h-[27px] md:h-12 lg:h-20 md:w-auto"
                />
              </span>
            </h1>
          </div>

          {/* Bottom Content */}
          <div className="mt-auto mb-0 md:mb-[80px]">
            <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4">
              {/* Desktop text - hidden on mobile */}
              <Text
                variant="large"
                className="hidden md:block text-muted-foreground text-center md:text-left"
                as="p"
              >
                Главное событие года
              </Text>

              {/* Desktop CTA (hidden on mobile) */}
              <BuyTicketButton className="hidden md:block" />
            </div>
          </div>

          {/* Mobile CTA: pinned to the very bottom of the section */}
          <div className="absolute left-0 right-0 bottom-0 flex justify-center md:hidden px-5 pb-4 z-20">
            <BuyTicketButton className="w-full max-w-[390px]" />
          </div>
        </div>
      </ContentWrapper>

      <div className="hidden md:block absolute bottom-0 left-0 right-0 z-10">
        <Marquee />
      </div>
    </section>
  );
}
