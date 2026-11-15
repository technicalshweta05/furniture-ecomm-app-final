import {
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import {
  FaEdit,
  FaFilter
} from "react-icons/fa";

import BreadCrumb from "../../components/BreadCrumb";

import {
  CountryContext
} from "../../context/CountryContext";

import iziToast from "izitoast";


export default function ViewCountry() {

  const {
    countries,
    getCountries,
    deleteCountry,
    updateCountry,
    changeStatus,
  } = useContext(CountryContext);


  const [selected, setSelected] =
    useState([]);


  const [showSearch, setShowSearch] =
    useState(false);


  const [search, setSearch] =
    useState("");


  const [editData, setEditData] =
    useState(null);


  const [editCountry, setEditCountry] =
    useState("");


  const [editOrder, setEditOrder] =
    useState("");


  // GET COUNTRY DATA

  useEffect(() => {

    getCountries();

  }, []);


  // SEARCH

  const filteredCountries =
    useMemo(() => {

      return countries.filter((item) =>

        item.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

      );

    }, [
      countries,
      search
    ]);


  // SELECT

  const handleSelect = (id) => {

    if (
      selected.includes(id)
    ) {

      setSelected(
        selected.filter(
          (item) =>
            item !== id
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
        filteredCountries.length &&
      filteredCountries.length > 0
    ) {

      setSelected([]);

    }
    else {

      setSelected(
        filteredCountries.map(
          (item) =>
            item._id
        )
      );

    }

  };


  // DELETE

  const deleteSelected =
    async () => {

      if (
        selected.length === 0
      ) {

        iziToast.error({

          title: "Error",

          message:
            "Please select country",

          position:
            "topRight",

          backgroundColor:
            "#ffcccb"

        });

        return;

      }


      let res =
        await deleteCountry(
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
            "Country not deleted",

          position:
            "topRight",

          backgroundColor:
            "#ffcccb"

        });

        return;

      }


      setSelected([]);


      iziToast.success({

        title: "Success",

        message:
          "Country Deleted Successfully",

        position:
          "topRight",

        backgroundColor:
          "#90ee90"

      });

    };


  // CHANGE STATUS

  const handleChangeStatus =
    async () => {

      if (
        selected.length === 0
      ) {

        iziToast.error({

          title: "Error",

          message:
            "Please select country",

          position:
            "topRight",

          backgroundColor:
            "#ffcccb"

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
            "Country status not updated",

          position:
            "topRight",

          backgroundColor:
            "#ffcccb"

        });

        return;

      }


      setSelected([]);


      iziToast.success({

        title: "Success",

        message:
          "Status Changed Successfully",

        position:
          "topRight",

        backgroundColor:
          "#90ee90"

      });

    };


  // EDIT

  const handleEdit = (item) => {

    setEditData(item);

    setEditCountry(
      item.name
    );

    setEditOrder(
      item.order
    );

  };


  // UPDATE

  const handleUpdate =
    async (e) => {

      e.preventDefault();


      if (
        !editCountry.trim() ||
        !editOrder
      ) {

        iziToast.error({

          title: "Error",

          message:
            "Please fill all fields",

          position:
            "topRight",

          backgroundColor:
            "#ffcccb"

        });

        return;

      }


      let res =
        await updateCountry(

          editData._id,

          {
            name:
              editCountry,

            order:
              Number(editOrder)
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
            res?.error?.order ||
            res?.message ||
            "Country not updated",

          position:
            "topRight",

          backgroundColor:
            "#ffcccb"

        });

        return;

      }


      setEditData(null);

      setEditCountry("");

      setEditOrder("");


      iziToast.success({

        title: "Success",

        message:
          "Country Updated Successfully",

        position:
          "topRight",

        backgroundColor:
          "#90ee90"

      });

    };


  return (

    <>

      <BreadCrumb
        items={[
          "Home",
          "Location",
          "View"
        ]}
      />


      <div className="p-6">

        <div className="bg-white border border-slate-300 rounded-lg overflow-hidden">


          {/* Header */}

          <div className="bg-slate-100 border-b px-6 py-5 flex justify-between items-center">

            <h2 className="text-5xl font-semibold">

              View Country

            </h2>


            <div className="flex gap-3">


              <button
                onClick={() =>
                  setShowSearch(
                    !showSearch
                  )
                }
                className="w-14 h-14 rounded-lg bg-blue-600 text-white flex items-center justify-center"
              >

                <FaFilter size={22} />

              </button>


              <button
                onClick={
                  handleChangeStatus
                }
                className="bg-green-700 text-white px-8 rounded-lg text-2xl font-medium"
              >

                Change Status

              </button>


              <button
                onClick={
                  deleteSelected
                }
                className="bg-red-700 text-white px-8 rounded-lg text-2xl font-medium"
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
                placeholder="Search Country..."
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

              <thead>

                <tr className="border-b">


                  <th className="p-5 w-20">

                    <input
                      type="checkbox"
                      className="w-6 h-6"
                      checked={
                        filteredCountries.length > 0 &&
                        selected.length ===
                          filteredCountries.length
                      }
                      onChange={
                        handleSelectAll
                      }
                    />

                  </th>


                  <th className="text-left text-xl font-bold">

                    COUNTRY NAME

                  </th>


                  <th className="text-center text-xl font-bold">

                    ORDER

                  </th>


                  <th className="text-center text-xl font-bold">

                    STATUS

                  </th>


                  <th className="text-center text-xl font-bold">

                    ACTION

                  </th>


                </tr>

              </thead>


              <tbody>

                {filteredCountries.map(
                  (item) => (

                    <tr
                      key={item._id}
                      className="border-b hover:bg-gray-50"
                    >


                      <td className="p-5">

                        <input
                          type="checkbox"
                          className="w-6 h-6"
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


                      <td className="text-3xl py-8">

                        {item.name}

                      </td>


                      <td className="text-center text-2xl">

                        {item.order}

                      </td>


                      <td className="text-center">

                        <span
                          className={`px-6 py-2 rounded-lg text-white text-xl ${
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


                      <td className="text-center">

                        <button
                          onClick={() =>
                            handleEdit(
                              item
                            )
                          }
                          className="w-14 h-14 rounded-full bg-blue-600 text-white inline-flex justify-center items-center"
                        >

                          <FaEdit size={22} />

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


      {/* Update Modal */}

      {editData && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">

          <div className="bg-white rounded-lg shadow-lg w-[500px] p-6">


            <div className="flex justify-between items-center border-b pb-4">

              <h2 className="text-2xl font-semibold">

                Update Country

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


              {/* Country Name */}

              <div>

                <label className="font-semibold">

                  Country Name

                </label>


                <input
                  type="text"
                  value={editCountry}
                  onChange={(e) =>
                    setEditCountry(
                      e.target.value
                    )
                  }
                  className="mt-2 w-full border rounded-lg p-3"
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

                  Update Country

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