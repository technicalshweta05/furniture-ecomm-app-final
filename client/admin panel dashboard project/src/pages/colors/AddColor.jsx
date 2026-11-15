import { useContext, useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import { ColorContext } from "../../context/ColorContext";
import ColorPickerComponent from "../../components/ColorPickerComponent";
import iziToast from "izitoast";
import { useNavigate } from "react-router-dom";

export default function AddColor() {

  const navigate = useNavigate();

  const { addColor } = useContext(ColorContext);

  const [name, setName] = useState("");

  const [order, setOrder] = useState("");

  const [color, setColor] = useState("#000000");


  const submit = async (e) => {

    e.preventDefault();


    if (!name || !color || !order) {

      iziToast.error({
        title: "Error",
        message: "Please fill all fields",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    let obj = {

      name: name,

      code: color,

      order: Number(order)

    };


    let res = await addColor(obj);


    console.log("Color API Response:", res);


    if (res.status) {

      setName("");

      setOrder("");

      setColor("#000000");


      iziToast.success({
        title: "Success",
        message: "Color Added Successfully",
        position: "topRight",
        backgroundColor: "#90ee90",
      });


      setTimeout(() => {

        navigate("/colors/view");

      }, 1000);

    }
    else {

      let errorMessage =
        res.error?.name ||
        res.error?.code ||
        res.error?.order ||
        res.message ||
        "Color not added";


      iziToast.error({
        title: "Error",
        message: errorMessage,
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

    }

  };


  return (

    <>

      <BreadCrumb
        items={[
          "Home",
          "Colors",
          "Add",
        ]}
      />


      <div className="bg-white border rounded shadow">


        <div className="bg-gray-100 border-b px-6 py-4">

          <h2 className="text-4xl font-semibold">
            Add Colors
          </h2>

        </div>


        <form
          onSubmit={submit}
          className="p-6 space-y-8"
        >


          <div>

            <label className="font-semibold text-xl">
              Color Name
            </label>

            <input
              name="name"
              type="text"
              placeholder="Enter Color Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full border rounded-lg p-4"
            />

          </div>


          <div>

            <label className="font-semibold text-xl">
              Color Picker
            </label>


            <div className="mt-4">

              <ColorPickerComponent
                name="code"
                color={color}
                setColor={setColor}
              />

            </div>


            <p className="mt-4 text-lg font-medium">

              Selected :

              <span
                className="ml-3"
                style={{
                  color,
                }}
              >
                {color}
              </span>

            </p>

          </div>


          <div>

            <label className="font-semibold text-xl">
              Order
            </label>


            <input
              name="order"
              type="number"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              placeholder="Enter Order"
              className="mt-2 w-full border rounded-lg p-4"
            />

          </div>


          <button
            type="submit"
            className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Add Color
          </button>


        </form>


      </div>

    </>

  );

}