import ContentWrapper from "./ContentWrapper";
import DressCodeCard from "./DressCodeCard";
import Heading from "./typography/Heading";
import Text from "./typography/Text";

const dressOptions = [
  {
    image: "/images/white.png",
    label: "основной",
    alt: "Белый дресс-код",
    textColor: "#000000",
  },
  {
    image: "/images/black.png",
    label: "дополнительный",
    alt: "Чёрный дресс-код",
    textColor: "#FFFFFF",
  },
  {
    image: "/images/purple.png",
    label: "дополнительный",
    alt: "Фиолетовый дресс-код",
    textColor: "#000000",
  },
];

export default function DressCodeSection() {
  return (
    <section className="bg-background py-12 md:py-16 lg:py-24">
      <ContentWrapper>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col-reverse lg:flex-row gap-6 lg:gap-16 lg:items-start">
            {/* Images */}
            <div className="lg:flex-1">
              <div className="flex justify-between" style={{ gap: "20px" }}>
                {dressOptions.map((option, index) => (
                  <DressCodeCard
                    key={index}
                    image={option.image}
                    label={option.label}
                    textColor={option.textColor}
                    alt={option.alt}
                  />
                ))}
              </div>
            </div>

            {/* Text */}
            <div className="lg:flex-1 text-center lg:text-right">
              <Heading
                variant="h2"
                className="font-normal uppercase mb-4 lg:mb-6 text-center lg:text-right"
                style={{ color: "#FFFFFF" }}
                as="h2"
              >
                ДРЕСС-КОД
              </Heading>

              <Text
                variant="small"
                className="text-center lg:text-right"
                style={{
                  fontSize: "clamp(14px, 3.5vw, 16px)",
                  color: "#C6C6C6",
                }}
                as="p"
              >
                Основной цвет дня рождения — белый
                <br />
                Дополнительный — черный и фиалковый
              </Text>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
