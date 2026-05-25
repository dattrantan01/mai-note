import React from "react";
import "./App.css";
import dat_img from "../assets/images/dat.png";
import { Route, Routes } from "react-router-dom";

export function App() {
  return (
    // <div>
    //   Hello World! <img src={"../assets/images/dat.png"} />
    //   <img src={dat_img} />
    // </div>

    <Routes>
      <Route
        path="/home"
        element={
          <div>
            Hello World! <img src={dat_img} />
          </div>
        }
      />
      <Route path="/" element={<div>Welcome</div>} />
    </Routes>
  );
  // return React.createElement(
  //   "div",
  //   { className: "this is className" },
  //   "Hello World! 123 456412",
  // );
}
