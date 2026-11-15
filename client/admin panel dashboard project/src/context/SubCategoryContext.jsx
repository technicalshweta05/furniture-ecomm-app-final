import { createContext, useState } from "react";
import axios from "axios";

export const SubCategoryContext = createContext();

export default function SubCategoryProvider({ children }) {

  const [subCategories, setSubCategories] = useState([]);


  // ADD SUB CATEGORY
  const addSubCategory = async (subCategory) => {

    try {

      let res = await axios.post(
        "http://localhost:8000/admin/subcategory/create",
        subCategory
      );

      console.log(
        "Sub Category Add Response:",
        res.data
      );

      if (res.data.status) {

        setSubCategories((prev) => [
          ...prev,
          res.data.insertRes
        ]);

      }

      return res.data;

    } catch (error) {

      console.log(
        "Sub Category Add Error:",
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
          "Sub Category not added",
        error:
          error.response?.data?.error || {}
      };

    }

  };


  // VIEW SUB CATEGORIES
  const getSubCategories = async () => {

    try {

      let res = await axios.get(
        "http://localhost:8000/admin/subcategory/view"
      );

      console.log(
        "Sub Category View Response:",
        res.data
      );

      if (res.data.status) {

        setSubCategories(
          res.data.viewRes
        );

      }

      return res.data;

    } catch (error) {

      console.log(
        "Sub Category View Error:",
        error
      );

      return {
        status: false,
        message: "Sub Category not viewed"
      };

    }

  };


  // UPDATE
  const updateSubCategory = async (
    id,
    subCategory
  ) => {

    try {

      let res = await axios.put(
        `http://localhost:8000/admin/subcategory/update/${id}`,
        subCategory
      );

      if (res.data.status) {

        setSubCategories((prev) =>
          prev.map((item) =>
            item._id === id
              ? {
                  ...item,
                  ...subCategory
                }
              : item
          )
        );

      }

      return res.data;

    } catch (error) {

      console.log(
        "Sub Category Update Error:",
        error
      );

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Sub Category not updated"
      };

    }

  };


  // DELETE
  const deleteSubCategory = async (ids) => {

    try {

      let res = await axios.delete(
        "http://localhost:8000/admin/subcategory/delete",
        {
          data: {
            ids
          }
        }
      );

      if (res.data.status) {

        setSubCategories((prev) =>
          prev.filter(
            (item) =>
              !ids.includes(item._id)
          )
        );

      }

      return res.data;

    } catch (error) {

      console.log(
        "Sub Category Delete Error:",
        error
      );

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Sub Category not deleted"
      };

    }

  };


  // CHANGE STATUS
  const changeStatus = async (ids) => {

    try {

      let res = await axios.put(
        "http://localhost:8000/admin/subcategory/changeStatus",
        {
          ids
        }
      );

      if (res.data.status) {

        setSubCategories((prev) =>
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

    } catch (error) {

      console.log(
        "Sub Category Status Error:",
        error
      );

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Sub Category status not updated"
      };

    }

  };


  return (

    <SubCategoryContext.Provider
      value={{
        subCategories,
        addSubCategory,
        getSubCategories,
        updateSubCategory,
        deleteSubCategory,
        changeStatus
      }}
    >

      {children}

    </SubCategoryContext.Provider>

  );

}

