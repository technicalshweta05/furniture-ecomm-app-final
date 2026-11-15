import {
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  FaEdit,
  FaFilter,
} from "react-icons/fa";

import BreadCrumb from "../../components/BreadCrumb";

import {
  TestimonialContext
} from "../../context/TestimonialContext";

import iziToast from "izitoast";

export default function ViewTestimonial() {

  const {
    testimonials,
    getTestimonials,
    deleteTestimonial,
    updateTestimonial,
    changeStatus,
  } = useContext(TestimonialContext);


  const [selected, setSelected] =
    useState([]);


  const [showSearch, setShowSearch] =
    useState(false);


  const [search, setSearch] =
    useState("");


  const [editData, setEditData] =
    useState(null);


  const [editName, setEditName] =
    useState("");


  const [editDesignation, setEditDesignation] =
    useState("");


  const [editRating, setEditRating] =
    useState("");


  const [editOrder, setEditOrder] =
    useState("");


  const [editMessage, setEditMessage] =
    useState("");


  // GET TESTIMONIAL DATA

  useEffect(() => {

    getTestimonials();

  }, []);


  // SEARCH

  const filteredTestimonials =
    useMemo(() => {

      return testimonials.filter(
        (item) =>

          item.name
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )

          ||

          item.designation
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )

          ||

          item.message
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )

      );

    }, [
      testimonials,
      search
    ]);


  // SELECT

  const handleSelect = (id) => {

    if (selected.includes(id)) {

      setSelected(
        selected.filter(
          (item) => item !== id
        )
      );

    }
    else {

      setSelected([
        ...selected,
        id
      ]);

    }

  };


  // SELECT ALL

  const handleSelectAll = () => {

    if (
      selected.length ===
        filteredTestimonials.length &&
      filteredTestimonials.length > 0
    ) {

      setSelected([]);

    }
    else {

      setSelected(
        filteredTestimonials.map(
          (item) => item._id
        )
      );

    }

  };


  // DELETE

  const deleteSelected = async () => {

    if (selected.length === 0) {

      iziToast.error({

        title: "Error",

        message:
          "Please select testimonial",

        position: "topRight",

        backgroundColor: "#ffcccb",

      });

      return;

    }


    console.log(
      "Selected Testimonial IDs:",
      selected
    );


    let res =
      await deleteTestimonial(
        selected
      );


    console.log(
      "Delete Response:",
      res
    );


    if (
      !res ||
      !res.status
    ) {

      iziToast.error({

        title: "Error",

        message:
          res?.message ||
          "Testimonial not deleted",

        position: "topRight",

        backgroundColor: "#ffcccb",

      });

      return;

    }


    setSelected([]);


    iziToast.success({

      title: "Success",

      message:
        "Testimonial Deleted Successfully",

      position: "topRight",

      backgroundColor: "#90ee90",

    });

  };


  // CHANGE STATUS

  const handleChangeStatus = async () => {

    if (selected.length === 0) {

      iziToast.error({

        title: "Error",

        message:
          "Please select testimonial",

        position: "topRight",

        backgroundColor: "#ffcccb",

      });

      return;

    }


    let res =
      await changeStatus(
        selected
      );


    if (
      !res ||
      !res.status
    ) {

      iziToast.error({

        title: "Error",

        message:
          res?.message ||
          "Testimonial status not updated",

        position: "topRight",

        backgroundColor: "#ffcccb",

      });

      return;

    }


    setSelected([]);


    iziToast.success({

      title: "Success",

      message:
        "Status Changed Successfully",

      position: "topRight",

      backgroundColor: "#90ee90",

    });

  };


  // EDIT

  const handleEdit = (item) => {

    setEditData(item);

    setEditName(
      item.name || ""
    );

    setEditDesignation(
      item.designation || ""
    );

    setEditRating(
      item.rating || ""
    );

    setEditOrder(
      item.order || ""
    );

    setEditMessage(
      item.message || ""
    );

  };


  // UPDATE

  const handleUpdate = async (e) => {

    e.preventDefault();


    if (
      !editName.trim() ||
      !editDesignation.trim() ||
      !editRating ||
      !editOrder ||
      !editMessage.trim()
    ) {

      iziToast.error({

        title: "Error",

        message:
          "Please fill all fields",

        position: "topRight",

        backgroundColor: "#ffcccb",

      });

      return;

    }


    if (
      Number(editRating) < 1 ||
      Number(editRating) > 5
    ) {

      iziToast.error({

        title: "Error",

        message:
          "Rating should be between 1 and 5",

        position: "topRight",

        backgroundColor: "#ffcccb",

      });

      return;

    }


    let res =
      await updateTestimonial(

        editData._id,

        {

          name:
            editName,

          designation:
            editDesignation,

          rating:
            Number(editRating),

          order:
            Number(editOrder),

          message:
            editMessage,

          image:
            editData.image || ""

        }

      );


    if (
      !res ||
      !res.status
    ) {

      iziToast.error({

        title: "Error",

        message:
          res?.error?.name ||
          res?.error?.designation ||
          res?.error?.rating ||
          res?.error?.order ||
          res?.error?.message ||
          res?.message ||
          "Testimonial not updated",

        position: "topRight",

        backgroundColor: "#ffcccb",

      });

      return;

    }


    setEditData(null);

    setEditName("");

    setEditDesignation("");

    setEditRating("");

    setEditOrder("");

    setEditMessage("");


    iziToast.success({

      title: "Success",

      message:
        "Testimonial Updated Successfully",

      position: "topRight",

      backgroundColor: "#90ee90",

    });

  };


  return (

    <>

      <BreadCrumb
        items={[
          "Home",
          "Category",
          "View",
        ]}
      />


      <div className="p-6">

        <div className="bg-white border rounded-lg overflow-hidden">

          {/* Header */}

          <div className="bg-slate-100 border-b px-6 py-5 flex justify-between items-center">

            <h2 className="text-5xl font-semibold">

              View Testimonial

            </h2>


            <div className="flex gap-3">

              <button
                onClick={() =>
                  setShowSearch(
                    !showSearch
                  )
                }
                className="bg-blue-600 text-white w-12 h-12 rounded-lg flex justify-center items-center hover:bg-blue-700"
              >

                <FaFilter size={20} />

              </button>


              <button
                onClick={
                  handleChangeStatus
                }
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg font-medium"
              >

                Change Status

              </button>


              <button
                onClick={
                  deleteSelected
                }
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg text-lg font-medium"
              >

                Delete

              </button>

            </div>

          </div>


          {/* Search */}

          {showSearch && (

            <div className="bg-gray-50 border-b p-5">

              <input
                type="text"
                placeholder="Search Testimonial..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="border rounded-lg px-4 py-3 w-96 outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>

          )}


          {/* Table */}

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-white border-b">

                <tr className="text-left">

                  <th className="p-5">

                    <input
                      type="checkbox"
                      checked={
                        filteredTestimonials.length > 0 &&
                        selected.length ===
                          filteredTestimonials.length
                      }
                      onChange={
                        handleSelectAll
                      }
                    />

                  </th>


                  <th className="p-5 font-semibold uppercase">

                    Name

                  </th>


                  <th className="p-5 font-semibold uppercase text-center">

                    Image

                  </th>


                  <th className="p-5 font-semibold uppercase">

                    Designation

                  </th>


                  <th className="p-5 font-semibold uppercase">

                    Rating

                  </th>


                  <th className="p-5 font-semibold uppercase">

                    Order

                  </th>


                  <th className="p-5 font-semibold uppercase">

                    Status

                  </th>


                  <th className="p-5 font-semibold uppercase text-center">

                    Action

                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredTestimonials.map(
                  (item) => (

                    <tr
                      key={item._id}
                      className="border-b hover:bg-gray-50"
                    >

                      <td className="p-5">

                        <input
                          type="checkbox"
                          checked={
                            selected.includes(
                              item._id
                            )
                          }
                          onChange={() =>
                            handleSelect(
                              item._id
                            )
                          }
                        />

                      </td>


                      <td className="p-5 text-xl">

                        {item.name}

                      </td>


                      <td className="p-5 text-center">

                        {item.image ? (

                          <img
                            src={`http://localhost:8000${item.image}`}
                            alt={item.name}
                            className="w-14 h-14 mx-auto rounded-full object-cover border"
                          />

                        ) : (

                          <div className="w-14 h-14 mx-auto rounded-full border flex items-center justify-center text-gray-400">

                            N/A

                          </div>

                        )}

                      </td>


                      <td className="p-5 text-gray-600 text-lg">

                        {item.designation}

                      </td>


                      <td className="p-5 text-lg">

                        {item.rating}

                      </td>


                      <td className="p-5 text-lg">

                        {item.order}

                      </td>


                      <td className="p-5">

                        <span
                          className={`px-5 py-2 rounded-lg text-white font-medium ${
                            item.status
                              ? "bg-green-500"
                              : "bg-red-500"
                          }`}
                        >

                          {item.status
                            ? "Active"
                            : "Deactive"}

                        </span>

                      </td>


                      <td className="p-5 text-center">

                        <button
                          onClick={() =>
                            handleEdit(
                              item
                            )
                          }
                          className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex justify-center items-center mx-auto"
                        >

                          <FaEdit />

                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>


      {/* UPDATE MODAL */}

      {editData && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">

          <div className="bg-white rounded-lg shadow-lg w-[600px] p-6">

            <div className="flex justify-between items-center border-b pb-4">

              <h2 className="text-2xl font-semibold">

                Update Testimonial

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
              onSubmit={
                handleUpdate
              }
              className="space-y-5 mt-5"
            >

              <div>

                <label className="font-semibold">

                  Name

                </label>

                <input
                  type="text"
                  value={editName}
                  onChange={(e) =>
                    setEditName(
                      e.target.value
                    )
                  }
                  className="mt-2 w-full border rounded-lg p-3"
                />

              </div>


              <div>

                <label className="font-semibold">

                  Designation

                </label>

                <input
                  type="text"
                  value={editDesignation}
                  onChange={(e) =>
                    setEditDesignation(
                      e.target.value
                    )
                  }
                  className="mt-2 w-full border rounded-lg p-3"
                />

              </div>


              <div>

                <label className="font-semibold">

                  Rating

                </label>

                <input
                  type="number"
                  min="1"
                  max="5"
                  value={editRating}
                  onChange={(e) =>
                    setEditRating(
                      e.target.value
                    )
                  }
                  className="mt-2 w-full border rounded-lg p-3"
                />

              </div>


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


              <div>

                <label className="font-semibold">

                  Message

                </label>

                <textarea
                  rows="4"
                  value={editMessage}
                  onChange={(e) =>
                    setEditMessage(
                      e.target.value
                    )
                  }
                  className="mt-2 w-full border rounded-lg p-3 resize-none"
                />

              </div>


              <div className="flex gap-3 pt-3">

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
                >

                  Update Testimonial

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