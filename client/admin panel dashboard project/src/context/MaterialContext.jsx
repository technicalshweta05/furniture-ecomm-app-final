import { createContext, useState } from "react";
import axios from "axios";

export const MaterialContext = createContext();

export default function MaterialProvider({ children }) {

  const [materials, setMaterials] = useState([]);


  // VIEW MATERIAL
  const getMaterials = async () => {

    try {

      let res = await axios.get(
        "http://localhost:8000/admin/material/view"
      );

      console.log("Material View Response:", res.data);

      if (res.data.status) {
        setMaterials(res.data.viewRes);
      }

      return res.data;

    }
    catch (error) {

      console.log("Material View Error:", error);

      return {
        status: false,
        message: "Material not viewed"
      };

    }

  };


  // ADD MATERIAL
  const addMaterial = async (material) => {

    try {

      let res = await axios.post(
        "http://localhost:8000/admin/material/create",
        material
      );

      console.log("Material Add Response:", res.data);

      if (res.data.status) {

        setMaterials((prev) => [
          ...prev,
          res.data.insertRes
        ]);

      }

      return res.data;

    }
    catch (error) {

      console.log("Material Add Error:", error);
      console.log(
        "Backend Error:",
        error.response?.data
      );

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Material not added",
        error:
          error.response?.data?.error || {}
      };

    }

  };


  // UPDATE MATERIAL
  const updateMaterial = async (
    id,
    updatedMaterial
  ) => {

    try {

      let res = await axios.put(
        `http://localhost:8000/admin/material/update/${id}`,
        updatedMaterial
      );

      console.log(
        "Material Update Response:",
        res.data
      );

      if (res.data.status) {

        setMaterials((prev) =>
          prev.map((item) =>
            item._id === id
              ? {
                  ...item,
                  ...updatedMaterial
                }
              : item
          )
        );

      }

      return res.data;

    }
    catch (error) {

      console.log(
        "Material Update Error:",
        error
      );

      console.log(
        "Backend Error:",
        error.response?.data
      );

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Material not updated"
      };

    }

  };


  // DELETE MATERIAL
  const deleteMaterial = async (ids) => {

    try {

      let res = await axios.delete(
        "http://localhost:8000/admin/material/delete",
        {
          data: {
            ids: ids
          }
        }
      );

      console.log(
        "Material Delete Response:",
        res.data
      );

      if (res.data.status) {

        setMaterials((prev) =>
          prev.filter(
            (item) =>
              !ids.includes(item._id)
          )
        );

      }

      return res.data;

    }
    catch (error) {

      console.log(
        "Material Delete Error:",
        error
      );

      console.log(
        "Backend Error:",
        error.response?.data
      );

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Material not deleted"
      };

    }

  };


  // CHANGE STATUS
  const changeStatus = async (ids) => {

    try {

      let res = await axios.put(
        "http://localhost:8000/admin/material/changeStatus",
        {
          ids: ids
        }
      );

      console.log(
        "Material Status Response:",
        res.data
      );

      if (res.data.status) {

        setMaterials((prev) =>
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

      console.log(
        "Material Status Error:",
        error
      );

      console.log(
        "Backend Error:",
        error.response?.data
      );

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Material status not updated"
      };

    }

  };


  return (

    <MaterialContext.Provider
      value={{
        materials,
        addMaterial,
        getMaterials,
        updateMaterial,
        deleteMaterial,
        changeStatus
      }}
    >

      {children}

    </MaterialContext.Provider>

  );

}