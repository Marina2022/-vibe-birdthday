import BuyTicketButton from "./BuyTicketButton";
import ContentWrapper from "./ContentWrapper";
import Heading from "./typography/Heading";
import Text from "./typography/Text";

const reasons = [
  "День рождения — точка роста, которая поможет закрыть новые квалификации",
  "Сосредоточение сильной энергетики взращивает новых лидеров — вы будете следующими",
  "Вдохновение для вас и команды — место принятия решения",
  "Обучение, обмен опытом, инструменты для вас, которые так необходимы для взрывных стартов и покорения вершин",
  "Эмоциональная перезагрузка помноженная на 100",
  "Поиск стратегий, постановка целей и формирование жгучего желания реализоваться",
  "Командный рост и включение в работу на потоке позитивной энергии",
];

// const mobileReasons = [
//   <>
//     День рождения — точка роста, которая поможет
//     <br />
//     закрыть новые квалификации
//   </>,
//   <>
//     Сосредоточение сильной энергетики взращивает
//     <br />
//     новых лидеров — вы будете следующими
//   </>,
//   <>
//     Вдохновение для вас и команды — место
//     <br />
//     принятия решения
//   </>,
//   <>
//     Обучение, обмен опытом, инструменты для вас,
//     <br />
//     которые так необходимы для взрывных стартов и покорения вершин
//   </>,
//   <>Эмоциональная перезагрузка помноженная на 100</>,
//   <>
//     Поиск стратегий, постановка целей
//     <br />
//     и формирование жгучего желания реализоваться
//   </>,
//   <>
//     Командный рост и включение в работу на потоке
//     <br />
//     позитивной энергии
//   </>,
// ];

export default function WhySection() {
  return (
    <section className="bg-background pt-5 md:pt-8 pb-16 md:pb-24">
      <ContentWrapper>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:justify-between gap-8 md:gap-12 text-left">
            {/* Left - Heading */}
            <div className="lg:w-auto flex flex-col justify-between gap-8">
              <Heading
                variant="h2"
                className="font-normal uppercase tracking-normal text-foreground"
                as="h2"
              >
                ПОЧЕМУ ЭТО
                <br />
                <span style={{ whiteSpace: "nowrap" }}>
                  СОБЫТИЕ <span style={{ color: "#D387FF" }}>НЕЛЬЗЯ</span>
                </span>
                <br />
                ПРОПУСТИТЬ?
              </Heading>

              {/* Desktop / lg+ button (hidden on mobile) */}
              <div className="hidden lg:block">
                <BuyTicketButton />
              </div>
            </div>

            {/* Right - Reasons */}
            <div lang="ru">
              {reasons.map((reason, index) => (
                <div key={index}>
                  <Text
                    variant="body"
                    className="text-foreground reasons-text"
                    as="div"
                    style={{
                      maxWidth: "536px",
                    }}
                  >
                    {/* <span className="only-mobile">{mobileReasons[index]}</span> */}
                    {/* <span className="only-desktop">{reason}</span> */}
                    <span>{reason}</span>
                  </Text>
                  {index < reasons.length - 1 && (
                    <div
                      style={{
                        width: "536px",
                        maxWidth: "100%",
                        borderBottom: "1px solid #D387FF",
                        margin: "24px 0",
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </ContentWrapper>
      {/* Mobile-only button placed at bottom of section */}
      <div className="lg:hidden px-5 pb-0 pt-14 flex justify-center">
        <BuyTicketButton className="w-full max-w-[390px]" />
      </div>
    </section>
  );
}
