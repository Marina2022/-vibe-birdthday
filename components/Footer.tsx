import ContentWrapper from "./ContentWrapper";
import Heading from "./typography/Heading";
import Text from "./typography/Text";

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: "#000000" }}
      className="py-10 md:py-12 lg:py-16"
    >
      <ContentWrapper>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 md:gap-8">
            {/* Left - Contact */}
            <div className="text-center md:text-left">
              <a
                href="mailto:help@for-vibe.ru"
                className="hover:opacity-80 transition-opacity"
              >
                <Heading
                  variant="h3"
                  style={{
                    fontSize: "clamp(20px, 5vw, 32px)",
                    color: "#FFFFFF",
                  }}
                  as="div"
                >
                  HELP@FOR-VIBE.RU
                </Heading>
              </a>
              <Text
                variant="small"
                className="mt-2"
                style={{
                  fontSize: "clamp(14px, 3.5vw, 16px)",
                  color: "#9D9D9D",
                }}
                as="p"
              >
                Электронная почта
              </Text>
            </div>

            {/* Right - Links */}
            <div className="flex flex-col items-center md:items-end gap-2">
              <a
                href="https://shop.for-vibe.ru/policy"
                className="hover:opacity-80 transition-opacity"
              >
                <Text
                  variant="small"
                  className="text-center md:text-right"
                  style={{
                    fontSize: "clamp(13px, 3.25vw, 16px)",
                    color: "#FFFFFF",
                  }}
                  as="span"
                >
                  Политика конфиденциальности
                </Text>
              </a>
              <a
                href="https://shop.for-vibe.ru/consent"
                className="hover:opacity-80 transition-opacity"
              >
                <Text
                  variant="small"
                  className="text-center md:text-right"
                  style={{
                    fontSize: "clamp(13px, 3.25vw, 16px)",
                    color: "#FFFFFF",
                  }}
                  as="span"
                >
                  Согласие на обработку персональных данных
                </Text>
              </a>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </footer>
  );
}
