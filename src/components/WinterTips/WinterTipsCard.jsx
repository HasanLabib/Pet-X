import React from "react";

const WinterTipsCard = ({ winterTips }) => {
  const colorArr = ["bg-[#d7b8ff]", 'bg-[#ffe37e]', "bg-[#97d4ff]",'bg-[#baec7b]','bg-[#afd2da]','bg-[#d6d8af]'];
  let tipId = winterTips.tipId - 1;
  let color = colorArr[tipId];
  console.log("tipId", tipId,color);
  return (
    <>
      <div className="card rounded-2xl w-full max-w-md bg-base-100 shadow cursor-pointer ">
        <div className={`h-30 p-5 rounded-t-2xl ${color}`}></div>

        <div className="card-body p-5 relative">
          <div className="flex gap-4">
            <div className="w-20 h-20 rounded-full absolute bg-white bottom-30 right-4 shadow flex place-items-center-safe justify-center-safe">
              <img src={winterTips.image} alt="In-house laboratory" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-neutral-900">
                {winterTips.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                {winterTips.shortTip}
              </p>

              <div className="mt-4">
                <div className="badge badge-outline px-3 py-2">
                  {winterTips.category}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WinterTipsCard;
