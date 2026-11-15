import { useContext, useEffect, useMemo, useState } from "react";
import { FaFilter, FaTrash, FaEdit } from "react-icons/fa";
import { MaterialContext } from "../context/MaterialContext";
import iziToast from "izitoast";

export default function MaterialTable() {

  const {
    materials,
    getMaterials,
    deleteMaterial,
    updateMaterial,
    changeStatus
  } = useContext(MaterialContext);


  const [selected, setSelected] = useState([]);

  const [showSearch, setShowSearch] = useState(false);

  const [search, setSearch] = useState("");


  const [editData, setEditData] = useState(null);

  const [editName, setEditName] = useState("");

  const [editOrder, setEditOrder] = useState("");


  // GET MATERIAL DATA
  useEffect(() => {

    getMaterials();

  }, []);


  const filteredMaterials = useMemo(() => {

    return materials.filter((item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [materials, search]);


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
      selected.length === filteredMaterials.length &&
      filteredMaterials.length > 0
    ) {

      setSelected([]);

    }
    else {

      setSelected(
        filteredMaterials.map(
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
        message: "Please select material",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    let res = await deleteMaterial(selected);


    if (!res || !res.status) {

      iziToast.error({
        title: "Error",
        message:
          res?.message ||
          "Material not deleted",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    setSelected([]);


    iziToast.success({
      title: "Success",
      message: "Material Deleted Successfully",
      position: "topRight",
      backgroundColor: "#90ee90",
    });

  };


  // EDIT
  const handleEdit = (item) => {

    setEditData(item);

    setEditName(item.name);

    setEditOrder(item.order);

  };


  // UPDATE
  const handleUpdate = async (e) => {

    e.preventDefault();


    if (
      !editName.trim() ||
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


    let res = await updateMaterial(
      editData._id,
      {
        name: editName,
        order: Number(editOrder),
      }
    );


    if (!res || !res.status) {

      iziToast.error({
        title: "Error",
        message:
          res?.message ||
          "Material not updated",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    setEditData(null);

    setEditName("");

    setEditOrder("");


    iziToast.success({
      title: "Success",
      message: "Material Updated Successfully",
      position: "topRight",
      backgroundColor: "#90ee90",
    });

  };


  // CHANGE STATUS
  const handleChangeStatus = async () => {

    if (selected.length === 0) {

      iziToast.error({
        title: "Error",
        message: "Please select material",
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
          "Material status not updated",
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


  return (
    <div className="bg-white border border-gray-300 rounded-lg shadow-sm overflow-hidden">

      {/* Header */}

      <div className="bg-gray-100 border-b px-6 py-5 flex justify-between items-center">

        <h2 className="text-4xl font-semibold">
          View Material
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
            placeholder="Search Material..."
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

          <thead>

            <tr className="border-b">

              <th className="p-5">

                <input
                  type="checkbox"
                  checked={
                    filteredMaterials.length > 0 &&
                    selected.length ===
                      filteredMaterials.length
                  }
                  onChange={handleSelectAll}
                />

              </th>


              <th className="text-left">
                MATERIAL NAME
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

            {filteredMaterials.map((item) => (

              <tr
                key={item._id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-5">

                  <input
                    type="checkbox"
                    checked={selected.includes(
                      item._id
                    )}
                    onChange={() =>
                      handleSelect(item._id)
                    }
                  />

                </td>


                <td className="text-xl font-medium">
                  {item.name}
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
                Update Material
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

              {/* Material Name */}

              <div>

                <label className="font-semibold">
                  Material Name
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
                  Update Material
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