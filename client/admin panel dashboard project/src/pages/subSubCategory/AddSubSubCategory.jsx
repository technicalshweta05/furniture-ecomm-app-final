import {
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import { useNavigate } from "react-router-dom";

import BreadCrumb from "../../components/BreadCrumb";

import ImageDropzone from "../../components/ImageDropzone";

import {
  ParentCategoryContext
} from "../../context/ParentCategoryContext";

import {
  SubCategoryContext
} from "../../context/SubCategoryContext";

import {
  SubSubCategoryContext
} from "../../context/SubSubCategoryContext";

import iziToast from "izitoast";

import "izitoast/dist/css/iziToast.min.css";


export default function AddSubSubCategory() {

  const navigate = useNavigate();


  const {
    categories,
    getCategories
  } = useContext(
    ParentCategoryContext
  );


  const {
    subCategories,
    getSubCategories
  } = useContext(
    SubCategoryContext
  );


  const {
    addSubSubCategory
  } = useContext(
    SubSubCategoryContext
  );


  const [image, setImage] =
    useState(null);

  const [parentId, setParentId] =
    useState("");

  const [subCategoryId, setSubCategoryId] =
    useState("");

  const [name, setName] =
    useState("");

  const [order, setOrder] =
    useState("");


  useEffect(() => {

    getCategories();

    getSubCategories();

  }, []);


  const filteredSubCategories =
    useMemo(() => {

      return subCategories.filter(
        (item) =>
          String(item.parentId) ===
          String(parentId)
      );

    }, [
      parentId,
      subCategories
    ]);


  const handleSubmit = async (e) => {

    e.preventDefault();


    if (
      !image ||
      !parentId ||
      !subCategoryId ||
      !name ||
      !order
    ) {

      iziToast.error({

        title: "Error",

        message:
          "Please fill all fields",

        position: "topRight",

        backgroundColor:
          "#ffcccb"

      });

      return;

    }


    let formData =
      new FormData();


    formData.append(
      "image",
      image.file
    );


    formData.append(
      "parentId",
      parentId
    );


    formData.append(
      "subCategoryId",
      subCategoryId
    );


    formData.append(
      "name",
      name
    );


    formData.append(
      "order",
      Number(order)
    );


    let res =
      await addSubSubCategory(
        formData
      );


    if (res.status) {

      iziToast.success({

        title: "Success",

        message:
          "Sub Sub Category added successfully",

        position: "topRight",

        backgroundColor:
          "#90ee90"

      });


      setImage(null);

      setParentId("");

      setSubCategoryId("");

      setName("");

      setOrder("");


      setTimeout(() => {

        navigate(
          "/sub-sub-category/view"
        );

      }, 1000);

    }
    else {

      let errorMessage =
        res.message ||
        "Sub Sub Category not added";


      if (res.error) {

        let firstError =
          Object.values(
            res.error
          )[0];

        if (firstError) {

          errorMessage =
            firstError;

        }

      }


      iziToast.error({

        title: "Error",

        message: errorMessage,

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
          "Sub Sub Category",
          "Add Sub Sub Category"
        ]}
      />


      <div className="bg-white rounded-lg border border-gray-300 shadow overflow-hidden">


        <div className="bg-gray-100 border-b px-6 py-5">

          <h2 className="text-4xl font-semibold">

            Add Sub Sub Category

          </h2>

        </div>


        <form
          onSubmit={handleSubmit}
          className="grid lg:grid-cols-2 gap-8 p-6"
        >


          <div>

            <label className="text-2xl font-medium">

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

              <label className="text-2xl font-medium">

                Parent Category Name

              </label>


              <select
                value={parentId}
                onChange={(e) => {

                  setParentId(
                    e.target.value
                  );

                  setSubCategoryId("");

                }}
                className="w-full border rounded-lg px-5 py-4 mt-3 outline-none"
              >

                <option value="">

                  Select Category

                </option>


                {categories.map(
                  (item) => (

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


            <div className="mb-6">

              <label className="text-2xl font-medium">

                Sub Category Name

              </label>


              <select
                value={subCategoryId}
                onChange={(e) =>
                  setSubCategoryId(
                    e.target.value
                  )
                }
                disabled={!parentId}
                className="w-full border rounded-lg px-5 py-4 mt-3 outline-none"
              >

                <option value="">

                  Select Category

                </option>


                {filteredSubCategories.map(
                  (item) => (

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


            <div className="mb-6">

              <label className="text-2xl font-medium">

                Category Name

              </label>


              <input
                type="text"
                placeholder="Category Name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="w-full border rounded-lg px-5 py-4 mt-3 outline-none"
              />

            </div>


            <div className="mb-8">

              <label className="text-2xl font-medium">

                Order

              </label>


              <input
                type="number"
                placeholder="Order"
                value={order}
                onChange={(e) =>
                  setOrder(
                    e.target.value
                  )
                }
                className="w-full border rounded-lg px-5 py-4 mt-3 outline-none"
              />

            </div>

          </div>


          <div>

            <button
              type="submit"
              className="bg-purple-700 hover:bg-purple-800 text-white font-semibold px-10 py-4 rounded-lg"
            >

              Add Sub Category

            </button>

          </div>


        </form>

      </div>

    </>

  );

}