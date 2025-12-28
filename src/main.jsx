import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Input from "./inputjsx/Input";
// import App from "./App.jsx";
// import Dark from "./Dark.jsx";
// import Todolist from "./Todolist.jsx";
// import Homborgier from "./Homborgier.jsx";
// import Count from "./Count.jsx";
// import Calculator from "./Calculator.jsx";
// import SimpleImageGallery from "./SimpleImageGallery.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Input />
    {/* <Dark />
    <Homborgier />
    <App />
    <Todolist />
    <Count />
    <Calculator />
    <SimpleImageGallery /> */}
  </StrictMode>
);
