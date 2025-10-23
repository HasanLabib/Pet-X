import React from "react";

const Crousal_2 = () => {
  return (
    <div className="flex flex-col text-center md:text-start md:flex-row w-11/12 mx-auto items-center p-10 gap-2 md:gap-4 lg:gap-8">
      <section className="flex-1">
        <p className="text-[#FD7E14] font-black">Your Happiness makes us happy</p>
        <h1 className="font-extrabold text-[#06042f] text-2xl md:text-4xl lg:text-6xl my-5">
          A Pet-First{" "}
          <span className="font-light text-[#FD7E14]"> Approach To</span>{" "}
          Wellness
        </h1>
        <p className="text-start text-xs text-[#131923a2]">Taking care for your Smart Companion is Our Top Priority</p>
      </section>
      <section className="flex-1">
        <section className= "flex flex-row gap-5 w-full md:w-[50%] ">
          <img
            src="../hero_crousal_img_1.jpg"
            className=" rounded-4xl w-[50%] md:w-fit "
          />
          <img src="../cat_img_2.jpg" className="rounded-4xl w-[50%] md:w-fit" />
        </section>
      </section>
    </div>
  );
};

export default Crousal_2;
