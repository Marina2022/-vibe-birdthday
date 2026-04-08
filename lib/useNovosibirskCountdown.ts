import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type Period = "beforeApr" | "aprToMay" | "afterMay";

export function useNovosibirskCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [period, setPeriod] = useState<Period>("beforeApr");

  useEffect(() => {
    const targetA = new Date(Date.UTC(2026, 2, 31, 17, 0, 0)); // 2026-04-01 00:00 Novosibirsk
    const targetB = new Date(Date.UTC(2026, 3, 30, 17, 0, 0)); // 2026-05-01 00:00 Novosibirsk

    const calculate = () => {
      const now = new Date();
      let currentPeriod: Period = "afterMay";
      let target: Date | null = null;

      if (now.getTime() < targetA.getTime()) {
        currentPeriod = "beforeApr";
        target = targetA;
      } else if (
        now.getTime() >= targetA.getTime() &&
        now.getTime() < targetB.getTime()
      ) {
        currentPeriod = "aprToMay";
        target = targetB;
      } else {
        currentPeriod = "afterMay";
        target = null;
      }

      setPeriod(currentPeriod);

      if (target) {
        const diff = target.getTime() - now.getTime();
        if (diff > 0) {
          setTimeLeft({
            days: Math.floor(diff / (1000 * 60 * 60 * 24)),
            hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((diff / 1000 / 60) % 60),
            seconds: Math.floor((diff / 1000) % 60),
          });
        } else {
          setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        }
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculate();
    const timer = setInterval(calculate, 1000);
    return () => clearInterval(timer);
  }, []);

  return {
    timeLeft,
    period,
    isBetweenAprAndMay: period === "aprToMay",
    isAfterMay: period === "afterMay",
  };
}

export default useNovosibirskCountdown;
