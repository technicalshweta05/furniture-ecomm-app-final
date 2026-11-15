import { createContext, useState } from "react";
import axios from "axios";

export const ProductContext = createContext();

export default function ProductProvider({ children }) {

    const [products, setProducts] = useState([]);


    // VIEW

    const getProducts = async () => {

        try {

            let res =
                await axios.get(
                    "http://localhost:8000/admin/product/view"
                );


            if (res.data.status) {

                setProducts(
                    res.data.viewRes
                );

            }


            return res.data;

        }
        catch (error) {

            console.log(
                "Product View Error:",
                error
            );


            return {

                status: false,

                message:
                    error.response?.data?.message ||
                    "Products not viewed"

            };

        }

    };


    // ADD

    const addProduct = async (formData) => {

        try {

            let res =
                await axios.post(
                    "http://localhost:8000/admin/product/create",
                    formData
                );


            console.log(
                "Product Add Response:",
                res.data
            );


            if (res.data.status) {

                setProducts(
                    prev => [
                        ...prev,
                        res.data.insertRes
                    ]
                );

            }


            return res.data;

        }
        catch (error) {

            console.log(
                "Product Add Error:",
                error
            );

            console.log(
                "Backend Error:",
                error.response?.data
            );


            return {

                status: false,

                message:
                    error.response?.data?.message ||
                    error.message ||
                    "Product not added",

                error:
                    error.response?.data?.error ||
                    {}

            };

        }

    };


    // UPDATE

    const updateProduct =
        async (id, formData) => {

            try {

                let res =
                    await axios.put(
                        `http://localhost:8000/admin/product/update/${id}`,
                        formData
                    );


                if (res.data.status) {

                    await getProducts();

                }


                return res.data;

            }
            catch (error) {

                console.log(
                    "Product Update Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Product not updated"

                };

            }

        };


    // DELETE

    const deleteProduct =
        async (ids) => {

            try {

                let res =
                    await axios.delete(
                        "http://localhost:8000/admin/product/delete",
                        {
                            data: {
                                ids
                            }
                        }
                    );


                if (res.data.status) {

                    setProducts(
                        prev =>
                            prev.filter(
                                item =>
                                    !ids.includes(
                                        item._id
                                    )
                            )
                    );

                }


                return res.data;

            }
            catch (error) {

                console.log(
                    "Product Delete Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Products not deleted"

                };

            }

        };


    // CHANGE STATUS

    const changeStatus =
        async (ids) => {

            try {

                let res =
                    await axios.put(
                        "http://localhost:8000/admin/product/changeStatus",
                        {
                            ids
                        }
                    );


                if (res.data.status) {

                    setProducts(
                        prev =>
                            prev.map(
                                item =>
                                    ids.includes(
                                        item._id
                                    )
                                        ? {
                                            ...item,
                                            status:
                                                !item.status
                                        }
                                        : item
                            )
                    );

                }


                return res.data;

            }
            catch (error) {

                console.log(
                    "Product Status Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Product status not updated"

                };

            }

        };


    return (

        <ProductContext.Provider
            value={{

                products,

                setProducts,

                getProducts,

                addProduct,

                updateProduct,

                deleteProduct,

                changeStatus

            }}
        >

            {children}

        </ProductContext.Provider>

    );

}