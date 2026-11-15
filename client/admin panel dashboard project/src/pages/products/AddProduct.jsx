import {
    useContext,
    useEffect,
    useMemo,
    useState
} from "react";

import { useNavigate } from "react-router-dom";

import BreadCrumb from "../../components/BreadCrumb";

import ImageUpload from "../../components/ImageUpload";

import ReactQuill from "react-quill-new";

import "react-quill-new/dist/quill.snow.css";

import iziToast from "izitoast";

import { ProductContext } from "../../context/ProductContext";

import { ParentCategoryContext }
    from "../../context/ParentCategoryContext";

import { SubCategoryContext }
    from "../../context/SubCategoryContext";

import { SubSubCategoryContext }
    from "../../context/SubSubCategoryContext";

import { MaterialContext }
    from "../../context/MaterialContext";

import { ColorContext }
    from "../../context/ColorContext";

import MultiSelectDropdown
    from "../../components/MultiSelectDropdown";


export default function AddProduct() {


    // IMAGES

    const [productImage, setProductImage] =
        useState(null);

    const [backImage, setBackImage] =
        useState(null);

    const [galleryImages, setGalleryImages] =
        useState([]);


    // FORM

    const [formData, setFormData] =
        useState({

            productName: "",

            parentCategory: "",

            subCategory: "",

            subSubCategory: "",

            material: [],

            color: [],

            productType: "",

            bestSelling: "",

            topRated: "",

            upSell: "",

            actualPrice: "",

            salePrice: "",

            stock: "",

            order: "",

            description: ""

        });


    const navigate =
        useNavigate();


    // CONTEXTS

    const {
        addProduct
    } =
        useContext(ProductContext);


    const {
        categories,
        getCategories
    } =
        useContext(ParentCategoryContext);


    const {
        subCategories,
        getSubCategories
    } =
        useContext(SubCategoryContext);


    const {
        subSubCategories,
        getSubSubCategories
    } =
        useContext(SubSubCategoryContext);


    const {
        materials,
        getMaterials
    } =
        useContext(MaterialContext);


    const {
        colors,
        getColors
    } =
        useContext(ColorContext);


    // LOAD DATA

    useEffect(() => {

        getCategories?.();

        getSubCategories?.();

        getSubSubCategories?.();

        getMaterials?.();

        getColors?.();

    }, []);


    // FILTER SUB CATEGORIES

    const filteredSubCategories =
        useMemo(() => {

            return subCategories.filter(
                item =>
                    String(item.parentId) ===
                    String(formData.parentCategory)
            );

        }, [
            formData.parentCategory,
            subCategories
        ]);


    // FILTER SUB SUB CATEGORIES

    const filteredSubSubCategories =
        useMemo(() => {

            return subSubCategories.filter(
                item =>
                    String(item.subCategoryId) ===
                    String(formData.subCategory)
            );

        }, [
            formData.subCategory,
            subSubCategories
        ]);


    // CHANGE

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value

        });

    };


    // SUBMIT

    const handleSubmit = async (e) => {

        e.preventDefault();


        if (
            !productImage ||
            !backImage ||
            galleryImages.length === 0 ||
            !formData.productName ||
            !formData.parentCategory ||
            !formData.subCategory ||
            !formData.subSubCategory ||
            formData.material.length === 0 ||
            formData.color.length === 0 ||
            !formData.productType ||
            !formData.bestSelling ||
            !formData.actualPrice ||
            !formData.salePrice ||
            !formData.stock ||
            !formData.order ||
            !formData.description
        ) {

            iziToast.error({

                title: "Error",

                message:
                    "Please fill all required fields",

                position: "topRight",

                backgroundColor: "#ffcccb"

            });


            return;

        }


        let data =
            new FormData();


        // IMAGE

        data.append(
            "image",
            productImage.file
        );


        data.append(
            "backImage",
            backImage.file
        );


        galleryImages.forEach(
            item => {

                data.append(
                    "galleryImages",
                    item.file
                );

            }
        );


        // FORM DATA

        data.append(
            "productName",
            formData.productName
        );


        data.append(
            "parentCategory",
            formData.parentCategory
        );


        data.append(
            "subCategory",
            formData.subCategory
        );


        data.append(
            "subSubCategory",
            formData.subSubCategory
        );


        // MULTIPLE MATERIALS

        formData.material.forEach(
            item => {

                data.append(
                    "material",
                    item
                );

            }
        );


        // MULTIPLE COLORS

        formData.color.forEach(
            item => {

                data.append(
                    "color",
                    item
                );

            }
        );


        data.append(
            "productType",
            formData.productType
        );


        data.append(
            "bestSelling",
            formData.bestSelling
        );


        data.append(
            "actualPrice",
            formData.actualPrice
        );


        data.append(
            "salePrice",
            formData.salePrice
        );


        data.append(
            "stock",
            formData.stock
        );


        data.append(
            "order",
            formData.order
        );


        data.append(
            "description",
            formData.description
        );


        let res =
            await addProduct(data);


        if (res.status) {

            iziToast.success({

                title: "Success",

                message:
                    "Product added successfully",

                position: "topRight",

                backgroundColor: "#90ee90"

            });


            setProductImage(null);

            setBackImage(null);

            setGalleryImages([]);


            setFormData({

                productName: "",

                parentCategory: "",

                subCategory: "",

                subSubCategory: "",

                material: [],

                color: [],

                productType: "",

                bestSelling: "",

                topRated: "",

                upSell: "",

                actualPrice: "",

                salePrice: "",

                stock: "",

                order: "",

                description: ""

            });


            setTimeout(() => {

                navigate(
                    "/products/view"
                );

            }, 1000);

        }
        else {

            let message =
                res.message ||
                "Product not added";


            if (
                res.error &&
                typeof res.error === "object"
            ) {

                let firstError =
                    Object.values(
                        res.error
                    )[0];

                if (firstError) {

                    message = firstError;

                }

            }


            iziToast.error({

                title: "Error",

                message,

                position: "topRight",

                backgroundColor: "#ffcccb"

            });

        }

    };


    const productTypes = [
        "Featured",
        "New Arrivals",
        "Onsale"
    ];


    const yesNo = [
        "Yes",
        "No"
    ];


    return (

        <>

            <BreadCrumb
                items={[
                    "Home",
                    "Product",
                    "Add"
                ]}
            />


            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-lg border shadow-sm m-6"
            >

                <div className="bg-slate-100 border-b px-8 py-6">

                    <h2 className="text-4xl font-bold">

                        Add Product

                    </h2>

                </div>


                <div className="p-6">

                    <div className="grid lg:grid-cols-2 gap-8">


                        {/* LEFT */}

                        <div className="space-y-6">


                            <ImageUpload
                                title="Product Image"
                                image={productImage}
                                setImage={setProductImage}
                            />


                            <ImageUpload
                                title="Back Image"
                                image={backImage}
                                setImage={setBackImage}
                            />


                            <ImageUpload
                                title="Gallery Image"
                                image={galleryImages}
                                setImage={setGalleryImages}
                                multiple={true}
                            />


                        </div>


                        {/* RIGHT */}

                        <div className="grid md:grid-cols-2 gap-5">


                            {/* PRODUCT NAME */}

                            <div>

                                <label className="font-semibold mb-2 block">

                                    Product Name

                                </label>


                                <input
                                    type="text"
                                    name="productName"
                                    placeholder="Product Name"
                                    value={formData.productName}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                            {/* PARENT */}

                            <div>

                                <label className="font-semibold mb-2 block">

                                    Select Parent Category

                                </label>


                                <select
                                    name="parentCategory"
                                    value={formData.parentCategory}
                                    onChange={(e) => {

                                        setFormData({

                                            ...formData,

                                            parentCategory:
                                                e.target.value,

                                            subCategory: "",

                                            subSubCategory: ""

                                        });

                                    }}
                                    className="w-full border rounded-lg px-4 py-3"
                                >

                                    <option value="">

                                        Nothing Selected

                                    </option>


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


                            {/* SUB CATEGORY */}

                            <div>

                                <label className="font-semibold mb-2 block">

                                    Select Sub Category

                                </label>


                                <select
                                    name="subCategory"
                                    value={formData.subCategory}
                                    onChange={(e) => {

                                        setFormData({

                                            ...formData,

                                            subCategory:
                                                e.target.value,

                                            subSubCategory: ""

                                        });

                                    }}
                                    className="w-full border rounded-lg px-4 py-3"
                                >

                                    <option value="">

                                        Nothing Selected

                                    </option>


                                    {filteredSubCategories.map(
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


                            {/* SUB SUB CATEGORY */}

                            <div>

                                <label className="font-semibold mb-2 block">

                                    Select Sub Sub Category

                                </label>


                                <select
                                    name="subSubCategory"
                                    value={formData.subSubCategory}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-4 py-3"
                                >

                                    <option value="">

                                        Nothing Selected

                                    </option>


                                    {filteredSubSubCategories.map(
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


                            {/* MATERIAL */}

                            <div>

                                <MultiSelectDropdown
                                    label="Select Material"
                                    options={materials}
                                    selected={formData.material}
                                    setSelected={(value) =>
                                        setFormData({
                                            ...formData,
                                            material: value
                                        })
                                    }
                                />

                            </div>


                            {/* COLOR */}

                            <div>

                                <MultiSelectDropdown
                                    label="Select Color"
                                    options={colors}
                                    selected={formData.color}
                                    setSelected={(value) =>
                                        setFormData({
                                            ...formData,
                                            color: value
                                        })
                                    }
                                />

                            </div>


                            {/* PRODUCT TYPE */}

                            <div>

                                <label className="font-semibold mb-2 block">

                                    Select Product Type

                                </label>


                                <select
                                    name="productType"
                                    value={formData.productType}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-4 py-3"
                                >

                                    <option value="">

                                        Nothing Selected

                                    </option>


                                    {productTypes.map(
                                        item => (

                                            <option
                                                key={item}
                                                value={item}
                                            >

                                                {item}

                                            </option>

                                        )
                                    )}

                                </select>

                            </div>


                            {/* BEST SELLING */}

                            <div>

                                <label className="font-semibold mb-2 block">

                                    Is Best Selling

                                </label>


                                <select
                                    name="bestSelling"
                                    value={formData.bestSelling}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-4 py-3"
                                >

                                    <option value="">

                                        Nothing Selected

                                    </option>


                                    {yesNo.map(
                                        item => (

                                            <option
                                                key={item}
                                                value={item}
                                            >

                                                {item}

                                            </option>

                                        )
                                    )}

                                </select>

                            </div>


                            {/* ACTUAL PRICE */}

                            <div>

                                <label className="font-semibold mb-2 block">

                                    Actual Price

                                </label>


                                <input
                                    type="number"
                                    name="actualPrice"
                                    placeholder="Actual Price"
                                    value={formData.actualPrice}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                            {/* SALE PRICE */}

                            <div>

                                <label className="font-semibold mb-2 block">

                                    Sale Price

                                </label>


                                <input
                                    type="number"
                                    name="salePrice"
                                    placeholder="Sale Price"
                                    value={formData.salePrice}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                            {/* STOCK */}

                            <div>

                                <label className="font-semibold mb-2 block">

                                    Total In Stocks

                                </label>


                                <input
                                    type="number"
                                    name="stock"
                                    placeholder="Total Stock"
                                    value={formData.stock}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                            {/* ORDER */}

                            <div>

                                <label className="font-semibold mb-2 block">

                                    Order

                                </label>


                                <input
                                    type="number"
                                    name="order"
                                    placeholder="Order"
                                    value={formData.order}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-4 py-3"
                                />

                            </div>


                        </div>

                    </div>


                    {/* DESCRIPTION */}

                    <div className="mt-8">

                        <label className="font-semibold mb-2 block">

                            Description

                        </label>


                        <ReactQuill
                            theme="snow"
                            value={formData.description}
                            onChange={(value) =>
                                setFormData({

                                    ...formData,

                                    description:
                                        value

                                })
                            }
                            className="bg-white"
                            style={{
                                height: "250px",
                                marginBottom: "70px"
                            }}
                        />


                    </div>


                    {/* BUTTON */}

                    <button
                        type="submit"
                        className="mt-4 bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-lg font-semibold transition"
                    >

                        Add Product

                    </button>


                </div>

            </form>

        </>

    );

}