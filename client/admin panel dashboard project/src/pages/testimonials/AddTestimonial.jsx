import { useContext, useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import ImageUpload from "../../components/ImageUpload";
import { TestimonialContext } from "../../context/TestimonialContext";
import iziToast from "izitoast";
import { useNavigate } from "react-router-dom";

export default function AddTestimonial() {

  const { addTestimonial } =
    useContext(TestimonialContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    rating: "",
    order: "",
    message: "",
  });

  // IMAGE STATE
  const [image, setImage] = useState(null);


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();


    if (
      !formData.name.trim() ||
      !formData.designation.trim() ||
      !formData.rating ||
      !formData.order ||
      !formData.message.trim()
    ) {

      iziToast.error({
        title: "Error",
        message: "Please fill all fields",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    if (!image) {

      iziToast.error({
        title: "Error",
        message: "Please select testimonial image",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    if (
      Number(formData.rating) < 1 ||
      Number(formData.rating) > 5
    ) {

      iziToast.error({
        title: "Error",
        message: "Rating should be between 1 and 5",
        position: "topRight",
        backgroundColor: "#ffcccb",
      });

      return;

    }


    // FORM DATA

    let testimonialData = new FormData();

    testimonialData.append(
      "name",
      formData.name
    );

    testimonialData.append(
      "designation",
      formData.designation
    );

    testimonialData.append(
      "rating",
      Number(formData.rating)
    );

    testimonialData.append(
      "order",
      Number(formData.order)
    );

    testimonialData.append(
      "message",
      formData.message
    );

    testimonialData.append(
      "image",
      image.file
    );


    let res =
      await addTestimonial(
        testimonialData
      );


    if (!res || !res.status) {

      iziToast.error({

        title: "Error",

        message:
          res?.error?.name ||
          res?.error?.designation ||
          res?.error?.rating ||
          res?.error?.order ||
          res?.error?.message ||
          res?.message ||
          "Testimonial not added",

        position: "topRight",

        backgroundColor: "#ffcccb",

      });

      return;

    }


    iziToast.success({

      title: "Success",

      message:
        "Testimonial Added Successfully",

      position: "topRight",

      backgroundColor: "#90ee90",

    });


    setFormData({

      name: "",
      designation: "",
      rating: "",
      order: "",
      message: "",

    });

    setImage(null);


    setTimeout(() => {

      navigate("/testimonials/view");

    }, 1000);

  };


  return (

    <>

      <BreadCrumb
        items={[
          "Home",
          "Testimonial",
          "Add",
        ]}
      />

      <div className="p-6">

        <div className="bg-white border border-slate-300 rounded-lg overflow-hidden">

          {/* Header */}

          <div className="bg-slate-100 border-b px-6 py-5">

            <h2 className="text-5xl font-semibold">

              Add Testimonial

            </h2>

          </div>

          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="p-6"
          >

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

              {/* Left */}

              <div>

                <label className="block text-2xl font-medium mb-3">

                  Choose Image

                </label>

                <ImageUpload
                  image={image}
                  setImage={setImage}
                />

                <button
                  type="submit"
                  className="mt-[400px] bg-gradient-to-r from-purple-700 to-blue-600 text-white px-8 py-3 rounded-lg text-xl font-medium hover:opacity-90"
                >

                  Add Testimonial

                </button>

              </div>

              {/* Right */}

              <div className="space-y-6">

                {/* Name */}

                <div>

                  <label className="block text-2xl font-medium mb-3">

                    Name

                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-5 py-4 text-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                </div>

                {/* Designation */}

                <div>

                  <label className="block text-2xl font-medium mb-3">

                    Designation

                  </label>

                  <input
                    type="text"
                    name="designation"
                    placeholder="Designation"
                    value={formData.designation}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-5 py-4 text-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                </div>

                {/* Rating */}

                <div>

                  <label className="block text-2xl font-medium mb-3">

                    Rating

                  </label>

                  <input
                    type="number"
                    min="1"
                    max="5"
                    name="rating"
                    placeholder="Rating"
                    value={formData.rating}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-5 py-4 text-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                </div>

                {/* Order */}

                <div>

                  <label className="block text-2xl font-medium mb-3">

                    Order

                  </label>

                  <input
                    type="number"
                    name="order"
                    placeholder="Order"
                    value={formData.order}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-5 py-4 text-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                </div>

                {/* Message */}

                <div>

                  <label className="block text-2xl font-medium mb-3">

                    Message

                  </label>

                  <textarea
                    rows="5"
                    name="message"
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-5 py-4 text-xl resize-none focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                </div>

              </div>

            </div>

          </form>

        </div>

      </div>

    </>

  );

}