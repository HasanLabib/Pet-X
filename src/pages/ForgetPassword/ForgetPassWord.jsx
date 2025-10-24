import React, { useContext, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthContext";
import toast from "react-hot-toast";
import { ClimbingBoxLoader } from "react-spinners";

const ForgetPassWord = () => {
  const location = useLocation();
  let userEmail = location.state || "";
  console.log(userEmail);
  const { resetPassword } = useContext(AuthContext);
  const form = useRef(null);
  const [loadingSpin, setLoadingSpin] = useState(true);
  setInterval(() => {
    setLoadingSpin(false);
  }, 1000);
  const handleChange = (e) => {
    console.log(e.target.value);
    userEmail = e.target.value;
  };
  const handlePassWordReset = (e) => {
    e.preventDefault();
    resetPassword(userEmail)
      .then(() => {
        toast.success("Password rest request successful.");
        form.current.reset();
        setTimeout(() => {
          window.location.href = "https://mail.google.com";
        }, 1000);
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };
  return loadingSpin ? (
    <div className="h-[97vh] flex items-center justify-center">
      <ClimbingBoxLoader color="#e74c3c" />
    </div>
  ) : (
    <>
      <section className="w-11/12 mx-auto flex-col  items-center-safe justify-center-safe place-content-center-safe place-items-center-safe ">
        <section className="flex-1 text-center  py-5 ">
          <h1 className="text-3xl md:text-4xl font-black text-[rgb(26, 30, 33)]">
            Forgot PassWord?
          </h1>
          <p className="text-[0.9rem] text-[rgb(50, 52, 55)]">
            Don't Worry.We got you coverd.
          </p>
        </section>
        <section className="flex-1 ">
          <form
            onSubmit={handlePassWordReset}
            ref={form}
            className="space-y-4 w-full bg-[#fff6c8] "
          >
            <fieldset className="fieldset  rounded-box  border p-7">
              <label className="label">Email</label>
              <input
                type="email"
                className="input rounded-2xl p-6"
                name="email"
                defaultValue={userEmail}
                onChange={handleChange}
                placeholder="Email"
                required
                aria-required
              />
              <button className="btn btn-neutral rounded-2xl mt-4 px-6">
                Reset Password
              </button>
            </fieldset>
          </form>
        </section>
      </section>
    </>
  );
};

export default ForgetPassWord;
