import React from "react";
import useServiceHook from "../../Hooks/useServiceHook";
import ServiceCard from "./ServiceCard";
import ScrollAnimation from "../Scroll/ScrollAnimation";
import { Link } from "react-router";
import { ClimbingBoxLoader } from "react-spinners";

const Services = ({ service }) => {
  const { service: serviceN, loading } = useServiceHook();

  return loading ? (
    <div className="h-[97vh] flex items-center justify-center">
      <ClimbingBoxLoader color="#e74c3c" />
    </div>
  ) : (
    !loading && (
      <>
        <div className="my-3.5">
          {service ? (
            <>
              {" "}
              <h1 className="text-2xl md:text-4xl font-black w-11/12 mx-auto  text-center mb-5 mt-9">
                Our services
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 lg:gap-6 w-11/12 mx-auto items-center">
                {service.map((serv, idx) => {
                  const delay = 0.3 + idx * 0.2;
                  return (
                    <ScrollAnimation delay={delay}>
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
                <ScrollAnimation
                  delay={
                    parseFloat((Math.random() * 1.2 + 0.3).toFixed(2)) + 0.2
                  }
                >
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
                {serviceN.map((serv, idx) => {
                  const delay = 0.3 + idx * 0.2;
                  return (
                    <ScrollAnimation delay={delay}>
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
      </>
    )
  );
};

export default Services;
