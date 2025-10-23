import React, { useContext } from "react";
import { AuthContext } from "../../Provider/AuthContext";
import { Link } from "react-router";

const Profile = () => {
  const { user } = useContext(AuthContext);

  const { displayName, email, photoURL } = user;
  console.log(user);
  return (
    <div className="w-11/12 mx-auto mt-10 shadow-2xl p-6 flex flex-col md:flex-row justify-center-safe items-center-safe place-content-center-safe">
      <figure className="w-[30%]">
        <img src={photoURL} />
      </figure>
      <div className="flex flex-col space-y-5">
        <p className="font-bold text-3xl">Name: {displayName}</p>
        <p className="font-light text-xl">Email: {email}</p>
        <Link
          to={`/profile/update`}
          className="btn btn-primary bg-amber-600 border-none"
        >
          Update Profile
        </Link>
      </div>
    </div>
  );
};

export default Profile;
