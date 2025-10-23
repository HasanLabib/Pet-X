import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import useServiceHook from "../../Hooks/useServiceHook";

const ServiceDetails = () => {
  const { id } = useParams();

  const { service } = useServiceHook();
  //console.log(service)
  const [loading, setLoading] = useState(true);
  const [serviceDetails, setServiceDetails] = useState(null);
  useEffect(() => {
    const fetchService = () => {
      try {
        setLoading(true);
        const requiredService = service.filter((ser) => ser.serviceId == id);
        setServiceDetails(requiredService[0]);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [id, service]);
  console.log(serviceDetails);

  return (
    <>
      {!loading && serviceDetails && (
        <>
          <div className="flex flex-col md:flex-row gap-8 mt-10 justify-center items-center-safe md:justify-start w-11/12 mx-auto">
            <figure className="flex-1">
              <img
                src={serviceDetails.image}
                alt=""
                className=" object-contain"
              />
            </figure>
            <div className="flex-1">
              <h1 className="text-2xl md:text-4xl font-bold">
                {serviceDetails.serviceName}
              </h1>
              <p className="text-[14px] ">
                Category: {serviceDetails.category}
              </p>
              <p className="text-[14px] md:text-lg">
                {serviceDetails.description}
              </p>
              <div className="mt-4 text-xs md:text-xl">
                <span className="font-semibold text-[#627382]">Service Provider: </span>{" "}
                <span className="bg-gradient-to-br from-[#e38c2e] to-[#f2d862] bg-clip-text text-transparent font-semibold">
                  {serviceDetails.providerName}
                </span>
              </div>
              <div className="mt-4 text-xs md:text-xl">
                <span className="font-semibold text-[#627382]">Email: </span>{" "}
                <span className="bg-gradient-to-br from-[#e38c2e] to-[#f2d862] bg-clip-text text-transparent font-semibold">
                  {serviceDetails.providerEmail}
                </span>
              </div>
              <hr className="my-4 border-t border-gray-300" />
              <div className="md:text-lg  mt-4">
                <div className="flex gap-3 items-center-safe">
                  <p className="font-semibold text-[#001931]">
                    Slots Available:{" "}
                  </p>{" "}
                  <p className="font-extrabold ">
                    {serviceDetails.slotsAvailable}
                  </p>
                </div>
                <div className="flex gap-3 items-center-safe w-fit">
                  <p className="font-semibold text-[#001931]">Rating: </p>
                  <p className="font-bold ">{serviceDetails.rating}</p>
                </div>
                <div className="flex gap-3 items-center-safe w-fit">
                  <p className="font-semibold text-[#001931]">Price: </p>
                  <p className="font-bold ">${serviceDetails.price}</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default ServiceDetails;
