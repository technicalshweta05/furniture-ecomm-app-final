import {
    useContext,
    useEffect,
    useState
} from "react";

import {
    FaEdit,
    FaFilter
} from "react-icons/fa";

import {
    MdDelete
} from "react-icons/md";

import iziToast from "izitoast";

import {
    WhyChooseUsContext
} from "../context/WhyChooseUsContext";


export default function WhyChooseUsTable() {


    const {

        whyChooseUs,

        getWhyChooseUs,

        deleteWhyChooseUs,

        changeStatus,

        updateWhyChooseUs

    } =
        useContext(
            WhyChooseUsContext
        );


    const [showSearch, setShowSearch] =
        useState(false);


    const [search, setSearch] =
        useState("");


    const [selected, setSelected] =
        useState([]);


    const [showEdit, setShowEdit] =
        useState(false);


    const [editData, setEditData] =
        useState(null);


    const [editTitle, setEditTitle] =
        useState("");


    const [editDescription, setEditDescription] =
        useState("");


    const [editOrder, setEditOrder] =
        useState("");


    const [editImage, setEditImage] =
        useState(null);


    // GET DATA

    useEffect(() => {

        getWhyChooseUs();

    }, []);


    // SEARCH

    const filteredData =
        whyChooseUs.filter(
            item =>

                item.title
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )

                ||

                item.description
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )
        );


    // SELECT ALL

    const handleSelectAll =
        (e) => {

            if (e.target.checked) {

                setSelected(
                    filteredData.map(
                        item => item._id
                    )
                );

            }
            else {

                setSelected([]);

            }

        };


    // SELECT ONE

    const handleSelect =
        (id) => {

            if (
                selected.includes(id)
            ) {

                setSelected(
                    selected.filter(
                        item =>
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


    // DELETE

    const handleDelete =
        async () => {

            if (
                selected.length === 0
            ) {

                iziToast.error({

                    title: "Error",

                    message:
                        "Please select at least one record",

                    position: "topRight",

                    backgroundColor:
                        "#ffcccb"

                });

                return;

            }


            let res =
                await deleteWhyChooseUs(
                    selected
                );


            if (res.status) {

                iziToast.success({

                    title: "Success",

                    message:
                        "Why Choose Us deleted successfully",

                    position: "topRight",

                    backgroundColor:
                        "#90ee90"

                });


                setSelected([]);

            }
            else {

                iziToast.error({

                    title: "Error",

                    message:
                        res.message ||
                        "Why Choose Us not deleted",

                    position: "topRight",

                    backgroundColor:
                        "#ffcccb"

                });

            }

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
                        "Please select at least one record",

                    position: "topRight",

                    backgroundColor:
                        "#ffcccb"

                });

                return;

            }


            let res =
                await changeStatus(
                    selected
                );


            if (res.status) {

                iziToast.success({

                    title: "Success",

                    message:
                        "Status updated successfully",

                    position: "topRight",

                    backgroundColor:
                        "#90ee90"

                });

            }
            else {

                iziToast.error({

                    title: "Error",

                    message:
                        res.message ||
                        "Status not updated",

                    position: "topRight",

                    backgroundColor:
                        "#ffcccb"

                });

            }

        };


    // EDIT

    const handleEdit =
        (item) => {

            setEditData(item);

            setEditTitle(
                item.title
            );

            setEditDescription(
                item.description
            );

            setEditOrder(
                item.order
            );

            setEditImage(null);

            setShowEdit(true);

        };


    // UPDATE

    const handleUpdate =
        async (e) => {

            e.preventDefault();


            if (
                !editTitle ||
                !editOrder ||
                !editDescription
            ) {

                iziToast.error({

                    title: "Error",

                    message:
                        "Please fill all required fields",

                    position: "topRight",

                    backgroundColor:
                        "#ffcccb"

                });

                return;

            }


            let data =
                new FormData();


            data.append(
                "title",
                editTitle
            );


            data.append(
                "description",
                editDescription
            );


            data.append(
                "order",
                editOrder
            );


            if (editImage) {

                data.append(
                    "image",
                    editImage.file
                );

            }


            let res =
                await updateWhyChooseUs(

                    editData._id,

                    data

                );


            if (res.status) {

                iziToast.success({

                    title: "Success",

                    message:
                        "Why Choose Us updated successfully",

                    position: "topRight",

                    backgroundColor:
                        "#90ee90"

                });


                setShowEdit(false);

                setEditData(null);

                setEditImage(null);

            }
            else {

                iziToast.error({

                    title: "Error",

                    message:
                        res.message ||
                        "Why Choose Us not updated",

                    position: "topRight",

                    backgroundColor:
                        "#ffcccb"

                });

            }

        };


    return (

        <div className="bg-white border rounded-lg overflow-hidden">


            {/* Header */}

            <div className="bg-slate-100 border-b px-6 py-4 flex justify-between items-center">

                <h2 className="text-4xl font-semibold">

                    View Testimonial

                </h2>


                <div className="flex gap-4">


                    <button
                        onClick={() =>
                            setShowSearch(
                                !showSearch
                            )
                        }
                        className="bg-blue-600 text-white w-12 h-12 rounded-lg flex justify-center items-center"
                    >

                        <FaFilter />

                    </button>


                    <button
                        onClick={
                            handleChangeStatus
                        }
                        className="bg-green-700 text-white px-6 rounded-lg font-semibold"
                    >

                        Change Status

                    </button>


                    <button
                        onClick={
                            handleDelete
                        }
                        className="bg-red-600 text-white px-6 rounded-lg font-semibold"
                    >

                        Delete

                    </button>


                </div>

            </div>


            {/* Search */}

            {showSearch && (

                <div className="border-b p-5 bg-gray-50">

                    <input
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        className="border rounded-lg px-4 py-3 w-96 outline-none"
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
                                    onChange={
                                        handleSelectAll
                                    }
                                />

                            </th>


                            <th className="text-left font-bold">

                                TITLE

                            </th>


                            <th className="text-left font-bold">

                                IMAGE

                            </th>


                            <th className="text-left font-bold">

                                DESCRIPTION

                            </th>


                            <th className="text-left font-bold">

                                ORDER

                            </th>


                            <th className="text-left font-bold">

                                STATUS

                            </th>


                            <th className="text-left font-bold">

                                ACTION

                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {filteredData.map(
                            (item) => (

                                <tr
                                    key={
                                        item._id
                                    }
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


                                    <td className="font-medium text-xl">

                                        {item.title}

                                    </td>


                                    <td>

                                        <img
                                            src={
                                                item.image
                                                    ? `http://localhost:8000/uploads/why-choose-us/${item.image}`
                                                    : "https://via.placeholder.com/45"
                                            }
                                            className="w-12 h-12 rounded-full border object-cover"
                                            alt=""
                                        />

                                    </td>


                                    <td className="text-gray-600">

                                        {item.description}

                                    </td>


                                    <td>

                                        {item.order}

                                    </td>


                                    <td>

                                        <span
                                            className={`px-5 py-2 rounded-lg text-white font-semibold ${
                                                item.status
                                                    ? "bg-green-500"
                                                    : "bg-red-500"
                                            }`}
                                        >

                                            {item.status
                                                ? "Active"
                                                : "Deactive"
                                            }

                                        </span>

                                    </td>


                                    <td>

                                        <button
                                            onClick={() =>
                                                handleEdit(
                                                    item
                                                )
                                            }
                                            className="bg-blue-600 text-white w-12 h-12 rounded-full flex justify-center items-center hover:bg-blue-700"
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


            {/* EDIT POPUP */}

            {showEdit && (

                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

                    <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6">

                        <div className="flex justify-between items-center border-b pb-4 mb-5">

                            <h2 className="text-2xl font-semibold">

                                Update Why Choose Us

                            </h2>


                            <button
                                type="button"
                                onClick={() =>
                                    setShowEdit(false)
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
                        >

                            <div className="space-y-5">


                                <div>

                                    <label className="font-semibold block mb-2">

                                        Title

                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            editTitle
                                        }
                                        onChange={(e) =>
                                            setEditTitle(
                                                e.target.value
                                            )
                                        }
                                        className="w-full border rounded-lg px-4 py-3"
                                    />

                                </div>


                                <div>

                                    <label className="font-semibold block mb-2">

                                        Order

                                    </label>

                                    <input
                                        type="number"
                                        value={
                                            editOrder
                                        }
                                        onChange={(e) =>
                                            setEditOrder(
                                                e.target.value
                                            )
                                        }
                                        className="w-full border rounded-lg px-4 py-3"
                                    />

                                </div>


                                <div>

                                    <label className="font-semibold block mb-2">

                                        Description

                                    </label>

                                    <textarea
                                        rows="5"
                                        value={
                                            editDescription
                                        }
                                        onChange={(e) =>
                                            setEditDescription(
                                                e.target.value
                                            )
                                        }
                                        className="w-full border rounded-lg px-4 py-3 resize-none"
                                    />

                                </div>


                                <div>

                                    <label className="font-semibold block mb-2">

                                        Image

                                    </label>

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {

                                            let file =
                                                e.target.files[0];

                                            if (file) {

                                                setEditImage({

                                                    file,

                                                    preview:
                                                        URL.createObjectURL(
                                                            file
                                                        )

                                                });

                                            }

                                        }}
                                        className="w-full border rounded-lg px-4 py-3"
                                    />

                                </div>


                            </div>


                            <div className="flex gap-3 mt-6">

                                <button
                                    type="submit"
                                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
                                >

                                    Update

                                </button>


                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowEdit(false)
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