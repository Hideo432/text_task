import { Link } from "react-router-dom";
import { colors } from "../../colors";
import Tarrifs from "../../components/tarrifs/Tarrifs";
import "./homePage.css";
import { useState, type PropsWithChildren } from "react";

import { createPortal } from "react-dom";

interface Props {
  timeLeft: number;
}
export default function HomePage({ timeLeft }: Props) {
  const [isChecked, setIsChecked] = useState(false);
  const [showError, setShowError] = useState(false);
  const [buttonState, setButtonState] = useState(false);
  const [tarrifSelected, setTarrifSelected] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const Modal = ({ children }: PropsWithChildren) => {
    const portalRoot = document.getElementById("portal-root");
    if (!portalRoot) return null;

    return createPortal(
      <div className="absolute top-0 w-full h-screen">
        <div className="modal">{children}</div>
        <div className="modal-overlay"></div>
      </div>,
      portalRoot
    );
  };
  const handleButton = () => {
    if (!isChecked) {
      setShowError(true);
      setButtonState(false);
      setTimeout(() => {
        setShowError(false);
      }, 5000);
    } else if (tarrifSelected === null) {
      setIsOpen(true);
    } else setButtonState(true);
  };
  return (
    <>
      <div className="flex relative lg:gap-[87px] justify-center items-center xl:flex-row lg:items-center lg:justify-center lg:flex md:px-[0px] md:flex flex-col overflow-hidden">
        <div className="relative lg:min-w-[380.73px] lg:min-h-[767px] md:min-w-[124.1px] md:min-h-[250px] w-[99.28px] h-[200px] ">
          <img
            className="w-full relative top-[50px]"
            src="images/man.png"
            alt=""
          />
          <span className="img-span"></span>
        </div>
        <div className="w-full flex flex-col justify-center">
          <div className="lg:w-full pb-[14px] lg:flex lg:justify-center md:flex md:justify-center">
            <Tarrifs
              timeLeft={timeLeft}
              setTarrif={setTarrifSelected}
            ></Tarrifs>
          </div>
          <div className="relative py-[12px] xl:block lg:flex lg:flex-col lg:justify-center items-center md:flex md:flex-col md:justify-center sm:flex sm:flex-col sm:justify-center  ">
            <p
              style={{ lineHeight: "130%" }}
              className="relative mb-[14px] lg:w-[499px] lg:mb-[30px] lg:pl-[52px] lg:pr-[20px] lg:text-[16px] bg-[#2D3233] rounded-[20px] pt-[14px] pl-[40px] pr-[20px] pb-[14px] text-[12px] text-white "
            >
              {" "}
              <span className="absolute lg:top-[17px] lg:left-[30px] md:top-[12px] md:left-[20px] sm:top-[12px] sm:left-[20px] top-[15px] left-[20px] flex justify-center items-center ">
                <img className="w-full  h-full" src="/icons/sign.png" alt="" />
              </span>
              Следуя плану на 3 месяца и более, люди получают в 2 раза лучший
              результат, чем за 1 месяц
            </p>
            <div className="flex gap-[10px] mb-[16px] relative">
              <label className="relative flex items-center cursor-pointer pl-10 select-none">
                <input
                  type="radio"
                  name="answer"
                  value="true"
                  checked={isChecked === true}
                  onChange={() => setIsChecked(true)}
                  className="peer hidden"
                />
                <span
                  className={`absolute left-0 top-1/2 -translate-y-1/2 w-[30px] h-[30px] border-2 
          ${
            showError ? "border-red-500" : "border-gray-400"
          } flex items-center justify-center 
           rounded-sm`}
                >
                  {isChecked && (
                    <img
                      src={"icons/ch.png"}
                      alt="selected"
                      className="w-4 h-4"
                    />
                  )}
                </span>
              </label>

              <p className="text-white ">
                Я согласен с{" "}
                <Link to={"/"} className=" underline">
                  офертой рекуррентных платежей
                </Link>{" "}
                и{" "}
                <Link className="underline" to={"/"}>
                  Политикой конфиденциальности
                </Link>
              </p>
            </div>
            <div>
              <div className="xl:block md:flex md:justify-center sm:flex sm:justify-center   ">
                <button
                  onClick={() => handleButton()}
                  className={` ${
                    buttonState ? "buttonAnimation" : "bg-[#FDB056]"
                  } text-[18px]  lg:w-[352px] md:w-[352px] sm:w-[352px] font-medium w-full h-[55px] rounded-[18px]`}
                >
                  Купить
                </button>
              </div>
              <p className="text-[#9B9B9B] text-[10px] pt-[10px] pb-[21px]">
                Нажимая кнопку «Купить», Пользователь соглашается на разовое
                списание денежных средств для получения пожизненного доступа к
                приложению. Пользователь соглашается, что данные
                кредитной/дебетовой карты будут сохранены для осуществления
                покупок дополнительных услуг сервиса в случае желания
                пользователя.
              </p>
            </div>
          </div>{" "}
        </div>
      </div>{" "}
      <div className="bg-[#232829] w-full">
        <div className="max-w-[1216px] mx-auto xl:mt-[53px] lg:mt-[53px]   flex justify-center items-center lg:h-[231px] pb-[19px] lg:pb-[149px] ">
          <div
            className="w-full border rounded-[20px] p-[12px]"
            style={{ borderColor: colors.light_gray }}
          >
            <div
              style={{ color: colors.green }}
              className="px-[17px] border w-full max-w-[294px] border-solid bg-[#2D3233] rounded-[30px] xl:mx-0 lg:mx-0  mx-auto mb-2"
            >
              <p
                className="py-[9px] text-center font-medium"
                style={{ lineHeight: "120%" }}
              >
                гарантия возврата 30 дней
              </p>
            </div>

            <p className="text-[#DCDCDC]  xl-text-[24px] lg:text-[24px] text-10px  pt-[10px] text-left">
              Мы уверены, что наш план сработает для тебя и ты увидишь видимые
              результаты уже через 4 недели! Мы даже готовы полностью вернуть
              твои деньги в течение 30 дней с момента покупки, если ты не
              получишь видимых результатов.
            </p>
          </div>
        </div>
      </div>
      {isOpen && (
        <Modal>
          <div>Выберите тариф</div>
          <span
            onClick={() => setIsOpen(false)}
            className="absolute w-[30px] h-[30px] bg-red-600 top-[10px] right-[10px]"
          ></span>
        </Modal>
      )}
    </>
  );
}
