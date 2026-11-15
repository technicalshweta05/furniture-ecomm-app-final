import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import ColorProvider from "./context/ColorContext";
import MaterialProvider from "./context/MaterialContext";
import ParentCategoryProvider from "./context/ParentCategoryContext";
import SubCategoryProvider from "./context/SubCategoryContext";
import SubSubCategoryProvider from "./context/SubSubCategoryContext";
import ProductProvider from "./context/ProductContext";
import CountryProvider from "./context/CountryContext";
import FaqProvider from "./context/FaqContext";
import WhyChooseUsProvider from "./context/WhyChooseUsContext";
import SliderProvider from "./context/SliderContext";
import TestimonialProvider from "./context/TestimonialContext";
import "izitoast/dist/css/iziToast.min.css"; // Import iziToast CSS

ReactDOM.createRoot(document.getElementById("root")).render(
 <BrowserRouter>
  <ColorProvider>
    <MaterialProvider>
      <ParentCategoryProvider>
        <SubCategoryProvider>
          <SubSubCategoryProvider>
            <ProductProvider>
              <FaqProvider>
                <CountryProvider>
                  <WhyChooseUsProvider>
                    <SliderProvider>
                      <TestimonialProvider>
                      <App />
                      </TestimonialProvider>
                    </SliderProvider>
                  </WhyChooseUsProvider>
                </CountryProvider>
              </FaqProvider>
            </ProductProvider>
          </SubSubCategoryProvider>
        </SubCategoryProvider>
      </ParentCategoryProvider>
    </MaterialProvider>
  </ColorProvider>
</BrowserRouter>
);