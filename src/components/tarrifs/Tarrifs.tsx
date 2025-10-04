import { useEffect, useState } from "react";
import "./tarrifs.css";
import TarrifsItem from "./TarrifsItem";
import type { Item } from "../../types";
import { getTarrifs } from "../../features/getTarrifs";
interface Props {
  setTarrif: (item: string) => void;
  timeLeft: number;
}
export default function Tarrifs({ setTarrif, timeLeft }: Props) {
  const [tarrifs, setTarrifs] = useState<Item[]>([]);
  const [selectedTarrif, setSelectedTarrif] = useState<string>("");

  useEffect(() => {
    const result = async () => {
      try {
        const result = await getTarrifs();
        setTarrifs(result);
      } catch (err: unknown) {
        console.log(err);
      }
    };
    result();
  }, []);
  useEffect(() => {
    console.log(tarrifs);
  }, [tarrifs]);

  useEffect(() => {
    console.log(selectedTarrif);
  }, [selectedTarrif]);

  if (!tarrifs) return <p className="text-white">loading</p>;
  return (
    <div className="flex flex-col xl:flex-col  gap-[14px]  xl:w-[748px] md:w-[748px]">
      <div className="xl:h-[190px]   ">
        <TarrifsItem
          timeLeft={timeLeft}
          setTarrif={setTarrif}
          selected={selectedTarrif}
          setSelected={() => setSelectedTarrif(tarrifs[3].period)}
          {...tarrifs[3]}
        ></TarrifsItem>
      </div>
      <div className="grid xl:grid-cols-3 gap-[14px]">
        <div className="  xl:h-[335px] lg:w-full md:w-full md:h-[131px]  h-[118px] xl:text-center  ">
          <TarrifsItem
            timeLeft={timeLeft}
            setTarrif={setTarrif}
            selected={selectedTarrif}
            setSelected={() => setSelectedTarrif(tarrifs[2].period)}
            {...tarrifs[2]}
          ></TarrifsItem>
        </div>
        <div className=" xl:h-[335px] lg:w-full md:h-[131px]  h-[118px] xl:text-center  ">
          <TarrifsItem
            timeLeft={timeLeft}
            setTarrif={setTarrif}
            selected={selectedTarrif}
            setSelected={() => setSelectedTarrif(tarrifs[1].period)}
            {...tarrifs[1]}
          ></TarrifsItem>
        </div>
        <div className=" sm:grid-cols-1  xl:h-[335px] lg:w-full md:h-[131px]  h-[118px] xl:text-center  ">
          <TarrifsItem
            timeLeft={timeLeft}
            setTarrif={setTarrif}
            selected={selectedTarrif}
            setSelected={() => setSelectedTarrif(tarrifs[0].period)}
            {...tarrifs[0]}
          ></TarrifsItem>
        </div>
      </div>
    </div>
  );
}
