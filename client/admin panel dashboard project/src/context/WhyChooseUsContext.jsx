import { createContext, useState } from "react";

import axios from "axios";


export const WhyChooseUsContext =
    createContext();


export default function WhyChooseUsProvider({
    children
}) {

    const [whyChooseUs, setWhyChooseUs] =
        useState([]);


    // VIEW

    const getWhyChooseUs = async () => {

        try {

            let res =
                await axios.get(
                    "http://localhost:8000/admin/whychooseus/view"
                );


            console.log(
                "Why Choose Us View Response:",
                res.data
            );


            if (res.data.status) {

                setWhyChooseUs(
                    res.data.viewRes
                );

            }


            return res.data;

        }
        catch (error) {

            console.log(
                "Why Choose Us View Error:",
                error
            );


            return {

                status: false,

                message:
                    "Why Choose Us not viewed"

            };

        }

    };


    // ADD

    const addWhyChooseUs =
        async (data) => {

            try {

                let res =
                    await axios.post(

                        "http://localhost:8000/admin/whychooseus/create",

                        data

                    );


                console.log(
                    "Why Choose Us Add Response:",
                    res.data
                );


                if (res.data.status) {

                    setWhyChooseUs(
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
                    "Why Choose Us Add Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Why Choose Us not added",

                    error:
                        error.response?.data?.error ||
                        {}

                };

            }

        };


    // UPDATE

    const updateWhyChooseUs =
        async (
            id,
            data
        ) => {

            try {

                let res =
                    await axios.put(

                        `http://localhost:8000/admin/whychooseus/update/${id}`,

                        data

                    );


                if (res.data.status) {

                    await getWhyChooseUs();

                }


                return res.data;

            }
            catch (error) {

                console.log(
                    "Why Choose Us Update Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Why Choose Us not updated"

                };

            }

        };


    // DELETE

    const deleteWhyChooseUs =
        async (ids) => {

            try {

                let res =
                    await axios.delete(

                        "http://localhost:8000/admin/whychooseus/delete",

                        {
                            data: {
                                ids
                            }
                        }

                    );


                if (res.data.status) {

                    setWhyChooseUs(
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
                    "Why Choose Us Delete Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Why Choose Us not deleted"

                };

            }

        };


    // CHANGE STATUS

    const changeStatus =
        async (ids) => {

            try {

                let res =
                    await axios.put(

                        "http://localhost:8000/admin/whychooseus/changeStatus",

                        {
                            ids
                        }

                    );


                if (res.data.status) {

                    setWhyChooseUs(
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
                    "Why Choose Us Status Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Why Choose Us status not updated"

                };

            }

        };


    return (

        <WhyChooseUsContext.Provider

            value={{

                whyChooseUs,

                setWhyChooseUs,

                getWhyChooseUs,

                addWhyChooseUs,

                updateWhyChooseUs,

                deleteWhyChooseUs,

                changeStatus

            }}

        >

            {children}

        </WhyChooseUsContext.Provider>

    );

}