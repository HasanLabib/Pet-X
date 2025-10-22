import React, { Component } from "react";
import { createBrowserRouter } from "react-router";
import App from "../App";
import HomeLayout from "../layout/HomeLayout";
import Home from "../pages/Home";
import Services from "../components/services/Services";
import ServiceDetails from "../components/services/ServiceDetails";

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
        path:"/services/:id",
        Component:ServiceDetails,
      }
    ],
  },
]);
