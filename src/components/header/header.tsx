export default function Header() {
  return (
    <header
      style={{ lineHeight: "110%", letterSpacing: "1%" }}
      className="font-bold  xl:text-[40px] xl:mb-[108px] xl:pt-[50px] md:text-[18px] md:text-center pt-[20px] lg:text-[40px]  md:text-[24px] sm:text-[22px]  sm:text-left  text-[22px] text-white"
    >
      Выберите подходящий для себя <span className="text-amber-300">тариф</span>
    </header>
  );
}
