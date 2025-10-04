import { useEffect, useState } from "react";
import { colors } from "../../colors";
import "./timer.css";
interface Timer {
  time: number;
  setTimer: (item: number) => void;
}
export default function Timer({ time, setTimer }: Timer) {
  const [timeLeft, setTimeLeft] = useState(time * 60);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    setTimer(timeLeft);
  }, [timeLeft]);
  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const sec = (seconds % 60).toString().padStart(2, "0");
    return (
      <div className={`flex gap-1 ${timeLeft < 30 ? "timerAnimation" : ""}`}>
        {min} <p className="timer-font"> : </p> {sec}
      </div>
    );
  };
  return (
    <header
      style={{
        backgroundColor: `${colors.dark_green}`,
      }}
      className="text-white text-center flex gap-[8px] xl:h-[103px] h-[74px] xl:text-[40px] text-[28px] flex-col"
    >
      <p className="xl:text-[24px] text-[14px] font-semibold">
        Успейте открыть пробную неделю
      </p>
      <div className="flex gap-[8px] text-center justify-center  ">
        <div className="w-[14px] h-[14px] flex  mt-[15px]">
          <img src="icons/star.png"></img>
        </div>

        <div
          className="font-bold"
          style={{ color: `${timeLeft > 30 ? colors.golden : colors.red}` }}
        >
          {formatTime(timeLeft)}
        </div>

        <div className="w-[14px] h-[14px] flex  items-center mt-[15px]">
          <img src="icons/star.png"></img>
        </div>
      </div>
    </header>
  );
}
