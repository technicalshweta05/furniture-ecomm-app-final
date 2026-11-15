import { useContext, useEffect, useMemo, useState } from "react";
import { FaEdit, FaFilter, FaTrash } from "react-icons/fa";
import BreadCrumb from "../../components/BreadCrumb";
import { FaqContext } from "../../context/FaqContext";
import iziToast from "izitoast";

export default function ViewFaq() {

  const {
    faqs,
    getFaqs,
    deleteFaq,
    updateFaq,
    changeStatus,
  } = useContext(FaqContext);


  const [selected, setSelected] = useState([]);

  const [showSearch, setShowSearch] = useState(false);

  const [search, setSearch] = useState("");

  const [editData, setEditData] = useState(null);

  const [editQuestion, setEditQuestion] = useState("");

  const [editAnswer, setEditAnswer] = useState("");

  const [editOrder, setEditOrder] = useState("");


  // GET FAQ DATA
  useEffect(() => {

    getFaqs();

  }, []);


  const filteredFaqs = useMemo(() => {

    return faqs.filter((faq) =>
      faq.question
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      faq.answer
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [faqs, search]);


  const handleSelect = (id) => {

    if (selected.includes(id)) {

      setSelected(
        selected.filter((item) => item !== id)
      );

    }
    else {

      setSelected([
        ...selected,
        id
      ]);

    }

  };


  const handleSelectAll = () => {

    if (
      selected.length === filteredFaqs.length &&
      filteredFaqs.length > 0
    ) {

      setSelected([]);

    }
    else {

      setSelected(
        filteredFaqs.map((item) => item._id)
      );

    }

  };


  // DELETE
  const deleteSelected = async () => {

    if (selected.length === 0) {

      iziToast.error({
        title: "Error",
        message: "Please select FAQ",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    let res = await deleteFaq(selected);


    if (!res || !res.status) {

      iziToast.error({
        title: "Error",
        message: res?.message || "FAQ not deleted",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    setSelected([]);


    iziToast.success({
      title: "Success",
      message: "FAQ Deleted Successfully",
      position: "topRight",
      backgroundColor: "#90ee90",
    });

  };


  // CHANGE STATUS
  const handleChangeStatus = async () => {

    if (selected.length === 0) {

      iziToast.error({
        title: "Error",
        message: "Please select FAQ",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    let res = await changeStatus(selected);


    if (!res || !res.status) {

      iziToast.error({
        title: "Error",
        message:
          res?.message ||
          "FAQ status not updated",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    setSelected([]);


    iziToast.success({
      title: "Success",
      message: "Status Changed Successfully",
      position: "topRight",
      backgroundColor: "#90ee90",
    });

  };


  // EDIT
  const handleEdit = (faq) => {

    setEditData(faq);

    setEditQuestion(faq.question);

    setEditAnswer(faq.answer);

    setEditOrder(faq.order);

  };


  // UPDATE
  const handleUpdate = async (e) => {

    e.preventDefault();


    if (
      !editQuestion.trim() ||
      !editAnswer.trim() ||
      !editOrder
    ) {

      iziToast.error({
        title: "Error",
        message: "Please fill all fields",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    let res = await updateFaq(
      editData._id,
      {
        question: editQuestion,
        answer: editAnswer,
        order: Number(editOrder),
      }
    );


    if (!res || !res.status) {

      iziToast.error({
        title: "Error",
        message:
          res?.message ||
          "FAQ not updated",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    setEditData(null);

    setEditQuestion("");

    setEditAnswer("");

    setEditOrder("");


    iziToast.success({
      title: "Success",
      message: "FAQ Updated Successfully",
      position: "topRight",
      backgroundColor: "#90ee90",
    });

  };


  return (
    <>
      <BreadCrumb
        items={[
          "Home",
          "Faq",
          "View",
        ]}
      />


      <div className="p-6">

        <div className="bg-white border rounded-lg overflow-hidden">

          {/* Header */}

          <div className="bg-slate-100 border-b px-6 py-5 flex justify-between items-center">

            <h2 className="text-5xl font-semibold">
              View Faq
            </h2>


            <div className="flex gap-3">

              <button
                onClick={() =>
                  setShowSearch(!showSearch)
                }
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg font-medium"
              >
                <FaFilter />
              </button>


              <button
                onClick={handleChangeStatus}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg font-medium"
              >
                Change Status
              </button>


              <button
                onClick={deleteSelected}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg text-lg font-medium flex items-center gap-2"
              >
                <FaTrash />
                Delete
              </button>

            </div>

          </div>


          {/* Search */}

          {showSearch && (

            <div className="bg-gray-50 border-b p-5">

              <input
                type="text"
                placeholder="Search FAQ..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="border rounded-lg px-4 py-3 w-96 outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>

          )}


          {/* Table */}

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="border-b">

                <tr>

                  <th className="p-5 text-left">

                    <input
                      type="checkbox"
                      checked={
                        filteredFaqs.length > 0 &&
                        selected.length ===
                          filteredFaqs.length
                      }
                      onChange={handleSelectAll}
                    />

                  </th>


                  <th className="p-5 text-left uppercase font-semibold">
                    Question
                  </th>


                  <th className="p-5 text-left uppercase font-semibold">
                    Answer
                  </th>


                  <th className="p-5 text-left uppercase font-semibold">
                    Order
                  </th>


                  <th className="p-5 text-left uppercase font-semibold">
                    Status
                  </th>


                  <th className="p-5 text-center uppercase font-semibold">
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredFaqs.map((faq) => (

                  <tr
                    key={faq._id}
                    className="border-b hover:bg-gray-50 align-top"
                  >

                    <td className="p-5">

                      <input
                        type="checkbox"
                        checked={selected.includes(
                          faq._id
                        )}
                        onChange={() =>
                          handleSelect(faq._id)
                        }
                      />

                    </td>


                    <td className="p-5 w-[30%]">

                      <p className="text-2xl font-semibold leading-9">
                        {faq.question}
                      </p>

                    </td>


                    <td className="p-5 w-[40%]">

                      <p className="text-lg text-gray-600 leading-9">
                        {faq.answer}
                      </p>

                    </td>


                    <td className="p-5 text-xl">
                      {faq.order}
                    </td>


                    <td className="p-5">

                      <span
                        className={`px-5 py-2 rounded-lg text-white text-lg ${
                          faq.status
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                      >
                        {faq.status
                          ? "Active"
                          : "Deactive"}
                      </span>

                    </td>


                    <td className="p-5 text-center">

                      <button
                        onClick={() =>
                          handleEdit(faq)
                        }
                        className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex justify-center items-center mx-auto"
                      >

                        <FaEdit />

                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>


      {/* Update Modal */}

      {editData && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">

          <div className="bg-white rounded-lg shadow-lg w-[600px] p-6">

            <div className="flex justify-between items-center border-b pb-4">

              <h2 className="text-2xl font-semibold">
                Update Faq
              </h2>


              <button
                onClick={() =>
                  setEditData(null)
                }
                className="text-gray-500 text-2xl"
              >
                ×
              </button>

            </div>


            <form
              onSubmit={handleUpdate}
              className="space-y-5 mt-5"
            >

              {/* Question */}

              <div>

                <label className="font-semibold">
                  Question
                </label>

                <input
                  type="text"
                  value={editQuestion}
                  onChange={(e) =>
                    setEditQuestion(
                      e.target.value
                    )
                  }
                  className="mt-2 w-full border rounded-lg p-3"
                />

              </div>


              {/* Answer */}

              <div>

                <label className="font-semibold">
                  Answer
                </label>

                <textarea
                  rows={6}
                  value={editAnswer}
                  onChange={(e) =>
                    setEditAnswer(
                      e.target.value
                    )
                  }
                  className="mt-2 w-full border rounded-lg p-3 resize-none"
                />

              </div>


              {/* Order */}

              <div>

                <label className="font-semibold">
                  Order
                </label>

                <input
                  type="number"
                  value={editOrder}
                  onChange={(e) =>
                    setEditOrder(
                      e.target.value
                    )
                  }
                  className="mt-2 w-full border rounded-lg p-3"
                />

              </div>


              {/* Buttons */}

              <div className="flex gap-3 pt-3">

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  Update Faq
                </button>


                <button
                  type="button"
                  onClick={() =>
                    setEditData(null)
                  }
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </>
  );

}