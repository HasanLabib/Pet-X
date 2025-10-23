import React from "react";

const Crousal_3 = () => {
  return (
    <div className="flex flex-col text-center md:text-start md:flex-row w-11/12 mx-auto items-center p-10 gap-2 md:gap-4 lg:gap-8">
      <section className="flex-1">
        <h1 className="font-extrabold text-[#06042f] text-2xl md:text-4xl lg:text-6xl my-5">
          Your trusted{" "}
          <span className="font-light text-[#FD7E14]">service provider</span>{" "}
          for your furry friend
        </h1>
        <p className="text-start text-xs text-[#131923a2]">
          Our dedicated team understands the unique bond you share with your
          furry companions, and we're committed to ensuring a seamless and
          stress-free experience for both you and your pets.
        </p>
      </section>
      <section className="flex-1">
        <img src="../crousal3_pet.jpg " className="rounded-4xl w-[90%] "/>
      </section>
    </div>
  );
};

export default Crousal_3;
