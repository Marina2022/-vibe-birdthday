import WhiteContainer from "./WhiteContainer";
import Heading from "./typography/Heading";
import Text from "./typography/Text";

const agendaItems = [
  "Церемония признания от Ambassador Pro",
  "Мощный поток смыслов",
  "Выступление лидеров ",
  "Маркетинг план 2.0",
  "Новые бонусы, новые премии, новые продукты",
  "Море топового контента",
  "Фантастическое шоу",
];

export default function AgendaSection() {
  return (
    <>
      {/* Mobile full-width background image (appears first on mobile) */}
      <div className="lg:hidden w-screen relative left-1/2 -translate-x-1/2 overflow-hidden -mb-6">
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src="/images/agenda.jpg"
            alt="Спикер на сцене"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <WhiteContainer>
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12 md:pt-2">
          {/* Left Content */}
          <div className="lg:flex-[0.85]">
            {/* Badge */}
            <div
              className="inline-block rounded-[48px] mb-5 lg:mb-6 mt-5 lg:mt-0"
              style={{
                border: "2px solid #D387FF",
                padding: "8px 20px",
              }}
            >
              <Text
                variant="body"
                className="text-center"
                style={{
                  color: "#7F7F7F",
                  fontWeight: 500,
                  display: "inline-block",
                }}
                as="span"
              >
                что вас ждет
              </Text>
            </div>

            {/* Heading */}
            <Heading
              variant="h2"
              className="font-normal uppercase tracking-normal mb-6 lg:mb-8"
              style={{ fontSize: "clamp(28px, 7vw, 50px)" }}
              as="h2"
            >
              <span style={{ color: "#000", whiteSpace: "nowrap" }}>
                1 ДЕНЬ — 1 МОЩНЫЙ
              </span>
              <br />
              <span style={{ color: "#D387FF" }}>ЗАРЯД ЭНЕРГИИ</span>
            </Heading>

            {/* List */}
            <ul className="space-y-3 lg:space-y-4 text-left">
              {agendaItems.map((item, index) => (
                <li key={index} className="flex items-start gap-2 lg:gap-3">
                  <img
                    src="/images/4star.svg"
                    alt="star"
                    className="flex-shrink-0 mt-0.5"
                    width="20"
                    height="20"
                  />
                  <Text
                    variant="body"
                    style={{ fontWeight: 500, color: "#000" }}
                    as="span"
                  >
                    {item}
                  </Text>
                </li>
              ))}
            </ul>

            {/* Overlay Button (mobile: part of Left, shown at bottom of section) */}
            <div className="mt-6 lg:hidden">
              <div className="bg-primary/90 backdrop-blur-sm rounded-[20px] px-4 md:px-6 py-4 md:py-6 flex items-center justify-center">
                <span
                  className="font-sans font-normal uppercase text-primary-foreground text-center"
                  style={{
                    fontSize: "clamp(14px, 3.5vw, 20px)",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                  }}
                >
                  <span style={{ whiteSpace: "nowrap" }}>
                    СОБЫТИЕ, НА КОТОРОМ НАЧИНАЕТСЯ
                  </span>
                  <br />
                  ВАШ СЛЕДУЮЩИЙ УРОВЕНЬ
                </span>
              </div>
            </div>
          </div>

          {/* Right Image (desktop only) */}
          <div className="lg:flex-[1.15] relative hidden lg:block">
            <div
              className="relative rounded-2xl overflow-hidden lg:h-[500px]"
              style={{
                backgroundImage: "url('/images/agenda.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              {/* Overlay Button (desktop only) */}
              <div className="absolute bottom-4 left-4 right-4 hidden lg:block">
                <div className="bg-primary/90 backdrop-blur-sm rounded-[20px] px-4 md:px-6 py-4 md:py-6 flex items-center justify-center">
                  <span
                    className="font-sans font-normal uppercase text-primary-foreground text-center"
                    style={{
                      fontSize: "clamp(14px, 3.5vw, 20px)",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                    }}
                  >
                    <span style={{ whiteSpace: "nowrap" }}>
                      СОБЫТИЕ, НА КОТОРОМ НАЧИНАЕТСЯ
                    </span>
                    <br />
                    ВАШ СЛЕДУЮЩИЙ УРОВЕНЬ
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </WhiteContainer>
    </>
  );
}
