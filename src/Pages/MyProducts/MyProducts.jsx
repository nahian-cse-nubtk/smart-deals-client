import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../ContextsAndProvider/Context/AuthContext";

const MyProducts = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!user?.email) return;
    fetch(
      `https://smart-deals-server-management.vercel.app/products?email=${user?.email}`,
      {
        headers: {
          authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    )
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, [user]);
  return (
    <div>
      <h1 className="text-4xl text-center font-bold">
        My products {products?.length}
      </h1>
      {products.map((product) => (
        <div>{product.title}</div>
      ))}
    </div>
  );
};

export default MyProducts;
