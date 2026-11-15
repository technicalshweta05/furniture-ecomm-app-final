import { useContext, useEffect, useMemo, useState } from "react";
import { FaFilter, FaTrash, FaEdit } from "react-icons/fa";
import { SubCategoryContext } from "../context/SubCategoryContext";
import { ParentCategoryContext } from "../context/ParentCategoryContext";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

export default function SubCategoryTable() {

  const {
    subCategories,
    getSubCategories,
    deleteSubCategory,
    updateSubCategory,
    changeStatus
  } = useContext(SubCategoryContext);

  const { categories } = useContext(ParentCategoryContext);


  const [selected, setSelected] = useState([]);

  const [showSearch, setShowSearch] = useState(false);

  const [search, setSearch] = useState("");

  const [showEdit, setShowEdit] = useState(false);

  const [editData, setEditData] = useState(null);

  const [editParentId, setEditParentId] = useState("");

  const [editName, setEditName] = useState("");

  const [editOrder, setEditOrder] = useState("");


  useEffect(() => {

    getSubCategories();

  }, []);


  const filteredData = useMemo(() => {

    return subCategories.filter(
      (item) =>
        item.parentName
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        item.name
          ?.toLowerCase()
          .includes(search.toLowerCase())
    );

  }, [subCategories, search]);


  const handleSelect = (id) => {

    if (selected.includes(id)) {

      setSelected(
        selected.filter(
          (item) => item !== id
        )
      );

    } else {

      setSelected([
        ...selected,
        id
      ]);

    }

  };


  const handleSelectAll = () => {

    if (
      selected.length === filteredData.length
    ) {

      setSelected([]);

    } else {

      setSelected(
        filteredData.map(
          (item) => item._id
        )
      );

    }

  };


  const deleteSelected = async () => {

    if (selected.length === 0) {

      iziToast.error({
        title: "Error",
        message: "Please select sub category",
        position: "topRight",
        backgroundColor: "#ffcccb"
      });

      return;

    }


    let res =
      await deleteSubCategory(selected);


    if (res.status) {

      iziToast.success({
        title: "Success",
        message: "Sub Category deleted successfully",
        position: "topRight",
        backgroundColor: "#90ee90"
      });

      setSelected([]);

    } else {

      iziToast.error({
        title: "Error",
        message:
          res.message ||
          "Sub Category not deleted",
        position: "topRight",
        backgroundColor: "#ffcccb"
      });

    }

  };


  const handleChangeStatus = async () => {

    if (selected.length === 0) {

      iziToast.error({
        title: "Error",
        message: "Please select sub category",
        position: "topRight",
        backgroundColor: "#ffcccb"
      });

      return;

    }


    let res =
      await changeStatus(selected);


    if (res.status) {

      iziToast.success({
        title: "Success",
        message: "Status changed successfully",
        position: "topRight",
        backgroundColor: "#90ee90"
      });

      setSelected([]);

    } else {

      iziToast.error({
        title: "Error",
        message:
          res.message ||
          "Status not updated",
        position: "topRight",
        backgroundColor: "#ffcccb"
      });

    }

  };


  // OPEN EDIT POPUP
  const openEdit = (item) => {

    setEditData(item);

    setEditParentId(
      item.parentId?._id ||
      item.parentId ||
      ""
    );

    setEditName(
      item.name || ""
    );

    setEditOrder(
      item.order || ""
    );

    setShowEdit(true);

  };


  // UPDATE
  const handleUpdate = async (e) => {

    e.preventDefault();


    if (
      !editParentId ||
      !editName ||
      !editOrder
    ) {

      iziToast.error({
        title: "Error",
        message: "Please fill all fields",
        position: "topRight",
        backgroundColor: "#ffcccb"
      });

      return;

    }


    let formData = new FormData();


    formData.append(
      "parentId",
      editParentId
    );


    formData.append(
      "name",
      editName
    );


    formData.append(
      "order",
      Number(editOrder)
    );


    // Image is optional during update
    if (editData?.newImage) {

      formData.append(
        "image",
        editData.newImage
      );

    }


    let res =
      await updateSubCategory(
        editData._id,
        formData
      );


    if (res.status) {

      iziToast.success({
        title: "Success",
        message:
          "Sub Category updated successfully",
        position: "topRight",
        backgroundColor: "#90ee90"
      });


      setShowEdit(false);

      setEditData(null);

      setEditParentId("");

      setEditName("");

      setEditOrder("");

      getSubCategories();

    } else {

      iziToast.error({
        title: "Error",
        message:
          res.message ||
          "Sub Category not updated",
        position: "topRight",
        backgroundColor: "#ffcccb"
      });

    }

  };


  return (
    <div className="bg-white border border-gray-300 rounded-lg shadow-sm overflow-hidden">

      {/* Header */}

      <div className="bg-gray-100 border-b px-6 py-5 flex justify-between items-center">

        <h2 className="text-4xl font-semibold">
          View Sub Category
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
            placeholder="Search Sub Category..."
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
                    filteredData.length > 0 &&
                    selected.length ===
                    filteredData.length
                  }
                  onChange={handleSelectAll}
                />

              </th>


              <th className="text-left">
                PARENT CATEGORY NAME
              </th>


              <th className="text-left">
                SUB CATEGORY NAME
              </th>


              <th className="text-left">
                IMAGE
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

            {filteredData.map((item) => (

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


                <td className="text-xl">
                  {item.parentName}
                </td>


                <td className="text-xl">
                  {item.name}
                </td>


                <td>

                  {item.image && (

                    <img
                      src={`http://localhost:8000/uploads/sub-category/${item.image}`}
                      alt={item.name}
                      className="w-14 h-14 rounded-full object-cover border"
                    />

                  )}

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
                      openEdit(item)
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


      {/* EDIT POPUP */}

      {showEdit && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white rounded-lg shadow-xl w-[600px] max-w-[90%]">

            <div className="bg-gray-100 border-b px-6 py-5 flex justify-between items-center">

              <h2 className="text-2xl font-semibold">
                Update Sub Category
              </h2>


              <button
                onClick={() =>
                  setShowEdit(false)
                }
                className="text-2xl text-gray-600"
              >
                ×
              </button>

            </div>


            <form
              onSubmit={handleUpdate}
              className="p-6"
            >

              <div className="mb-5">

                <label className="text-lg font-semibold">
                  Parent Category Name
                </label>


                <select
                  value={editParentId}
                  onChange={(e) =>
                    setEditParentId(
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-4 mt-2"
                >

                  <option value="">
                    Select Category
                  </option>


                  {categories.map((item) => (

                    <option
                      key={item._id}
                      value={item._id}
                    >
                      {item.name}
                    </option>

                  ))}

                </select>

              </div>


              <div className="mb-5">

                <label className="text-lg font-semibold">
                  Sub Category Name
                </label>


                <input
                  type="text"
                  value={editName}
                  onChange={(e) =>
                    setEditName(
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-4 mt-2"
                />

              </div>


              <div className="mb-5">

                <label className="text-lg font-semibold">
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
                  className="w-full border rounded-lg p-4 mt-2"
                />

              </div>


              <div className="flex justify-end gap-3">

                <button
                  type="button"
                  onClick={() =>
                    setShowEdit(false)
                  }
                  className="bg-gray-500 text-white px-6 py-3 rounded-lg"
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
                >
                  Update
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}