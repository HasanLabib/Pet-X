import React from "react";
import useWinterTipsHook from "../../Hooks/useWinterTipsHook";
import WinterTipsCard from "./WinterTipsCard";
import ScrollAnimation from "../Scroll/ScrollAnimation";

const WinterTps = () => {
  const { winterTips } = useWinterTipsHook();
  return (
    <>
      <h1 className="text-2xl md:text-4xl font-black w-11/12 mx-auto mt-9 text-center mb-5">
        Winter tips for your pet
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-evenly items-center-safe w-11/12 mx-auto gap-4 ">
        {winterTips.map((tips, idx) => {
          const delay = 0.3 + idx * 0.2;
          return (
            <ScrollAnimation delay={delay}>
              <div key={tips.serviceId} className=" w-full h-full">
                <WinterTipsCard key={tips.serviceId} winterTips={tips} />
              </div>
            </ScrollAnimation>
          );
        })}
      </div>
    </>
  );
};

export default WinterTps;
