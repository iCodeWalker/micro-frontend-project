import React from "react";
import ReactDOM from "react-dom";
import App from "./app";

const mount = (el) => {
  ReactDOM.render(<App />, el);
};

/** Running application in isolation */
if (process.env.NODE_ENV === "development") {
  const devRoot = document.querySelector("#_marketing-dev-root");
  if (devRoot) {
    mount(devRoot);
  }
}

/** Running application in container */
export { mount };
