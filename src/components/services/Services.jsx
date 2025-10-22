import React from "react";
import useServiceHook from "../../Hooks/useServiceHook";
import ServiceCard from "./ServiceCard";
import ScrollAnimation from "../Scroll/ScrollAnimation";

const Services = ({ service }) => {
  const {service:serviceN} = useServiceHook();

  return (
    <div className="my-3.5">
      {service ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 lg:gap-6 w-11/12 mx-auto items-center">
          {service.map((serv) => {
            return <ScrollAnimation  delay={0.3} ><ServiceCard key={serv.serviceId} service={serv} /></ScrollAnimation>;
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2  gap-2 md:gap-4 lg:gap-6 w-11/12 mx-auto items-center">
          {serviceN.map((serv) => {
            return <ScrollAnimation  delay={0.3} ><ServiceCard key={serv.serviceId} service={serv}/></ScrollAnimation>;
          })}
        </div>
      )}
    </div>
  );
};

export default Services;
