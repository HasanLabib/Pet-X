import React from "react";
import useExpertHook from "../../Hooks/useExpertHook";
import MeetExpertCard from "./MeetExpertCard";
import ScrollAnimation from '../Scroll/ScrollAnimation';

const MeetOurExpert = () => {
  const { expert } = useExpertHook();
  return (
    <>
    <h1 className="text-2xl md:text-4xl font-black w-11/12 mx-auto mt-9 text-center mb-5">
            Meet Our Expert Vet Team
          </h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-evenly items-center-safe w-11/12 mx-auto gap-4 ">
      {expert.map((expt,idx) => {
        const delay = 0.3 + idx * 0.2;
        return (
          <ScrollAnimation delay={delay}>
            <div key={expt.serviceId} className="h-full">
              <MeetExpertCard key={expt.serviceId} expert={expt} />
            </div>
          </ScrollAnimation>
        );
      })}
    </div></>
  );
};

export default MeetOurExpert;
