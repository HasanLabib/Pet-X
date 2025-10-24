import React from "react";

const MeetExpertCard = ({ expert }) => {
  console.log(expert);
  return (
    <div>
      <div className="card bg-base-100 w-fit shadow-sm">
        <figure>
          <img
            src={expert.image}
            alt="Shoes"
            className="w-full h-full object-cover"
          />
        </figure>
        <div className="card-body flex flex-col flex-1">
          <div className="card-actions justify-between items-start">
            <h2 className="card-title">{expert.expertName}</h2>

            <div className="badge badge-outline">
              <span className="font-bold">Ratings:</span>
              {expert.rating}
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-2"><span className="font-black">{expert.category}</span>: {expert.specialization}</p>
          <p>{expert.description}</p>

          <div className="card-actions flex-1 justify-between items-center-safe gap-3 ">
            <div className="badge badge-outline py-4 ">
              <span className="font-bold">Experience:</span>
              <span className="text-slate-500">{expert.experience}</span>{" "}
            </div>

            <div className="badge badge-outline py-4 ">
              <span className="font-bold">Availability:</span>
              {expert.availability}
            </div>
            <div className="badge badge-outline py-5 ">
              <span className="font-bold">Clinic Name:</span>
              {expert.clinicName}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetExpertCard;
