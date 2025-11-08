import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../ContextsAndProvider/Context/AuthContext";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const MyBids = () => {
  const axiosSecure = useAxiosSecure();
  const { user, setLoading } = useContext(AuthContext);
  const [bids, setBids] = useState([]);

  useEffect(() => {
    if (!user?.email) return;

    // fetch(`https://smart-deals-server-management.vercel.app/mybids?buyer_email=${user?.email}`,{
    //     headers: {
    //         authorization: `Bearer ${user?.accessToken}`
    //     }
    // })
    // .then(res=>res.json())
    // .then(data=>{
    //     //console.log(data)
    //     setBids(data);
    // })
    axiosSecure.get(`/mybids?buyer_email=${user.email}`).then((data) => {

      setBids(data.data);
      
    });
  }, [axiosSecure, setLoading, user]);

  const handleDeleteBids = (id) => {
    fetch(`https://smart-deals-server-management.vercel.app/bids/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        //console.log(data);
        if (data.deletedCount) {
          const remainingBids = bids.filter((bid) => bid._id !== id);
          //console.log(remainingBids);
          setBids(remainingBids);
        }
      });
  };
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>SL NO</th>
              <th>Product Name</th>
              <th>Name</th>
              <th>Email</th>
              <th>Price</th>
              <th>Contact</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {bids?.map((bid, index) => (
              <tr key={bid._id}>
                <td>{index + 1}</td>
                <td>{bid.productDetails.title}</td>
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
                <td>
                  <button
                    onClick={() => handleDeleteBids(bid._id)}
                    className="btn btn-primary"
                  >
                    Remove Bids
                  </button>
                </td>
              </tr>
            ))}
            {/* row 1 */}
          </tbody>
          {/* foot */}
        </table>
      </div>
    </div>
  );
};

export default MyBids;
