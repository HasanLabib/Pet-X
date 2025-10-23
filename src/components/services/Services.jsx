import React from "react";
import useServiceHook from "../../Hooks/useServiceHook";
import ServiceCard from "./ServiceCard";
import ScrollAnimation from "../Scroll/ScrollAnimation";
import { Link } from "react-router";

const Services = ({ service }) => {
  const { service: serviceN } = useServiceHook();

  return (
    <div className="my-3.5">
      {service ? (
        <>
          {" "}
          <h1 className="text-2xl md:text-4xl font-Bold w-11/12 mx-auto  text-center mb-5">
            Our services
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 lg:gap-6 w-11/12 mx-auto items-center">
            {service.map((serv) => {
              return (
                <ScrollAnimation delay={0.3}>
                  <div key={serv.serviceId}>
                    <Link to={`/services/${serv.serviceId}`}>
                      <ServiceCard service={serv} />
                    </Link>
                  </div>
                </ScrollAnimation>
              );
            })}
          </div>
          <div className="w-11/12 mx-auto flex justify-center-safe mt-5">
            <ScrollAnimation delay={0.3}>
              <Link
                to={`/services`}
                className="  text-center btn btn-neutral bg-amber-600 w-fit"
              >
                View More
              </Link>
            </ScrollAnimation>
          </div>
        </>
      ) : (
        <>
          <h1 className="text-2xl md:text-4xl font-Bold text-center mb-5">
            Our services
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2  gap-2 md:gap-4 lg:gap-6 w-11/12 mx-auto items-center">
            {serviceN.map((serv) => {
              return (
                <ScrollAnimation delay={0.3}>
                  <div key={serv.serviceId}>
                    <Link to={`/services/${serv.serviceId}`}>
                      <ServiceCard service={serv} />
                    </Link>
                  </div>
                </ScrollAnimation>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default Services;
