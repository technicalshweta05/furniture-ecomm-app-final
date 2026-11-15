import { createContext, useState } from "react";
import axios from "axios";

export const CountryContext = createContext();

export default function CountryProvider({ children }) {

  const [countries, setCountries] = useState([]);


  // VIEW COUNTRY

  const getCountries = async () => {

    try {

      let res = await axios.get(
        "http://localhost:8000/admin/country/view"
      );

      console.log(
        "Country View Response:",
        res.data
      );

      if (res.data.status) {

        setCountries(
          res.data.viewRes
        );

      }

      return res.data;

    }
    catch (error) {

      console.log(
        "Country View Error:",
        error
      );

      return {
        status: false,
        message: "Country not viewed"
      };

    }

  };


  // ADD COUNTRY

  const addCountry = async (country) => {

    try {

      let res = await axios.post(
        "http://localhost:8000/admin/country/create",
        country
      );

      console.log(
        "Country Add Response:",
        res.data
      );

      if (res.data.status) {

        setCountries((prev) => [
          ...prev,
          res.data.insertRes
        ]);

      }

      return res.data;

    }
    catch (error) {

      console.log(
        "Country Add Error:",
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
          "Country not added",

        error:
          error.response?.data?.error ||
          {}

      };

    }

  };


  // UPDATE COUNTRY

  const updateCountry = async (
    id,
    updatedCountry
  ) => {

    try {

      let res = await axios.put(
        `http://localhost:8000/admin/country/update/${id}`,
        updatedCountry
      );

      console.log(
        "Country Update Response:",
        res.data
      );

      if (res.data.status) {

        setCountries((prev) =>
          prev.map((item) =>
            item._id === id
              ? {
                  ...item,
                  ...updatedCountry
                }
              : item
          )
        );

      }

      return res.data;

    }
    catch (error) {

      console.log(
        "Country Update Error:",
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
          "Country not updated",

        error:
          error.response?.data?.error ||
          {}

      };

    }

  };


  // DELETE COUNTRY

  const deleteCountry = async (ids) => {

    try {

      let res = await axios.delete(
        "http://localhost:8000/admin/country/delete",
        {
          data: {
            ids: ids
          }
        }
      );

      console.log(
        "Country Delete Response:",
        res.data
      );

      if (res.data.status) {

        setCountries((prev) =>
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
        "Country Delete Error:",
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
          "Country not deleted"

      };

    }

  };


  // CHANGE STATUS

  const changeStatus = async (ids) => {

    try {

      let res = await axios.put(
        "http://localhost:8000/admin/country/changeStatus",
        {
          ids: ids
        }
      );

      console.log(
        "Country Status Response:",
        res.data
      );

      if (res.data.status) {

        setCountries((prev) =>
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
        "Country Status Error:",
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
          "Country status not updated"

      };

    }

  };


  return (

    <CountryContext.Provider
      value={{
        countries,
        addCountry,
        getCountries,
        updateCountry,
        deleteCountry,
        changeStatus
      }}
    >

      {children}

    </CountryContext.Provider>

  );

}