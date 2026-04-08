import Marquee from "./Marquee";

export default function StageSection() {
  return (
    <>
      <Marquee />

      {/* Stage Photo */}
      <section className="relative">
        {/* Mobile image: show full image (no crop) */}
        <div className="relative block lg:hidden">
          <img
            src="/images/Mstage.png"
            alt="Сцена мероприятия VIBE (мобильная)"
            className="w-full h-auto object-contain"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Desktop / large image (keeps aspect and cover behavior) */}
        <div className="hidden lg:block">
          <div className="aspect-[21/9] relative">
            <img
              src="/images/stage.png"
              alt="Сцена мероприятия VIBE"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
        </div>
      </section>
    </>
  );
}
