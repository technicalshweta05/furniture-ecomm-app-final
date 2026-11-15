import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadCrumb from "../../components/BreadCrumb";
import ImageDropzone from "../../components/ImageDropzone";
import { ParentCategoryContext } from "../../context/ParentCategoryContext";
import { SubCategoryContext } from "../../context/SubCategoryContext";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

export default function AddSubCategory() {

  const { categories } = useContext(
    ParentCategoryContext
  );

  const { addSubCategory } = useContext(
    SubCategoryContext
  );

  const navigate = useNavigate();

  const [image, setImage] = useState(null);

  const [parentId, setParentId] = useState("");

  const [name, setName] = useState("");

  const [order, setOrder] = useState("");


  const submit = async (e) => {

    e.preventDefault();


    if (
      !image ||
      !parentId ||
      !name ||
      !order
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
      parentId
    );


    formData.append(
      "name",
      name
    );


    formData.append(
      "order",
      Number(order)
    );


    formData.append(
      "image",
      image.file
    );


    let res = await addSubCategory(
      formData
    );


    if (res.status) {

      iziToast.success({
        title: "Success",
        message: "Sub Category added successfully",
        position: "topRight",
        backgroundColor: "#90ee90"
      });


      setImage(null);

      setParentId("");

      setName("");

      setOrder("");


      setTimeout(() => {

        navigate("/sub-category/view");

      }, 1000);

    } else {

      let errorMessage =
        res.error?.parentId ||
        res.error?.name ||
        res.error?.order ||
        res.message ||
        "Sub Category not added";


      iziToast.error({
        title: "Error",
        message: errorMessage,
        position: "topRight",
        backgroundColor: "#ffcccb"
      });

    }

  };


  return (
    <>

      <BreadCrumb
        items={[
          "Home",
          "Sub Category",
          "Add",
        ]}
      />

      <div className="bg-white border rounded-lg shadow overflow-hidden">

        <div className="bg-gray-100 border-b px-6 py-5">

          <h2 className="text-4xl font-semibold">

            Add Sub Category

          </h2>

        </div>


        <form
          onSubmit={submit}
          className="grid lg:grid-cols-2 gap-8 p-6"
        >

          <div>

            <label className="text-xl font-semibold">

              Category Image

            </label>

            <div className="mt-3">

              <ImageDropzone
                image={image}
                setImage={setImage}
              />

            </div>

          </div>


          <div>

            <div className="mb-6">

              <label className="text-xl font-semibold">

                Parent Category Name

              </label>

              <select
                value={parentId}
                onChange={(e) =>
                  setParentId(e.target.value)
                }
                className="w-full border rounded-lg p-4 mt-3"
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


            <div className="mb-6">

              <label className="text-xl font-semibold">

                Category Name

              </label>

              <input
                type="text"
                placeholder="Category Name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                className="w-full border rounded-lg p-4 mt-3"
              />

            </div>


            <div>

              <label className="text-xl font-semibold">

                Order

              </label>

              <input
                type="number"
                placeholder="Category Order"
                value={order}
                onChange={(e) =>
                  setOrder(e.target.value)
                }
                className="w-full border rounded-lg p-4 mt-3"
              />

            </div>

          </div>


          <div>

            <button
              type="submit"
              className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-lg font-semibold"
            >

              Add Sub Category

            </button>

          </div>

        </form>

      </div>

    </>
  );
}