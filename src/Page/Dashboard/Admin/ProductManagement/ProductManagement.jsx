import axios from "axios";
import Swal from "sweetalert2";
// import { useNavigate } from "react-router-dom";

const ProductManagement = () => {
  // const navigate = useNavigate();

  const submitProducts = async (e) => {
    e.preventDefault();
    const form = e.target;

    // Grab form fields
    const formData = new FormData(form);
    const productData = Object.fromEntries(formData.entries());

    // Convert numeric fields
    const convertedPrice = parseInt(productData.price, 10);
    const convertedStock = parseInt(productData.stock, 10);

    // Grab image file (input must have name="image")
    const imageFile = form.image.files[0];

    try {
      // Upload image
      const imgFormData = new FormData();
      imgFormData.append("image", imageFile);

      const imgUpload = await axios.post(
        `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_IMGBB_API_KEY
        }`,
        imgFormData
      );

      const imageURL = imgUpload.data?.data?.display_url;

      // Merge data + image + converted numbers
      const finalProductData = {
        ...productData,
        price: convertedPrice,
        stock: convertedStock,
        image: imageURL,
      };

      // Save product to backend
      const { data } = await axios.post(
        "http://localhost:3000/products",
        finalProductData
      );

      if (data.insertedId) {
        Swal.fire({
          title: "Successfully Post Created!",
          icon: "success",
        });
        form.reset();
        // navigate("/dashboard/my-post");
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Error!",
        text: "Something went wrong.",
        icon: "error",
      });
    }
  };

  return (
    <div className="max-w-11/12 mx-auto my-16">
      <form
        onSubmit={submitProducts}
        className="space-y-6 bg-white p-6 rounded-xl shadow-md"
      >
        {/* Product Info */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Product Title
          </label>
          <input
            type="text"
            name="title"
            placeholder="Classic Cotton Panjabi"
            className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            rows="3"
            name="description"
            placeholder="Comfortable cotton panjabi..."
            className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          ></textarea>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Price
            </label>
            <input
              name="price"
              type="number"
              placeholder="2200"
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Stock Status
            </label>
            <select
              name="stockStatus"
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>True</option>
              <option>False</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              name="status"
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Images
          </label>
          <input
            name="image"
            type="file"
            multiple
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Category & Collection */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Main Category
            </label>
            <select
              name="mainCategory"
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Men</option>
              <option>Women</option>
              <option>Kids</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Sub Category
            </label>
            <select
              name="subCategory"
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Shirt</option>
              <option>Panjabi</option>
              <option>Saree</option>
              <option>Kurti</option>
              <option>shalwar kameez</option>
              <option>Night Wear</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Collections
          </label>
          <div className="flex flex-wrap gap-4 mt-2">
            <label className="flex items-center gap-2">
              <input name="collection" value="Eid Collection" type="checkbox" />{" "}
              Eid Collection
            </label>
            <label className="flex items-center gap-2">
              <input
                name="collection"
                value="Puja Collection"
                type="checkbox"
              />{" "}
              Puja Collection
            </label>
            <label className="flex items-center gap-2">
              <input name="collection" value="Summer Sale" type="checkbox" />{" "}
              Summer Sale
            </label>
            <label className="flex items-center gap-2">
              <input name="collection" value="Winter Fashion" type="checkbox" />{" "}
              Winter Fashion
            </label>
            <label className="flex items-center gap-2">
              <input name="collection" value="Clearance Sale" type="checkbox" />{" "}
              Clearance Sale
            </label>
          </div>
        </div>

        {/* Variants */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Variants
          </label>
          <div className="grid grid-cols-4 gap-3">
            <select
              name="size"
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
              <option>Extra Large</option>
              <option>Extra Extra Large</option>
              <option>Free Size</option>
            </select>
            <input
              name="color"
              type="text"
              placeholder="Color"
              className="border rounded-lg px-3 py-2"
            />
            <input
              name="fabric"
              type="text"
              placeholder="Fabric"
              className="border rounded-lg px-3 py-2"
            />
            <input
              name="stock"
              type="number"
              placeholder="Stock"
              className="border rounded-lg px-3 py-2"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <button
            type="reset"
            className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
          >
            Reset
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductManagement;
