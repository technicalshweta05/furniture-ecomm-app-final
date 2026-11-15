import { useEffect, useRef, useState } from "react";

export default function MultiSelectDropdown({
    label,
    options = [],
    selected = [],
    setSelected
}) {

    const [open, setOpen] = useState(false);

    const dropdownRef = useRef(null);


    useEffect(() => {

        const handleClickOutside = (event) => {

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {

                setOpen(false);

            }

        };


        document.addEventListener(
            "mousedown",
            handleClickOutside
        );


        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };

    }, []);


    const handleSelect = (id) => {

        if (selected.includes(id)) {

            setSelected(
                selected.filter(
                    item => item !== id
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


    const selectedNames =
        options
            .filter(item =>
                selected.includes(item._id)
            )
            .map(item => item.name);


    return (

        <div
            className="relative"
            ref={dropdownRef}
        >

            <label className="font-semibold mb-2 block">

                {label}

            </label>


            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="w-full border rounded-lg px-4 py-3 bg-white text-left flex justify-between items-center"
            >

                <span className="truncate">

                    {selectedNames.length > 0
                        ? selectedNames.join(", ")
                        : "Nothing Selected"
                    }

                </span>


                <span>

                    {open ? "▲" : "▼"}

                </span>

            </button>


            {open && (

                <div className="absolute left-0 right-0 top-full z-[9999] bg-white border border-gray-300 rounded-lg shadow-xl mt-1 max-h-60 overflow-y-auto">

                    {options.length === 0 ? (

                        <div className="px-4 py-3 text-gray-500">

                            No options available

                        </div>

                    ) : (

                        options.map(item => (

                            <label
                                key={item._id}
                                className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-100"
                            >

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


                                <span>

                                    {item.name}

                                </span>

                            </label>

                        ))

                    )}

                </div>

            )}

        </div>

    );

}