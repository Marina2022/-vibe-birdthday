"use client";

import { useNovosibirskCountdown } from "../lib/useNovosibirskCountdown";
import ContentWrapper from "./ContentWrapper";
import Heading from "./typography/Heading";
import Text from "./typography/Text";

export default function CountdownSection() {
  const { timeLeft } = useNovosibirskCountdown();

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  return (
    <section className="bg-background py-16 md:py-24">
      <ContentWrapper>
        <div className="bg-[#272727] rounded-[20px] py-8 md:py-12 text-center px-2">
          <Heading
            variant="h2"
            className="text-white uppercase tracking-wider mb-6 md:mb-8 px-2"
            style={{ fontSize: "clamp(24px, 6vw, 50px)" }}
            as="h2"
          >
            ДО ПОВЫШЕНИЯ ЦЕНЫ ОСТАЛОСЬ
          </Heading>

          <div className="flex justify-center items-start gap-2 md:gap-4 lg:gap-6 flex-wrap">
            <div
              className="flex flex-col items-center"
              style={{ minWidth: "clamp(60px, 15vw, 140px)" }}
            >
              <span
                className="font-sans font-normal text-[#D387FF] tabular-nums"
                style={{
                  fontSize: "clamp(40px, 10vw, 80px)",
                  lineHeight: "100%",
                }}
              >
                {formatNumber(timeLeft.days)}
              </span>
              <span
                className="text-white font-mono font-normal tracking-normal mt-1 md:mt-2"
                style={{
                  fontSize: "clamp(12px, 3vw, 20px)",
                  lineHeight: "100%",
                }}
              >
                дней
              </span>
            </div>

            <span
              className="font-sans font-normal text-[#D387FF]"
              style={{
                fontSize: "clamp(40px, 10vw, 80px)",
                lineHeight: "100%",
              }}
            >
              :
            </span>

            <div
              className="flex flex-col items-center"
              style={{ minWidth: "clamp(60px, 15vw, 140px)" }}
            >
              <span
                className="font-sans font-normal text-[#D387FF] tabular-nums"
                style={{
                  fontSize: "clamp(40px, 10vw, 80px)",
                  lineHeight: "100%",
                }}
              >
                {formatNumber(timeLeft.hours)}
              </span>
              <span
                className="text-white font-mono font-normal tracking-normal mt-1 md:mt-2"
                style={{
                  fontSize: "clamp(12px, 3vw, 20px)",
                  lineHeight: "100%",
                }}
              >
                часов
              </span>
            </div>

            <span
              className="font-sans font-normal text-[#D387FF]"
              style={{
                fontSize: "clamp(40px, 10vw, 80px)",
                lineHeight: "100%",
              }}
            >
              :
            </span>

            <div
              className="flex flex-col items-center"
              style={{ minWidth: "clamp(60px, 15vw, 140px)" }}
            >
              <span
                className="font-sans font-normal text-[#D387FF] tabular-nums"
                style={{
                  fontSize: "clamp(40px, 10vw, 80px)",
                  lineHeight: "100%",
                }}
              >
                {formatNumber(timeLeft.minutes)}
              </span>
              <span
                className="text-white font-mono font-normal tracking-normal mt-1 md:mt-2"
                style={{
                  fontSize: "clamp(12px, 3vw, 20px)",
                  lineHeight: "100%",
                }}
              >
                минут
              </span>
            </div>

            <span
              className="font-sans font-normal text-[#D387FF]"
              style={{
                fontSize: "clamp(40px, 10vw, 80px)",
                lineHeight: "100%",
              }}
            >
              :
            </span>

            <div
              className="flex flex-col items-center"
              style={{ minWidth: "clamp(60px, 15vw, 140px)" }}
            >
              <span
                className="font-sans font-normal text-[#D387FF] tabular-nums"
                style={{
                  fontSize: "clamp(40px, 10vw, 80px)",
                  lineHeight: "100%",
                }}
              >
                {formatNumber(timeLeft.seconds)}
              </span>
              <span
                className="text-white font-mono font-normal tracking-normal mt-1 md:mt-2"
                style={{
                  fontSize: "clamp(12px, 3vw, 20px)",
                  lineHeight: "100%",
                }}
              >
                секунд
              </span>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
