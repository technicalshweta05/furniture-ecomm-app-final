import { createContext, useState } from "react";
import axios from "axios";

export const FaqContext = createContext();

export default function FaqProvider({ children }) {

  const [faqs, setFaqs] = useState([]);

  // VIEW FAQ
  const getFaqs = async () => {

    try {

      let res = await axios.get(
        "http://localhost:8000/admin/faq/view"
      );

      if (res.data.status) {
        setFaqs(res.data.viewRes);
      }

    }
    catch (error) {

      console.log("FAQ View Error:", error);

    }

  };


  // ADD FAQ
  const addFaq = async (faq) => {

    try {

      let res = await axios.post(
        "http://localhost:8000/admin/faq/create",
        faq
      );

      if (res.data.status) {

        setFaqs((prev) => [
          ...prev,
          res.data.insertRes
        ]);

      }

      return res.data;

    }
    catch (error) {

      console.log("FAQ Add Error:", error);

      return {
        status: false,
        message: "FAQ not added"
      };

    }

  };


  // UPDATE FAQ
  const updateFaq = async (id, updatedFaq) => {

    try {

      let res = await axios.put(
        `http://localhost:8000/admin/faq/update/${id}`,
        updatedFaq
      );

      if (res.data.status) {

        setFaqs((prev) =>
          prev.map((item) =>
            item._id === id
              ? {
                  ...item,
                  ...updatedFaq,
                }
              : item
          )
        );

      }

      return res.data;

    }
    catch (error) {

      console.log("FAQ Update Error:", error);

      return {
        status: false,
        message: "FAQ not updated"
      };

    }

  };


  // DELETE FAQ
  const deleteFaq = async (ids) => {

    try {

      let res = await axios.delete(
        "http://localhost:8000/admin/faq/delete",
        {
          data: {
            ids: ids
          }
        }
      );

      if (res.data.status) {

        setFaqs((prev) =>
          prev.filter(
            (item) => !ids.includes(item._id)
          )
        );

      }

      return res.data;

    }
    catch (error) {

      console.log("FAQ Delete Error:", error);

      return {
        status: false,
        message: "FAQ not deleted"
      };

    }

  };


  // CHANGE STATUS
  const changeStatus = async (ids) => {

    try {

      let res = await axios.put(
        "http://localhost:8000/admin/faq/changeStatus",
        {
          ids: ids
        }
      );

      if (res.data.status) {

        setFaqs((prev) =>
          prev.map((item) =>
            ids.includes(item._id)
              ? {
                  ...item,
                  status: !item.status,
                }
              : item
          )
        );

      }

      return res.data;

    }
    catch (error) {

      console.log("FAQ Change Status Error:", error);

      return {
        status: false,
        message: "FAQ status not updated"
      };

    }

  };


  return (
    <FaqContext.Provider
      value={{
        faqs,
        addFaq,
        getFaqs,
        updateFaq,
        deleteFaq,
        changeStatus,
      }}
    >
      {children}
    </FaqContext.Provider>
  );

}