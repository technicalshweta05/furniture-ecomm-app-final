import { useContext, useEffect, useMemo, useState } from "react";
import { FaFilter, FaTrash, FaEdit } from "react-icons/fa";
import { ColorContext } from "../context/ColorContext";
import iziToast from "izitoast";


export default function ColorTable() {

  const {
    colors,
    getColors,
    updateColor,
    deleteColor,
    changeStatus
  } = useContext(ColorContext);


  const [selected, setSelected] = useState([]);

  const [showSearch, setShowSearch] = useState(false);

  const [search, setSearch] = useState("");


  const [editData, setEditData] = useState(null);

  const [editName, setEditName] = useState("");

  const [editCode, setEditCode] = useState("");

  const [editOrder, setEditOrder] = useState("");


  // GET COLORS
  useEffect(() => {

    getColors();

  }, []);


  // SEARCH
  const filteredColors = useMemo(() => {

    return colors.filter((item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [colors, search]);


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
      filteredColors.length
    ) {

      setSelected([]);

    }
    else {

      setSelected(
        filteredColors.map(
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
        message: "Please select color",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    let res = await deleteColor(selected);


    if (res.status) {

      setSelected([]);

      iziToast.success({
        title: "Success",
        message: "Color Deleted Successfully",
        position: "topRight",
        backgroundColor: "#90ee90",
      });

    }
    else {

      iziToast.error({
        title: "Error",
        message: res.message || "Color not deleted",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

    }

  };


  // EDIT
  const handleEdit = (item) => {

    setEditData(item);

    setEditName(item.name);

    setEditCode(item.code);

    setEditOrder(item.order);

  };


  // UPDATE
  const handleUpdate = async (e) => {

    e.preventDefault();


    if (
      !editName ||
      !editCode ||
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


    let res = await updateColor(
      editData._id,
      {
        name: editName,
        code: editCode,
        order: Number(editOrder)
      }
    );


    if (res.status) {

      setEditData(null);

      iziToast.success({
        title: "Success",
        message: "Color Updated Successfully",
        position: "topRight",
        backgroundColor: "#90ee90",
      });

    }
    else {

      iziToast.error({
        title: "Error",
        message: res.message || "Color not updated",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

    }

  };


  // CHANGE STATUS
  const handleChangeStatus = async () => {

    if (selected.length === 0) {

      iziToast.error({
        title: "Error",
        message: "Please select color",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    let res = await changeStatus(selected);


    if (res.status) {

      setSelected([]);

      iziToast.success({
        title: "Success",
        message: "Status Changed Successfully",
        position: "topRight",
        backgroundColor: "#90ee90",
      });

    }
    else {

      iziToast.error({
        title: "Error",
        message:
          res.message ||
          "Color status not updated",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

    }

  };


  return (

    <div className="bg-white rounded-lg border border-gray-300 shadow-sm overflow-hidden">


      {/* Header */}

      <div className="bg-gray-100 border-b flex justify-between items-center px-6 py-5">

        <h2 className="text-4xl font-semibold">
          View Color
        </h2>


        <div className="flex gap-3">


          <button
            onClick={() =>
              setShowSearch(!showSearch)
            }
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-md"
          >

            <FaFilter />

          </button>


          <button
            onClick={handleChangeStatus}
            className="bg-green-600 hover:bg-green-700 text-white px-6 rounded-md"
          >
            Change Status
          </button>


          <button
            onClick={deleteSelected}
            className="bg-red-600 hover:bg-red-700 text-white px-6 rounded-md flex items-center gap-2"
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
            placeholder="Search Color..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="border rounded-md px-4 py-3 w-96 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

      )}


      {/* Table */}

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">


              <th className="p-5">

                <input
                  type="checkbox"
                  checked={
                    filteredColors.length > 0 &&
                    selected.length ===
                    filteredColors.length
                  }
                  onChange={handleSelectAll}
                />

              </th>


              <th className="text-left">
                COLOR NAME
              </th>


              <th className="text-left">
                CODE
              </th>


              <th className="text-left">
                ORDER
              </th>


              <th className="text-left">
                STATUS
              </th>


              <th className="text-center">
                ACTION
              </th>


            </tr>

          </thead>


          <tbody>


            {filteredColors.map((item) => (

              <tr
                key={item._id}
                className="border-b hover:bg-gray-50"
              >


                <td className="p-5">

                  <input
                    type="checkbox"
                    checked={
                      selected.includes(item._id)
                    }
                    onChange={() =>
                      handleSelect(item._id)
                    }
                  />

                </td>


                <td className="font-medium text-xl">

                  {item.name}

                </td>


                <td className="text-gray-600">

                  <div className="flex items-center gap-3">

                    <div
                      className="w-6 h-6 rounded border"
                      style={{
                        background: item.code,
                      }}
                    />

                    {item.code}

                  </div>

                </td>


                <td>

                  {item.order}

                </td>


                <td>

                  <span
                    className={`px-5 py-2 rounded-md text-white ${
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
                      handleEdit(item)
                    }
                    className="w-11 h-11 rounded-full bg-blue-600 text-white"
                  >

                    <FaEdit className="mx-auto" />

                  </button>

                </td>


              </tr>

            ))}


          </tbody>

        </table>

      </div>


      {/* Update Modal */}

      {editData && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">


          <div className="bg-white rounded-lg shadow-lg w-[500px] p-6">


            <div className="flex justify-between items-center border-b pb-4">

              <h2 className="text-2xl font-semibold">
                Update Color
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


              {/* Color Name */}

              <div>

                <label className="font-semibold">
                  Color Name
                </label>


                <input
                  type="text"
                  value={editName}
                  onChange={(e) =>
                    setEditName(e.target.value)
                  }
                  className="mt-2 w-full border rounded-lg p-3"
                />

              </div>


              {/* Color Code */}

              <div>

                <label className="font-semibold">
                  Color Code
                </label>


                <div className="flex gap-3 mt-2">


                  <input
                    type="color"
                    value={editCode}
                    onChange={(e) =>
                      setEditCode(e.target.value)
                    }
                    className="w-16 h-12 border rounded"
                  />


                  <input
                    type="text"
                    value={editCode}
                    onChange={(e) =>
                      setEditCode(e.target.value)
                    }
                    className="flex-1 border rounded-lg p-3"
                  />


                </div>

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
                    setEditOrder(e.target.value)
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
                  Update Color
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


    </div>

  );

}