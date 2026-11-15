import {
    useContext,
    useEffect,
    useMemo,
    useState
} from "react";

import {
    FaTrash,
    FaEdit,
    FaFilter
} from "react-icons/fa";

import iziToast from "izitoast";

import ProductModal from "./ProductModal";

import { ProductContext }
    from "../context/ProductContext";

import { ParentCategoryContext }
    from "../context/ParentCategoryContext";

import { SubCategoryContext }
    from "../context/SubCategoryContext";

import { SubSubCategoryContext }
    from "../context/SubSubCategoryContext";

import { MaterialContext }
    from "../context/MaterialContext";

import { ColorContext }
    from "../context/ColorContext";


export default function ProductTable() {


    const {
        products,
        getProducts,
        deleteProduct,
        updateProduct,
        changeStatus
    } =
        useContext(ProductContext);


    const {
        categories
    } =
        useContext(ParentCategoryContext);


    const {
        subCategories
    } =
        useContext(SubCategoryContext);


    const {
        subSubCategories
    } =
        useContext(SubSubCategoryContext);


    const {
        materials
    } =
        useContext(MaterialContext);


    const {
        colors
    } =
        useContext(ColorContext);


    const [
        selectedProduct,
        setSelectedProduct
    ] = useState(null);


    const [
        selectedIds,
        setSelectedIds
    ] = useState([]);


    const [
        showSearch,
        setShowSearch
    ] = useState(false);


    const [
        search,
        setSearch
    ] = useState("");


    const [
        editProduct,
        setEditProduct
    ] = useState(null);


    // GET PRODUCTS

    useEffect(() => {

        getProducts();

    }, []);


    // SEARCH

    const filteredProducts =
        useMemo(() => {

            let value =
                search
                    .toLowerCase()
                    .trim();


            if (!value) {

                return products;

            }


            return products.filter(
                item =>

                    item.name
                        ?.toLowerCase()
                        .includes(value)

                    ||

                    item.description
                        ?.toLowerCase()
                        .includes(value)

            );

        }, [
            products,
            search
        ]);


    // SELECT ALL

    const handleSelectAll = (e) => {

        if (e.target.checked) {

            setSelectedIds(
                filteredProducts.map(
                    item => item._id
                )
            );

        }
        else {

            setSelectedIds([]);

        }

    };


    // SELECT ONE

    const handleSelect = (id) => {

        setSelectedIds(
            prev =>

                prev.includes(id)

                    ? prev.filter(
                        item => item !== id
                    )

                    : [
                        ...prev,
                        id
                    ]
        );

    };


    // DELETE

    const handleDelete = async () => {

        if (selectedIds.length === 0) {

            iziToast.error({

                title: "Error",

                message:
                    "Please select product",

                position: "topRight",

                backgroundColor:
                    "#ffcccb"

            });

            return;

        }


        let res =
            await deleteProduct(
                selectedIds
            );


        if (res.status) {

            iziToast.success({

                title: "Success",

                message:
                    "Product deleted successfully",

                position: "topRight",

                backgroundColor:
                    "#90ee90"

            });


            setSelectedIds([]);

        }
        else {

            iziToast.error({

                title: "Error",

                message:
                    res.message ||
                    "Product not deleted",

                position: "topRight",

                backgroundColor:
                    "#ffcccb"

            });

        }

    };

    const handleDeleteSingle = async (id) => {

    let res =
        await deleteProduct([id]);


    if (res.status) {

        iziToast.success({

            title: "Success",

            message:
                "Product deleted successfully",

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
                "Product not deleted",

            position: "topRight",

            backgroundColor:
                "#ffcccb"

        });

    }

};

    // STATUS

    const handleStatus = async () => {

        if (selectedIds.length === 0) {

            iziToast.error({

                title: "Error",

                message:
                    "Please select product",

                position: "topRight",

                backgroundColor:
                    "#ffcccb"

            });

            return;

        }


        let res =
            await changeStatus(
                selectedIds
            );


        if (res.status) {

            iziToast.success({

                title: "Success",

                message:
                    "Product status updated successfully",

                position: "topRight",

                backgroundColor:
                    "#90ee90"

            });

            setSelectedIds([]);

        }
        else {

            iziToast.error({

                title: "Error",

                message:
                    res.message ||
                    "Product status not updated",

                position: "topRight",

                backgroundColor:
                    "#ffcccb"

            });

        }

    };


    // EDIT OPEN

    const handleEdit = (item) => {

        setEditProduct({

            ...item,

            productName:
                item.name,

            parentCategory:
                item.parent,

            subCategory:
                item.subCategory,

            subSubCategory:
                item.subSubCategory,

            material:
                item.material || [],

            color:
                item.color || [],

            stock:
                item.stocks,

            bestSelling:
                item.bestSelling
                    ? "Yes"
                    : "No"

        });

    };


    // EDIT CHANGE

    const handleEditChange = (e) => {

        setEditProduct({

            ...editProduct,

            [e.target.name]:
                e.target.value

        });

    };


    // EDIT MULTIPLE

    const handleEditMultiple = (e) => {

        let values =
            Array.from(
                e.target.selectedOptions,
                option => option.value
            );


        setEditProduct({

            ...editProduct,

            [e.target.name]:
                values

        });

    };


    // UPDATE

    const handleUpdate = async (e) => {

        e.preventDefault();


        let data =
            new FormData();


        data.append(
            "productName",
            editProduct.productName
        );


        data.append(
            "parentCategory",
            editProduct.parentCategory
        );


        data.append(
            "subCategory",
            editProduct.subCategory
        );


        data.append(
            "subSubCategory",
            editProduct.subSubCategory
        );


        editProduct.material.forEach(
            item => {

                data.append(
                    "material",
                    item
                );

            }
        );


        editProduct.color.forEach(
            item => {

                data.append(
                    "color",
                    item
                );

            }
        );


        data.append(
            "productType",
            editProduct.productType
        );


        data.append(
            "bestSelling",
            editProduct.bestSelling
        );


        data.append(
            "actualPrice",
            editProduct.actualPrice
        );


        data.append(
            "salePrice",
            editProduct.salePrice
        );


        data.append(
            "stock",
            editProduct.stock
        );


        data.append(
            "order",
            editProduct.order
        );


        data.append(
            "description",
            editProduct.description
        );


        let res =
            await updateProduct(
                editProduct._id,
                data
            );


        if (res.status) {

            iziToast.success({

                title: "Success",

                message:
                    "Product updated successfully",

                position: "topRight",

                backgroundColor:
                    "#90ee90"

            });


            setEditProduct(null);

        }
        else {

            iziToast.error({

                title: "Error",

                message:
                    res.message ||
                    "Product not updated",

                position: "topRight",

                backgroundColor:
                    "#ffcccb"

            });

        }

    };


    // IMAGE URL

    const imageUrl = (image) => {

        if (!image) {

            return "";

        }

        if (
            image.startsWith("http")
        ) {

            return image;

        }

        return (
            "http://localhost:8000/uploads/product/" +
            image
        );

    };


    return (

        <>

            <div className="bg-white rounded-lg border overflow-hidden">


                {/* HEADER */}

                <div className="flex justify-between items-center px-6 py-5 bg-slate-100 border-b">

                    <h2 className="text-4xl font-semibold">

                        Product Items

                    </h2>


                    <div className="flex gap-3">


                        <button
                            onClick={() =>
                                setShowSearch(
                                    !showSearch
                                )
                            }
                            className="w-12 h-12 rounded-lg bg-blue-600 text-white flex items-center justify-center"
                        >

                            <FaFilter />

                        </button>


                        <button
                            onClick={handleStatus}
                            className="bg-green-700 text-white px-6 rounded-lg font-semibold"
                        >

                            Change Status

                        </button>


                        <button
                            onClick={handleDelete}
                            className="bg-red-600 text-white px-6 rounded-lg font-semibold"
                        >

                            Delete

                        </button>


                    </div>

                </div>


                {/* SEARCH */}

                {showSearch && (

                    <div className="p-5 border-b bg-gray-50">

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


                {/* TABLE */}

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>

                            <tr className="border-b text-left">


                                <th className="p-5">

                                    <input
                                        type="checkbox"
                                        checked={
                                            filteredProducts.length > 0 &&
                                            selectedIds.length ===
                                            filteredProducts.length
                                        }
                                        onChange={
                                            handleSelectAll
                                        }
                                    />

                                </th>


                                <th className="p-5 font-bold">

                                    S.NO.

                                </th>


                                <th className="p-5 font-bold">

                                    PRODUCT NAME

                                </th>


                                <th className="p-5 font-bold">

                                    DESCRIPTION

                                </th>


                                <th className="p-5 font-bold">

                                    SHORT DESCRIPTION

                                </th>


                                <th className="p-5 font-bold">

                                    THUMBNAIL

                                </th>


                                <th className="p-5 font-bold">

                                    ACTION

                                </th>


                                <th className="p-5 font-bold">

                                    STATUS

                                </th>


                            </tr>

                        </thead>


                        <tbody>

                            {filteredProducts.map(
                                (item, index) => (

                                    <tr
                                        key={item._id}
                                        className="border-b hover:bg-gray-50"
                                    >


                                        <td className="p-5">

                                            <input
                                                type="checkbox"
                                                checked={
                                                    selectedIds.includes(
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


                                        <td className="p-5">

                                            {index + 1}

                                        </td>


                                        <td className="p-5 font-medium">

                                            {item.name}

                                        </td>


                                        <td className="p-5">

                                            <p className="text-gray-600">

                                                {item.description
                                                    ?.replace(
                                                        /<[^>]+>/g,
                                                        ""
                                                    )
                                                    .substring(
                                                        0,
                                                        40
                                                    )}

                                                ...

                                            </p>


                                            <button
                                                onClick={() =>
                                                    setSelectedProduct(
                                                        item
                                                    )
                                                }
                                                className="text-blue-600 mt-2 hover:underline"
                                            >

                                                Read More

                                            </button>

                                        </td>


                                        <td className="p-5">

                                            <p className="text-gray-600">

                                                {item.name}

                                            </p>


                                            <button
                                                onClick={() =>
                                                    setSelectedProduct(
                                                        item
                                                    )
                                                }
                                                className="text-blue-600 mt-2 hover:underline"
                                            >

                                                Read More

                                            </button>

                                        </td>


                                        <td className="p-5">

                                            <img
                                                src={
                                                    imageUrl(
                                                        item.image
                                                    )
                                                }
                                                alt={
                                                    item.name
                                                }
                                                className="w-20 h-20 object-cover rounded-lg border"
                                            />

                                        </td>


                                        <td className="p-5">

                                            <div className="flex items-center gap-4 text-xl">


                                                <button
                                                    onClick={
                                                        () =>
                                                            handleDeleteSingle(
                                                                item._id
                                                            )
                                                    }
                                                    className="text-red-500 hover:scale-110 duration-200"
                                                >

                                                    <FaTrash />

                                                </button>


                                                <span className="text-gray-400">

                                                    |

                                                </span>


                                                <button
                                                    onClick={() =>
                                                        handleEdit(
                                                            item
                                                        )
                                                    }
                                                    className="text-yellow-500 hover:scale-110 duration-200"
                                                >

                                                    <FaEdit />

                                                </button>


                                            </div>

                                        </td>


                                        <td className="p-5">

                                            <span
                                                className={`px-4 py-2 rounded-lg text-white font-medium ${
                                                    item.status
                                                        ? "bg-green-500"
                                                        : "bg-red-500"
                                                }`}
                                            >

                                                {
                                                    item.status
                                                        ? "Active"
                                                        : "Inactive"
                                                }

                                            </span>

                                        </td>


                                    </tr>

                                )
                            )}


                        </tbody>

                    </table>

                </div>

            </div>


            {/* READ MORE */}

            {selectedProduct && (

                <ProductModal

                    product={{
                        ...selectedProduct,

                        thumbnail:
                            imageUrl(
                                selectedProduct.image
                            ),

                        gallery:
                            selectedProduct.galleryImages
                                ?.map(
                                    image =>
                                        imageUrl(
                                            image
                                        )
                                ),

                        price:
                            selectedProduct.actualPrice,

                        stock:
                            selectedProduct.stocks,

                        category:
                            selectedProduct.name,

                        material:
                            selectedProduct.material,

                        color:
                            selectedProduct.color

                    }}

                    onClose={() =>
                        setSelectedProduct(
                            null
                        )
                    }

                />

            )}


            {/* EDIT MODAL */}

            {editProduct && (

                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-6">

                    <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">


                        <div className="bg-slate-100 border-b px-6 py-5 flex justify-between items-center">

                            <h2 className="text-3xl font-semibold">

                                Update Product

                            </h2>


                            <button
                                onClick={() =>
                                    setEditProduct(null)
                                }
                                className="text-2xl"
                            >

                                ×

                            </button>

                        </div>


                        <form
                            onSubmit={handleUpdate}
                            className="p-6 grid md:grid-cols-2 gap-5"
                        >


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Product Name

                                </label>

                                <input
                                    name="productName"
                                    value={
                                        editProduct.productName
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Parent Category

                                </label>

                                <select
                                    name="parentCategory"
                                    value={
                                        editProduct.parentCategory
                                    }
                                    onChange={(e) => {

                                        setEditProduct({

                                            ...editProduct,

                                            parentCategory:
                                                e.target.value,

                                            subCategory: "",

                                            subSubCategory: ""

                                        });

                                    }}
                                    className="w-full border rounded-lg px-4 py-3"
                                >

                                    {categories.map(
                                        item => (

                                            <option
                                                key={item._id}
                                                value={item._id}
                                            >

                                                {item.name}

                                            </option>

                                        )
                                    )}

                                </select>

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Sub Category

                                </label>

                                <select
                                    name="subCategory"
                                    value={
                                        editProduct.subCategory
                                    }
                                    onChange={(e) => {

                                        setEditProduct({

                                            ...editProduct,

                                            subCategory:
                                                e.target.value,

                                            subSubCategory: ""

                                        });

                                    }}
                                    className="w-full border rounded-lg px-4 py-3"
                                >

                                    {subCategories
                                        .filter(
                                            item =>
                                                String(
                                                    item.parentId
                                                ) ===
                                                String(
                                                    editProduct.parentCategory
                                                )
                                        )
                                        .map(
                                            item => (

                                                <option
                                                    key={
                                                        item._id
                                                    }
                                                    value={
                                                        item._id
                                                    }
                                                >

                                                    {
                                                        item.name
                                                    }

                                                </option>

                                            )
                                        )}

                                </select>

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Sub Sub Category

                                </label>

                                <select
                                    name="subSubCategory"
                                    value={
                                        editProduct.subSubCategory
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    className="w-full border rounded-lg px-4 py-3"
                                >

                                    {subSubCategories
                                        .filter(
                                            item =>
                                                String(
                                                    item.subCategoryId
                                                ) ===
                                                String(
                                                    editProduct.subCategory
                                                )
                                        )
                                        .map(
                                            item => (

                                                <option
                                                    key={
                                                        item._id
                                                    }
                                                    value={
                                                        item._id
                                                    }
                                                >

                                                    {
                                                        item.name
                                                    }

                                                </option>

                                            )
                                        )}

                                </select>

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Materials

                                </label>

                                <select
                                    multiple
                                    name="material"
                                    value={
                                        editProduct.material
                                    }
                                    onChange={
                                        handleEditMultiple
                                    }
                                    className="w-full border rounded-lg px-4 py-3 h-32"
                                >

                                    {materials.map(
                                        item => (

                                            <option
                                                key={
                                                    item._id
                                                }
                                                value={
                                                    item._id
                                                }
                                            >

                                                {
                                                    item.name
                                                }

                                            </option>

                                        )
                                    )}

                                </select>

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Colors

                                </label>

                                <select
                                    multiple
                                    name="color"
                                    value={
                                        editProduct.color
                                    }
                                    onChange={
                                        handleEditMultiple
                                    }
                                    className="w-full border rounded-lg px-4 py-3 h-32"
                                >

                                    {colors.map(
                                        item => (

                                            <option
                                                key={
                                                    item._id
                                                }
                                                value={
                                                    item._id
                                                }
                                            >

                                                {
                                                    item.name
                                                }

                                            </option>

                                        )
                                    )}

                                </select>

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Product Type

                                </label>

                                <select
                                    name="productType"
                                    value={
                                        editProduct.productType
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    className="w-full border rounded-lg px-4 py-3"
                                >

                                    <option value="Featured">

                                        Featured

                                    </option>

                                    <option value="New Arrivals">

                                        New Arrivals

                                    </option>

                                    <option value="Onsale">

                                        Onsale

                                    </option>

                                </select>

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Best Selling

                                </label>

                                <select
                                    name="bestSelling"
                                    value={
                                        editProduct.bestSelling
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    className="w-full border rounded-lg px-4 py-3"
                                >

                                    <option value="Yes">

                                        Yes

                                    </option>

                                    <option value="No">

                                        No

                                    </option>

                                </select>

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Actual Price

                                </label>

                                <input
                                    type="number"
                                    name="actualPrice"
                                    value={
                                        editProduct.actualPrice
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Sale Price

                                </label>

                                <input
                                    type="number"
                                    name="salePrice"
                                    value={
                                        editProduct.salePrice
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Stocks

                                </label>

                                <input
                                    type="number"
                                    name="stock"
                                    value={
                                        editProduct.stock
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                            <div>

                                <label className="font-semibold mb-2 block">

                                    Order

                                </label>

                                <input
                                    type="number"
                                    name="order"
                                    value={
                                        editProduct.order
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                            <div className="md:col-span-2">

                                <label className="font-semibold mb-2 block">

                                    Description

                                </label>

                                <textarea
                                    name="description"
                                    value={
                                        editProduct.description
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    className="w-full border rounded-lg px-4 py-3 h-32"
                                />

                            </div>


                            <div className="md:col-span-2 flex gap-3">

                                <button
                                    type="submit"
                                    className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-lg font-semibold"
                                >

                                    Update Product

                                </button>


                                <button
                                    type="button"
                                    onClick={() =>
                                        setEditProduct(null)
                                    }
                                    className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold"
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