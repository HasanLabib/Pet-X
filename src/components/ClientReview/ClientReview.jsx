import React from "react";
import ScrollAnimation from "../Scroll/ScrollAnimation";
import ClientReviewCard from "./ClientReviewCard";
import useClientReviewHook from "../../Hooks/useClientReviewHook";

const ClientReview = () => {
  const { clientReview } = useClientReviewHook();
  return (
    <>
      <h1 className="text-2xl md:text-4xl font-black w-11/12 mx-auto mt-9 text-center mb-5">
         What our clients say

      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-evenly items-center-safe w-11/12 mx-auto gap-4 ">
        {clientReview.map((clReview, idx) => {
          const delay = 0.3 + idx * 0.2;
          return (
            <ScrollAnimation delay={delay}>
              <div key={clReview.serviceId} className="h-full">
                <ClientReviewCard key={clReview.serviceId} clientReview={clReview} />
              </div>
            </ScrollAnimation>
          );
        })}
      </div>
    </>
  );
};

export default ClientReview;
