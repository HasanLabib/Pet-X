import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../Provider/AuthContext";

const NavBar = () => {
  const { user } = use(AuthContext);
  console.log(user);
  const link = (
    <>
      <li>
        <NavLink to={`/`}>Home</NavLink>
      </li>
      <li>
        <NavLink to={`/services`}>Services</NavLink>
      </li>
      <li>
        <NavLink to={`/profile`}>My Profile</NavLink>
      </li>
    </>
  );
  return (
    <div>
      <div className=" bg-base-100 shadow-sm">
        <div className="navbar w-full mx-auto md:w-[96%] lg:w-11/12">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <div className=" menu bg-base-200 rounded-box w-full">
                  {link}
                </div>
              </ul>
            </div>
            <NavLink to={`/`} className="btn btn-ghost text-xl">
              <img src="./logo.svg" />
            </NavLink>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <div className="menu menu-horizontal rounded-box">{link}</div>
            </ul>
          </div>
          <div className="navbar-end">
            {user ? (
              <>
                <div className="dropdown dropdown-end">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar"
                  >
                    <div className="w-10 rounded-full">
                      <img
                        alt="Tailwind CSS Navbar component"
                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                      />
                    </div>
                  </div>
                  <ul
                    tabIndex="-1"
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                  >
                    <li>
                      <NavLink className="justify-between">
                        Profile
                        <span className="badge">New</span>
                      </NavLink>
                    </li>
                    <li>
                      <NavLink className="btn">Logout</NavLink>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <button className="btn bg-[#1a1e21] rounded-2xl px-9">
                <NavLink className=" text-white">Login</NavLink>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
