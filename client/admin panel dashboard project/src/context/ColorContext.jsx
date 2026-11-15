import { createContext, useState } from "react";
import axios from "axios";

export const ColorContext = createContext();

export default function ColorProvider({ children }) {

  const [colors, setColors] = useState([]);


  // GET COLORS
  const getColors = async () => {

    try {

      let res = await axios.get(
        "http://localhost:8000/admin/color/view"
      );

      console.log("Color View Response:", res.data);

      if (res.data.status) {

        setColors(res.data.viewRes);

      }

      return res.data;

    }
    catch (error) {

      console.log("Color View Error:", error);

      return {
        status: false,
        message: "Color not viewed"
      };

    }

  };


  // ADD COLOR
  const addColor = async (color) => {

    try {

      let res = await axios.post(
        "http://localhost:8000/admin/color/create",
        color
      );

      console.log("Color Add Response:", res.data);

      if (res.data.status) {

        setColors((prev) => [
          ...prev,
          res.data.insertRes
        ]);

      }

      return res.data;

    }
    catch (error) {

      console.log("Color Add Error:", error);

      console.log(
        "Backend Error:",
        error.response?.data
      );

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Color not added",

        error:
          error.response?.data?.error ||
          {}
      };

    }

  };


  // UPDATE COLOR
  const updateColor = async (id, updatedColor) => {

    try {

      let res = await axios.put(
        `http://localhost:8000/admin/color/update/${id}`,
        updatedColor
      );

      if (res.data.status) {

        setColors((prev) =>
          prev.map((item) =>
            item._id === id
              ? {
                  ...item,
                  ...updatedColor
                }
              : item
          )
        );

      }

      return res.data;

    }
    catch (error) {

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Color not updated"
      };

    }

  };


  // DELETE COLOR
  const deleteColor = async (ids) => {

    try {

      let res = await axios.delete(
        "http://localhost:8000/admin/color/delete",
        {
          data: {
            ids
          }
        }
      );

      if (res.data.status) {

        setColors((prev) =>
          prev.filter(
            (item) => !ids.includes(item._id)
          )
        );

      }

      return res.data;

    }
    catch (error) {

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Color not deleted"
      };

    }

  };


  // CHANGE STATUS
  const changeStatus = async (ids) => {

    try {

      let res = await axios.put(
        "http://localhost:8000/admin/color/changeStatus",
        {
          ids
        }
      );

      if (res.data.status) {

        setColors((prev) =>
          prev.map((item) =>
            ids.includes(item._id)
              ? {
                  ...item,
                  status: !item.status
                }
              : item
          )
        );

      }

      return res.data;

    }
    catch (error) {

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Color status not updated"
      };

    }

  };


  return (

    <ColorContext.Provider
      value={{
        colors,
        addColor,
        getColors,
        updateColor,
        deleteColor,
        changeStatus
      }}
    >

      {children}

    </ColorContext.Provider>

  );

}