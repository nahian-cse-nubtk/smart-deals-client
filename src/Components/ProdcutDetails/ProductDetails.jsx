import React, { useContext, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";
import AuthContext from "../../ContextsAndProvider/Context/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ProductDetails = () => {
  const [bids, setBids] = useState([]);
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const modalRef = useRef();
  const productData = useLoaderData();

  useEffect(() => {
    // fetch(`https://smart-deals-server-management.vercel.app/products/bids/${productData._id}`)
    //   .then((res) => res.json())
    //   .then((data) => {
    //     setBids(data);
    //   });

    axios
      .get(
        `https://smart-deals-server-management.vercel.app/products/bids/${productData._id}`
      )
      .then((data) => {
        setBids(data.data);
      });
  }, [productData._id]);
  //console.log(bids);

  //console.log(productData);
  const handleBidModalOpen = () => {
    modalRef.current.showModal();
  };

  const handleBid = (e) => {
    e.preventDefault();
    const name = e.target.buyer_name.value;
    const email = e.target.buyer_email.value;
    const price = e.target.buyer_price.value;
    const contact = e.target.buyer_contact.value;
    const bid = {
      product: productData._id,
      buyer_name: name,
      buyer_email: email,
      buyer_price: parseFloat(price),
      buyer_contact: contact,
    };
    // fetch("https://smart-deals-server-management.vercel.app/bids", {
    //   method: "POST",
    //   headers: {
    //     "content-type": "application/json",
    //   },
    //   body: JSON.stringify(bid),
    // })
    //   .then((res) => res.json())
    //   .then((data) => {
    //     console.log(data);
    //     if (data.insertedId) {
    //       modalRef.current.close();
    //       Swal.fire({
    //         title: "Bid Submitted",
    //         icon: "success",
    //         draggable: true,
    //       });
    //       bid._id= data.insertedId;
    //       setBids([...bids,bid])
    //     }
    //   });
    axiosSecure.post("/bids", bid).then((data) => {
      //console.log(data)
      if (data.data.insertedId) {
        modalRef.current.close();
        Swal.fire({
          title: "Bid Submitted",
          icon: "success",
          draggable: true,
        });
        bid._id = data.insertedId;
        setBids([...bids, bid]);
      }
    });
  };
  return (
    <div>
      <h1 className="text-2xl text-center">{productData.title}</h1>
      <p className="text-center">{productData.description}</p>
      <button onClick={handleBidModalOpen} className="btn btn-prmary">
        I want to by this product
      </button>
      <div>
        {/* Open the modal using document.getElementById('ID').showModal() method */}

        <dialog ref={modalRef} className="modal modal-bottom sm:modal-middle">
          <div className="modal-box">
            <h3 className="font-bold text-lg">
              Give Seller Your Offered Price
            </h3>
            <form onSubmit={handleBid} className="space-y-3">
              <input
                className="input"
                type="text"
                name="buyer_name"
                id=""
                defaultValue={user?.displayName}
                readOnly
              />
              <br />
              <input
                className="input"
                type="email"
                name="buyer_email"
                id=""
                defaultValue={user?.email}
                readOnly
              />
              <br />
              <input
                className="input"
                type="number"
                name="buyer_price"
                id=""
                placeholder="Price you want to offer"
              />
              <br />
              <input
                className="input"
                type="number"
                name="buyer_contact"
                id=""
                placeholder="Your contact Number"
              />
              <br />
              <input className="btn btn-primary" type="submit" value="submit" />
            </form>
            {/* <div className="modal-action">
              <form method="dialog">

                <button className="btn">Close</button>
              </form>
            </div> */}
          </div>
        </dialog>
      </div>
      <div>
        <h1>Produst Bids {bids.length}</h1>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL NO</th>
                <th>Name</th>
                <th>Email</th>
                <th>Price</th>
                <th>Contact</th>
              </tr>
            </thead>
            <tbody>
              {bids?.map((bid, index) => (
                <tr>
                  <td>{index + 1}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid?.buyer_name}</div>
                        <div className="text-sm opacity-50">United States</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <br />
                    <span className="badge badge-ghost badge-sm">
                      {bid?.buyer_email}
                    </span>
                  </td>
                  <td>{bid?.buyer_price}</td>
                  <td>{bid?.buyer_contact}</td>
                </tr>
              ))}
              {/* row 1 */}
            </tbody>
            {/* foot */}
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
