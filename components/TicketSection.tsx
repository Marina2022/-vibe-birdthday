"use client";

import BuyTicketButton from "./BuyTicketButton";
import WhiteContainer from "./WhiteContainer";
import Heading from "./typography/Heading";
import Text from "./typography/Text";
import { useNovosibirskCountdown } from "../lib/useNovosibirskCountdown";

export default function TicketSection() {
  // Use shared countdown hook for period flags
  const { period, isBetweenAprAndMay, isAfterMay } = useNovosibirskCountdown();

  // Determine prices for three zones based on period
  let topPrice: string | null = null;
  let middlePrice: string | null = null;
  let bottomPrice: string | null = null;
  let priceValidation: string | null = null;
  let topLineThrough = false;
  let middleLineThrough = false;

  if (!isBetweenAprAndMay && !isAfterMay) {
    topPrice = "11 800 ₽";
    middlePrice = "10 900 ₽";
    bottomPrice = "9 990 ₽";
    priceValidation = "*цена действительна до 01.04";
    topLineThrough = true;
    middleLineThrough = true;
  } else if (isBetweenAprAndMay) {
    topPrice = null;
    middlePrice = "11 800 ₽";
    bottomPrice = "10 900 ₽";
    priceValidation = "*цена действительна до 01.05";
    middleLineThrough = true;
  } else if (isAfterMay) {
    topPrice = null;
    middlePrice = null;
    bottomPrice = "11 800 ₽";
    priceValidation = "*цена окончательна";
  }
  return (
    <WhiteContainer>
      <div
        className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8"
        style={{ paddingTop: "10px", paddingBottom: "10px" }}
      >
        {/* Left - Info */}
        <div className="lg:flex-1 text-center lg:text-left">
          <Heading
            variant="h2"
            className="font-normal uppercase mb-5 lg:mb-8 break-under-400"
            style={{ color: "#000000" }}
            as="h2"
          >
            <span className="whitespace-nowrap lg:whitespace-normal break-under-400">
              <span className="inline lg:block">ДЕНЬ</span>{" "}
              <span className="inline lg:block">
                РОЖДЕНИЯ <span style={{ color: "#D387FF" }}>VIBE</span>
              </span>
            </span>
          </Heading>

          <Text
            variant="body"
            className="mb-4 lg:mb-6"
            style={{ fontWeight: 500, color: "#6E6E6E" }}
            as="p"
          >
            это событие, которое объединяет,
            <br />
            усиливает и масштабирует
          </Text>

          <Text
            variant="small"
            style={{ fontWeight: 500, color: "#AF50E6" }}
            as="p"
          >
            Билеты доступны от статуса партнёр
          </Text>
        </div>

        {/* Right - Price */}
        <div className="text-center lg:text-right">
          <div className="flex flex-col items-center lg:items-center gap-2 mb-6 lg:mb-8">
            {topPrice && (
              <span
                className={`font-sans ${topLineThrough ? "line-through" : ""} text-center`}
                style={{
                  fontSize: "clamp(16px, 4vw, 20px)",
                  fontWeight: 400,
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  color: "#DADADA",
                }}
              >
                {topPrice}
              </span>
            )}

            {middlePrice && (
              <span
                className={`font-sans ${middleLineThrough ? "line-through" : ""} text-center`}
                style={{
                  fontSize: "clamp(24px, 6vw, 30px)",
                  fontWeight: 400,
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  color: middleLineThrough ? "#ABABAB" : "#000",
                }}
              >
                {middlePrice}
              </span>
            )}

            {bottomPrice && (
              <span
                className="font-sans text-center"
                style={{
                  fontSize: "clamp(36px, 9vw, 50px)",
                  fontWeight: 400,
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  color: "#000000",
                }}
              >
                {bottomPrice}
              </span>
            )}
          </div>

          <div className="mb-4 lg:mb-6 flex justify-center lg:justify-end">
            <BuyTicketButton />
          </div>

          <p
            className="font-mono text-center"
            style={{
              fontSize: "clamp(12px, 3vw, 14px)",
              fontWeight: 500,
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#6E6E6E",
            }}
          >
            {priceValidation}
          </p>
        </div>
      </div>
    </WhiteContainer>
  );
}
