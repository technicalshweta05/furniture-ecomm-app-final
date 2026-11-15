import { createContext, useState } from "react";

import axios from "axios";


export const SliderContext =
    createContext();


export default function SliderProvider({
    children
}) {

    const [sliders, setSliders] =
        useState([]);


    // VIEW

    const getSliders = async () => {

        try {

            let res =
                await axios.get(
                    "http://localhost:8000/admin/slider/view"
                );


            console.log(
                "Slider View Response:",
                res.data
            );


            if (res.data.status) {

                setSliders(
                    res.data.viewRes
                );

            }


            return res.data;

        }
        catch (error) {

            console.log(
                "Slider View Error:",
                error
            );


            return {

                status: false,

                message:
                    "Slider not viewed"

            };

        }

    };


    // ADD

    const addSlider =
        async (data) => {

            try {

                let res =
                    await axios.post(

                        "http://localhost:8000/admin/slider/create",

                        data

                    );


                console.log(
                    "Slider Add Response:",
                    res.data
                );


                if (res.data.status) {

                    setSliders(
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
                    "Slider Add Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Slider not added",

                    error:
                        error.response?.data?.error ||
                        {}

                };

            }

        };


    // UPDATE

    const updateSlider =
        async (
            id,
            data
        ) => {

            try {

                let res =
                    await axios.put(

                        `http://localhost:8000/admin/slider/update/${id}`,

                        data

                    );


                if (res.data.status) {

                    await getSliders();

                }


                return res.data;

            }
            catch (error) {

                console.log(
                    "Slider Update Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Slider not updated"

                };

            }

        };


    // DELETE

    const deleteSlider =
        async (ids) => {

            try {

                let res =
                    await axios.delete(

                        "http://localhost:8000/admin/slider/delete",

                        {
                            data: {
                                ids
                            }
                        }

                    );


                if (res.data.status) {

                    setSliders(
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
                    "Slider Delete Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Slider not deleted"

                };

            }

        };


    // CHANGE STATUS

    const changeStatus =
        async (ids) => {

            try {

                let res =
                    await axios.put(

                        "http://localhost:8000/admin/slider/changeStatus",

                        {
                            ids
                        }

                    );


                if (res.data.status) {

                    setSliders(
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
                    "Slider Status Error:",
                    error
                );


                return {

                    status: false,

                    message:
                        error.response?.data?.message ||
                        "Slider status not updated"

                };

            }

        };


    return (

        <SliderContext.Provider

            value={{

                sliders,

                setSliders,

                getSliders,

                addSlider,

                updateSlider,

                deleteSlider,

                changeStatus

            }}

        >

            {children}

        </SliderContext.Provider>

    );

}