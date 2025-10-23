import React from "react";

const Crousal_1 = () => {
  return (
    <div className="flex flex-col text-center md:text-start md:flex-row w-11/12 mx-auto items-center p-10 gap-2 md:gap-4 lg:gap-8">
      <section className="content_section flex-1 ">
        <div className="w-11/12 mx-auto">
          <p className="text-[#FD7E14] font-black">Pet Shop</p>
          <h1 className="font-extrabold text-[#06042f] text-2xl md:text-4xl lg:text-6xl my-5">
            If animals could talk, <span className="font-light text-[#FD7E14]"> they'd talk about us!</span>
          </h1>
          <p className="text-start text-xs text-[#131923a2]">
            A place for every pet parent, providing quality products and a
            community focused on celebrating the unconditional love between
            people and their animals
          </p>
        </div>
      </section>
      <section className="img_section flex-1  ">
        <img src="../crousal_img_2.jpg" className="rounded-4xl" />
      </section>
    </div>
  );
};

export default Crousal_1;
