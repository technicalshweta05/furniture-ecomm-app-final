import {
    useContext,
    useEffect,
    useState
} from "react";

import {
    FaEdit,
    FaTrash,
    FaFilter
} from "react-icons/fa";

import BreadCrumb from "../../components/BreadCrumb";

import iziToast from "izitoast";

import {
    SliderContext
} from "../../context/SliderContext";


export default function ViewSlider() {

    const {

        sliders,

        getSliders,

        deleteSlider,

        changeStatus,

        updateSlider

    } =
        useContext(
            SliderContext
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


    const [editOrder, setEditOrder] =
        useState("");


    const [editImage, setEditImage] =
        useState(null);


    // GET DATA

    useEffect(() => {

        getSliders();

    }, []);


    // SEARCH

    const filteredRows =
        sliders.filter(
            item =>
                item.title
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
                    filteredRows.map(
                        item =>
                            item._id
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
                        "Please select at least one slider",

                    position: "topRight",

                    backgroundColor:
                        "#ffcccb"

                });

                return;

            }


            let res =
                await deleteSlider(
                    selected
                );


            if (res.status) {

                iziToast.success({

                    title: "Success",

                    message:
                        "Slider deleted successfully",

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
                        "Slider not deleted",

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
                        "Please select at least one slider",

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
                        "Slider status updated successfully",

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
                        "Slider status not updated",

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
                !editOrder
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
                "order",
                editOrder
            );


            if (editImage) {

                data.append(
                    "image",
                    editImage
                );

            }


            let res =
                await updateSlider(

                    editData._id,

                    data

                );


            if (res.status) {

                iziToast.success({

                    title: "Success",

                    message:
                        "Slider updated successfully",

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
                        "Slider not updated",

                    position: "topRight",

                    backgroundColor:
                        "#ffcccb"

                });

            }

        };


    return (

        <>

            <BreadCrumb
                items={[
                    "Home",
                    "Slider",
                    "View",
                ]}
            />


            <div className="p-6">

                <div className="bg-white border rounded-lg overflow-hidden">


                    {/* Header */}

                    <div className="bg-slate-100 border-b px-6 py-5 flex justify-between items-center">

                        <h2 className="text-5xl font-semibold">

                            View Slider

                        </h2>


                        <div className="flex gap-3">


                            <button
                                onClick={() =>
                                    setShowSearch(
                                        !showSearch
                                    )
                                }
                                className="w-14 h-14 rounded-lg bg-blue-600 text-white flex justify-center items-center"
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
                                    handleDelete
                                }
                                className="bg-red-700 text-white px-8 rounded-lg text-2xl font-medium"
                            >

                                Delete

                            </button>


                        </div>

                    </div>


                    {/* SEARCH */}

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

                                <tr className="border-b text-left">


                                    <th className="p-5">

                                        <input
                                            type="checkbox"
                                            className="w-6 h-6"
                                            checked={
                                                filteredRows.length > 0 &&
                                                selected.length ===
                                                filteredRows.length
                                            }
                                            onChange={
                                                handleSelectAll
                                            }
                                        />

                                    </th>


                                    <th className="p-5 text-xl font-bold">

                                        NAME

                                    </th>


                                    <th className="p-5 text-xl font-bold text-center">

                                        IMAGE

                                    </th>


                                    <th className="p-5 text-xl font-bold text-center">

                                        ORDER

                                    </th>


                                    <th className="p-5 text-xl font-bold text-center">

                                        STATUS

                                    </th>


                                    <th className="p-5 text-xl font-bold text-center">

                                        ACTION

                                    </th>


                                </tr>

                            </thead>


                            <tbody>

                                {filteredRows.map(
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


                                            <td className="p-5 text-3xl">

                                                {item.title}

                                            </td>


                                            <td className="p-5">

                                                <div className="flex justify-center">

                                                    <img
                                                        src={
                                                            item.image
                                                                ? `http://localhost:8000/uploads/slider/${item.image}`
                                                                : "https://picsum.photos/60"
                                                        }
                                                        alt=""
                                                        className="w-14 h-14 rounded-full object-cover"
                                                    />

                                                </div>

                                            </td>


                                            <td className="p-5 text-center text-2xl">

                                                {item.order}

                                            </td>


                                            <td className="p-5 text-center">

                                                <span
                                                    className={`px-6 py-2 rounded-lg text-white text-xl ${
                                                        item.status
                                                            ? "bg-green-500"
                                                            : "bg-red-500"
                                                    }`}
                                                >

                                                    {
                                                        item.status
                                                            ? "Active"
                                                            : "Deactive"
                                                    }

                                                </span>

                                            </td>


                                            <td className="p-5">

                                                <div className="flex justify-center">

                                                    <button
                                                        onClick={() =>
                                                            handleEdit(
                                                                item
                                                            )
                                                        }
                                                        className="w-14 h-14 rounded-full bg-blue-600 text-white flex justify-center items-center"
                                                    >

                                                        <FaEdit size={22} />

                                                    </button>

                                                </div>

                                            </td>


                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>


                </div>

            </div>


            {/* EDIT POPUP */}

            {showEdit && (

                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

                    <div className="bg-white rounded-lg shadow-xl w-full max-w-xl p-6">

                        <div className="flex justify-between items-center border-b pb-4 mb-5">

                            <h2 className="text-2xl font-semibold">

                                Update Slider

                            </h2>


                            <button
                                type="button"
                                onClick={() =>
                                    setShowEdit(false)
                                }
                                className="text-gray-500 text-3xl"
                            >

                                ×

                            </button>

                        </div>


                        <form
                            onSubmit={
                                handleUpdate
                            }
                        >


                            <div className="mb-5">

                                <label className="block font-semibold mb-2">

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


                            <div className="mb-5">

                                <label className="block font-semibold mb-2">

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


                            <div className="mb-5">

                                <label className="block font-semibold mb-2">

                                    Image

                                </label>


                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {

                                        setEditImage(
                                            e.target.files[0]
                                        );

                                    }}
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                            <div className="flex gap-3">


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

        </>

    );

}