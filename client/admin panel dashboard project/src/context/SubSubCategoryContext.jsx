import { createContext, useState } from "react";
import axios from "axios";

export const SubSubCategoryContext = createContext();

export default function SubSubCategoryProvider({ children }) {

  const [subSubCategories, setSubSubCategories] =
    useState([]);


  const getSubSubCategories = async () => {

    try {

      let res =
        await axios.get(
          "http://localhost:8000/admin/subsubcategory/view"
        );


      if (res.data.status) {

        setSubSubCategories(
          res.data.viewRes
        );

      }


      return res.data;

    }
    catch (error) {

      console.log(
        "View Sub Sub Category Error:",
        error
      );

      return {

        status: false,

        message:
          error.response?.data?.message ||
          "Sub Sub Category not viewed"

      };

    }

  };


  const addSubSubCategory = async (formData) => {

    try {

      let res =
        await axios.post(
          "http://localhost:8000/admin/subsubcategory/create",
          formData
        );


      console.log(
        "Add Sub Sub Category Response:",
        res.data
      );


      if (res.data.status) {

        setSubSubCategories(
          (prev) => [
            ...prev,
            res.data.insertRes
          ]
        );

      }


      return res.data;

    }
    catch (error) {

      console.log(
        "Add Sub Sub Category Error:",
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
          error.message ||
          "Sub Sub Category not added",

        error:
          error.response?.data?.error ||
          {}

      };

    }

  };


  const updateSubSubCategory =
    async (id, formData) => {

      try {

        let res =
          await axios.put(
            `http://localhost:8000/admin/subsubcategory/update/${id}`,
            formData
          );


        if (res.data.status) {

          setSubSubCategories(
            (prev) =>
              prev.map((item) =>
                item._id === id
                  ? {
                      ...item,
                      ...res.data.updateRes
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
            "Sub Sub Category not updated"

        };

      }

    };


  const deleteSubSubCategory =
    async (ids) => {

      try {

        let res =
          await axios.delete(
            "http://localhost:8000/admin/subsubcategory/delete",
            {
              data: {
                ids
              }
            }
          );


        if (res.data.status) {

          setSubSubCategories(
            (prev) =>
              prev.filter(
                (item) =>
                  !ids.includes(item._id)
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
            "Sub Sub Category not deleted"

        };

      }

    };


  const changeStatus =
    async (ids) => {

      try {

        let res =
          await axios.put(
            "http://localhost:8000/admin/subsubcategory/changeStatus",
            {
              ids
            }
          );


        if (res.data.status) {

          setSubSubCategories(
            (prev) =>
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
            "Status not updated"

        };

      }

    };


  return (

    <SubSubCategoryContext.Provider

      value={{

        subSubCategories,

        addSubSubCategory,

        getSubSubCategories,

        updateSubSubCategory,

        deleteSubSubCategory,

        changeStatus

      }}

    >

      {children}

    </SubSubCategoryContext.Provider>

  );

}