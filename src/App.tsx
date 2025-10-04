import { useState } from "react";
import "./App.css";
import Header from "./components/header/header";
import Timer from "./components/timer/Timer";

import HomePage from "./pages/homePage/HomePage";

function App() {
  const [timer, setTimer] = useState(1);
  return (
    <>
      <Timer setTimer={setTimer} time={timer}></Timer>
      <section className="max-w-[1920px]  lg:px-0 md:px-0 sm:px-0 px-[16px] bg-[#232829] ">
        <div className="wrapper relative mx-auto   max-w-[1256px]">
          <Header></Header>
          <HomePage timeLeft={timer}></HomePage>
        </div>
      </section>
    </>
  );
}

export default App;
