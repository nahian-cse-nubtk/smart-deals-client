import React from "react";
import AuthContext from "../../ContextsAndProvider/Context/AuthContext";

import useAuth from "../../hooks/useAuth";
import useAxios from "../../hooks/useAxios";

const CreateProduct = () => {
  const { user } = useAuth();
  const axiosInstance = useAxios();

  const handleFormData = (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const catagory = e.target.catagory.value;
    const price_min = e.target.price_min.value;
    const price_max = e.target.price_max.value;
    const condition = e.target.condition.value;

    const usage = e.target.usage_time.value;
    const image = e.target.product_image.value;
    const seller_name = e.target.name.value;
    const email = e.target.email.value;
    const seller_contact = e.target.contact_number.value;
    const seller_image = e.target.seller_image.value;
    const location = e.target.contact_number.value;
    const description = e.target.description.value;
    const created_at = e.target.created_at.value;
    const productInfo = {
      title,
      catagory,
      price_min,
      price_max,
      condition,
      usage,
      image,
      seller_name,
      seller_image,
      email,
      seller_contact,
      location,
      description,
      created_at,
      status: "pending",
    };

    // fetch('https://smart-deals-server-management.vercel.app/products',{
    //     method: 'POST',
    //     headers:{
    //         'content-type': 'application/json',
    //     },
    //     body: JSON.stringify(productInfo)
    // })
    // .then(res=>res.json())
    // .then(data=>console.log(data))

    // axios.post('https://smart-deals-server-management.vercel.app/products',productInfo)
    // .then(data=>{
    //   //console.log(data.data)
    // })

    axiosInstance.post("/products", productInfo).then((data) => {
      //console.log(data.data);
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-2xl p-8">
        {/* Back Button */}
        <button className="text-sm text-gray-500 mb-4 hover:underline">
          ← Back To Products
        </button>

        {/* Header */}
        <h2 className="text-3xl font-bold text-center mb-8">
          Create <span className="text-purple-600">A Product</span>
        </h2>

        {/* Form */}
        <form onSubmit={handleFormData} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="e.g. Yamaha F3 Guitar for Sale"
              className="input input-bordered w-full"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select name="catagory" className="select select-bordered w-full">
              <option>Select a Category</option>
              <option>Electronics</option>
              <option>Wearables</option>
              <option>Vehicles</option>
              <option>Instruments</option>
              <option>Furniture</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Min Price You want to Sale ($)
              </label>
              <input
                name="price_min"
                type="number"
                placeholder="e.g. 70.5"
                className="input input-bordered w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Price You want to Sale ($)
              </label>
              <input
                name="price_max"
                type="number"
                placeholder="Optional (default = Min Price)"
                className="input input-bordered w-full"
              />
            </div>
          </div>

          {/* Product Condition & Usage Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Condition
              </label>
              <div className="flex gap-4 items-center">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="condition"
                    value="Brand NeW"
                    className="radio radio-primary"
                  />
                  <span>Brand New</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="condition"
                    value="Used"
                    className="radio radio-primary"
                  />
                  <span>Used</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Usage Time
              </label>
              <input
                type="text"
                name="usage_time"
                placeholder="e.g. 1 year 3 months"
                className="input input-bordered w-full"
              />
            </div>
          </div>

          {/* Product Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Product Image URL
            </label>
            <input
              type="text"
              name="product_image"
              placeholder="https://example.com/image.jpg"
              className="input input-bordered w-full"
            />
          </div>

          {/* Seller Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Seller Name
              </label>
              <input
                type="text"
                readOnly
                defaultValue={user?.displayName}
                className="input input-bordered w-full"
                name="name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Seller Image Url
              </label>
              <input
                type="text"
                name="seller_image"
                placeholder="https://example.com/image.jpg"
                className="input input-bordered w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Seller Email
              </label>
              <input
                type="email"
                readOnly
                defaultValue={user?.email}
                name="email"
                className="input input-bordered w-full"
              />
            </div>
          </div>

          {/* Contact + Location */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Seller Contact
              </label>
              <input
                type="text"
                name="contact_number"
                placeholder="e.g. +880-1755-123456"
                className="input input-bordered w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                name="user_location"
                placeholder="City, Country"
                className="input input-bordered w-full"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Simple Description about your Product
            </label>
            <textarea
              name="description"
              placeholder="e.g. I bought this product 3 months ago..."
              className="textarea textarea-bordered w-full h-24"
            ></textarea>
          </div>
          <input
            type="hidden"
            name="created_at"
            value={new Date().toISOString()}
          />

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary w-full mt-4 bg-purple-600 hover:bg-purple-700 border-none text-white"
          >
            Create A Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
