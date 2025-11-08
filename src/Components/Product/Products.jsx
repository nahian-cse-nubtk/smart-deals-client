import React from "react";
import { Link } from "react-router";

const Products = ({product}) => {
    //console.log(product);
  return (
    <div className="card bg-base-100  shadow-sm">
      <figure>
        <img
          src={product.image}
          alt="Products Image"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{product.title}</h2>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <div className="card-actions justify-end">
          <Link to={`/allProducts/${product._id}`} className="btn btn-primary">View Details</Link>
        </div>
      </div>
    </div>
  );
};

export default Products;
