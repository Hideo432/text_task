import { colors } from "../../colors";
import { type Item } from "../../types";
interface Props extends Item {
  setSelected: (item: string) => void;
  selected: string;
  timeLeft: number;
  setTarrif: (item: string) => void;
}
export default function TarrifsItem({
  period,
  price,
  full_price,
  is_best,
  text,
  setSelected,
  selected,
  setTarrif,
  timeLeft,
}: Props) {
  return (
    <div
      style={{
        borderColor: `${
          selected === period
            ? colors.green
            : is_best
            ? colors.golden
            : colors.light_gray
        }
         `,
      }}
      onClick={() => {
        setSelected(period);
        setTarrif(period);
      }}
      className={` border-[2px]  transition duration-500   p-[18px] cursor-pointer ${
        period == "Навсегда" ? "xl:flex-row" : "xl:flex-col  "
      } h-full   flex gap-[30px] relative rounded-[30px] bg-[#313637] `}
    >
      <span
        style={{ borderRadius: "0px 0px 8px 8px" }}
        className="absolute bg-[#FD5656] xl:w-[69px] xl:h-[39px] md:w-[69px] md:h-[39px]  sm:w-[69px] sm:h-[39px] w-[42px] h-[23px] text-center xl:text-[22px]   top-0 text-[13px] xl:left-[51px]  right-[60px] text-white"
      >
        -20%
      </span>
      {is_best ? (
        <p
          style={{ color: `${colors.golden}` }}
          className={`absolute top-[4px] right-[11px] text-white xl:right-[19px] lg:right-[11px] lg:top-[4px] xl:text-[22px]  lg:text-[22px] text-16px`}
        >
          хит!
        </p>
      ) : null}

      <div
        className={`flex justify-center text-right flex-1 flex-col  text-white       `}
      >
        <p
          className={` text-left text-[16px] relative ${
            is_best ? "" : "xl:mt-[40px]"
          }   xl:text-center xl:text-[26px] lg:text-left lg:text-[26px] md:text-left md:text-[26px]  sm:text-left sm:text-[26px]  `}
        >
          {period}
        </p>
        <div className="relative inline-block xl:text-center  lg:text-left text-left">
          {timeLeft > 0 && (
            <div className="relative inline-block">
              <p
                style={{
                  color: is_best ? colors.golden : "",
                }}
                className="xl:text-[50px] lg:text-[34px] md:text-[30px] sm:text-[30px] text-[30px] font-semibold"
              >
                {price} ₽
              </p>

              <p
                className="absolute right-0  xl:bottom-[-15px] lg:bottom-[-10px] xl:text-[20px] text-[14px] line-through"
                style={{
                  color: "#919191",
                }}
              >
                {full_price} ₽
              </p>
            </div>
          )}

          {timeLeft <= 0 && (
            <p className="relative xl:text-[50px] lg:text-[34px] md:text-[34px] sm:text-[34px] text-[30px] font-semibold text-white">
              <span className="relative inline-block priceAnimation">
                {full_price} ₽
              </span>
            </p>
          )}
        </div>
      </div>
      <div className="text-white flex-1 text-left flex items-center relative  ">
        <span>{text}</span>
      </div>
    </div>
  );
}
