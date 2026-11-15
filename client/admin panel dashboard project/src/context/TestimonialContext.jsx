import { createContext, useState } from "react";
import axios from "axios";

export const TestimonialContext = createContext();

export default function TestimonialProvider({ children }) {

  const [testimonials, setTestimonials] =
    useState([]);


  // VIEW TESTIMONIAL

  const getTestimonials = async () => {

    try {

      let res = await axios.get(
        "http://localhost:8000/admin/testimonial/view"
      );

      console.log(
        "Testimonial View Response:",
        res.data
      );

      if (res.data.status) {

        setTestimonials(
          res.data.viewRes
        );

      }

      return res.data;

    }
    catch (error) {

      console.log(
        "Testimonial View Error:",
        error
      );

      return {
        status: false,
        message:
          error.response?.data?.message ||
          "Testimonial not viewed"
      };

    }

  };


  // ADD TESTIMONIAL

  const addTestimonial = async (
    testimonial
  ) => {

    try {

      let res = await axios.post(

        "http://localhost:8000/admin/testimonial/create",

        testimonial

      );

      console.log(
        "Testimonial Add Response:",
        res.data
      );

      if (res.data.status) {

        setTestimonials(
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
        "Testimonial Add Error:",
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
          "Testimonial not added",

        error:
          error.response?.data?.error ||
          {}

      };

    }

  };


  // UPDATE TESTIMONIAL

  const updateTestimonial = async (
    id,
    updatedTestimonial
  ) => {

    try {

      let res = await axios.put(

        `http://localhost:8000/admin/testimonial/update/${id}`,

        updatedTestimonial

      );

      console.log(
        "Testimonial Update Response:",
        res.data
      );

      if (res.data.status) {

        setTestimonials(
          (prev) =>
            prev.map(
              (item) =>
                item._id === id
                  ? {
                      ...item,
                      ...updatedTestimonial
                    }
                  : item
            )
        );

      }

      return res.data;

    }
    catch (error) {

      console.log(
        "Testimonial Update Error:",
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
          "Testimonial not updated",

        error:
          error.response?.data?.error ||
          {}

      };

    }

  };


  // DELETE TESTIMONIAL

  const deleteTestimonial = async (ids) => {

  try {

    console.log(
      "Deleting Testimonial IDs:",
      ids
    );

    let res = await axios.delete(
      "http://localhost:8000/admin/testimonial/delete",
      {
        data: {
          ids: ids
        }
      }
    );

    console.log(
      "Testimonial Delete Response:",
      res.data
    );

    if (res.data.status) {

      setTestimonials(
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

    console.log(
      "Testimonial Delete Error:",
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
        "Testimonial not deleted"

    };

  }

};


  // CHANGE STATUS

  const changeStatus = async (
    ids
  ) => {

    try {

      let res = await axios.put(

        "http://localhost:8000/admin/testimonial/changeStatus",

        {
          ids: ids
        }

      );

      console.log(
        "Testimonial Status Response:",
        res.data
      );

      if (res.data.status) {

        setTestimonials(
          (prev) =>
            prev.map(
              (item) =>
                ids.includes(
                  item._id
                )
                  ? {
                      ...item,
                      status:
                        !item.status
                    }
                  : item
            )
        );

      }

      return res.data;

    }
    catch (error) {

      console.log(
        "Testimonial Status Error:",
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
          "Testimonial status not updated"

      };

    }

  };


  return (

    <TestimonialContext.Provider

      value={{

        testimonials,

        getTestimonials,

        addTestimonial,

        updateTestimonial,

        deleteTestimonial,

        changeStatus

      }}

    >

      {children}

    </TestimonialContext.Provider>

  );

}