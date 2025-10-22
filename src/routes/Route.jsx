import React, { Component } from "react";
import { createBrowserRouter } from "react-router";
import App from "../App";
import HomeLayout from "../layout/HomeLayout";
export const route = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children : [
      {
        index: true,
        Component: HomeLayout

      }
    ]
  }
])



