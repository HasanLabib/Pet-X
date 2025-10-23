import React, { Component } from "react";
import { createBrowserRouter } from "react-router";
import App from "../App";
import HomeLayout from "../layout/HomeLayout";
import Home from "../pages/Home";
import Services from "../components/services/Services";
import ServiceDetails from "../components/services/ServiceDetails";
import SignUp from "../pages/SignUp/SignUp";
import Login from "../pages/Login/Login";
import PrivateRouteProvide from "../Provider/PrivateRouteProvider/PrivateRouteProvide";
import Profile from "../components/Profile/Profile";
import Update from "../components/Profile/Update";

export const route = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/services",
        Component: Services,
      },
      {
        path: "/services/:id",
        element: (
          <PrivateRouteProvide>
            <ServiceDetails></ServiceDetails>
          </PrivateRouteProvide>
        ),
      },
      {
        path: "/signup",
        Component: SignUp,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/profile",
        element: (
          <PrivateRouteProvide>
            <Profile />
          </PrivateRouteProvide>
        ),
      },
      {
        path: "/profile/update",
        element: (
          <PrivateRouteProvide>
            <Update />
          </PrivateRouteProvide>
        ),
      },
    ],
  },
]);
