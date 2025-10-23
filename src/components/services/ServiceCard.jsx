import React from "react";

const ServiceCard = ({ service }) => {
  const { serviceName, rating, price, image, description } = service;
  return (
    <div>
      <div className="card bg-base-100 shadow-sm">
        <div className="flex ">
          <figure className="flex-3/12">
            <img src={image} alt="Shoes" className="rounded-full" />
          </figure>
          <div className="card-body flex-3/4">
            <div className="flex flex-col md:flex-row gap-3 md:gap-6">
              <h2 className="card-title   text-[#6d370c]">{serviceName}</h2>
              <div className="badge badge-secondary">NEW</div>
            </div>
            <p className="text-[#02021aa9]">{description}</p>
            <div className="card-actions justify-between">
              <div className="badge badge-outline">
                <span className="font-bold">Ratings:</span>
                {rating}
              </div>
              <div className="badge badge-outline">
                <span className="font-bold">Price:</span>
                <span className="text-green-500">${price}</span>{" "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
