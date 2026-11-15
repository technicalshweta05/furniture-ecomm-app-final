import { createContext, useState } from "react";
import axios from "axios";

export const ParentCategoryContext = createContext();

export default function ParentCategoryProvider({ children }) {

  const [categories, setCategories] = useState([]);


  // GET CATEGORIES
  const getCategories = async () => {

    try {

      let res = await axios.get(
        "http://localhost:8000/admin/category/view"
      );

      console.log("Category View Response:", res.data);

      if (res.data.status) {

        setCategories(res.data.viewRes);

      }

      return res.data;

    }
    catch (error) {

      console.log("Category View Error:", error);

      return {
        status: false,
        message: "Category not viewed"
      };

    }

  };


  // ADD CATEGORY
  const addCategory = async (category) => {

    try {

      let formData = new FormData();

      formData.append("name", category.name);

      formData.append("order", Number(category.order));


      // ImageDropzone usually gives an object containing file
      if (category.image) {

        if (category.image.file) {

          formData.append(
            "image",
            category.image.file
          );

        }
        else if (category.image instanceof File) {

          formData.append(
            "image",
            category.image
          );

        }

      }


      let res = await axios.post(
        "http://localhost:8000/admin/category/create",
        formData
      );

      console.log("Category Add Response:", res.data);

      if (res.data.status) {

        setCategories((prev) => [
          ...prev,
          res.data.insertRes
        ]);

      }

      return res.data;

    }
    catch (error) {

      console.log("Category Add Error:", error);

      console.log(
        "Backend Error:",
        error.response?.data
      );

      return {
        status: false,

        message:
          error.response?.data?.message ||
          "Category not added",

        error:
          error.response?.data?.error ||
          {}

      };

    }

  };


  // UPDATE CATEGORY
  const updateCategory = async (id, category) => {

    try {

      let formData = new FormData();

      formData.append(
        "name",
        category.name
      );

      formData.append(
        "order",
        Number(category.order)
      );


      // Send new image only if user selected one
      if (category.image) {

        if (category.image.file) {

          formData.append(
            "image",
            category.image.file
          );

        }
        else if (category.image instanceof File) {

          formData.append(
            "image",
            category.image
          );

        }

      }


      let res = await axios.put(
        `http://localhost:8000/admin/category/update/${id}`,
        formData
      );

      console.log(
        "Category Update Response:",
        res.data
      );


      if (res.data.status) {

        setCategories((prev) =>
          prev.map((item) =>
            item._id === id
              ? {
                  ...item,
                  name: category.name,
                  order: Number(category.order),

                  ...(res.data.updateRes?.image
                    ? {
                        image:
                          res.data.updateRes.image
                      }
                    : {})
                }
              : item
          )
        );

        // Get latest data from database
        await getCategories();

      }


      return res.data;

    }
    catch (error) {

      console.log(
        "Category Update Error:",
        error
      );

      return {
        status: false,

        message:
          error.response?.data?.message ||
          "Category not updated",

        error:
          error.response?.data?.error ||
          {}

      };

    }

  };


  // DELETE CATEGORY
  const deleteCategory = async (ids) => {

    try {

      let res = await axios.delete(
        "http://localhost:8000/admin/category/delete",
        {
          data: {
            ids
          }
        }
      );


      console.log(
        "Category Delete Response:",
        res.data
      );


      if (res.data.status) {

        setCategories((prev) =>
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
        "Category Delete Error:",
        error
      );

      return {
        status: false,

        message:
          error.response?.data?.message ||
          "Category not deleted"

      };

    }

  };


  // CHANGE STATUS
  const changeStatus = async (ids) => {

    try {

      let res = await axios.put(
        "http://localhost:8000/admin/category/changeStatus",
        {
          ids
        }
      );


      console.log(
        "Category Status Response:",
        res.data
      );


      if (res.data.status) {

        setCategories((prev) =>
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
        "Category Status Error:",
        error
      );

      return {
        status: false,

        message:
          error.response?.data?.message ||
          "Category status not updated"

      };

    }

  };


  return (

    <ParentCategoryContext.Provider
      value={{
        categories,
        addCategory,
        getCategories,
        updateCategory,
        deleteCategory,
        changeStatus
      }}
    >

      {children}

    </ParentCategoryContext.Provider>

  );

}