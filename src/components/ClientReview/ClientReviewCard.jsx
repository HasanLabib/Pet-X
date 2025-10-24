import React from "react";

const ClientReviewCard = ({ clientReview }) => {
  return (
    <div>
      <div className="card card-border shadow-sm bg-[#ffffef] ">
        <div className="card-body">
          <h2 className="text-slate-700 w-11/12 mx-auto">
            {clientReview.review}
          </h2>
          <div className="flex w-11/12 mx-auto gap-5 items-center">
            <img src={clientReview.clientImg} className="w-[15%]" />
            <div>
              <p className="font-semibold">{clientReview.clientName}</p>
              <address>{clientReview.shortAddress}</address>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientReviewCard;
