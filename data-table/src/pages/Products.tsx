import { NavLink, Outlet } from "react-router-dom";

const Products = () => {
    const products = [1, 2, 3, 4, 5];

  return (
    <>
      <div>
        {products.map((productId) => (
            <NavLink key={productId} to={`/products/${productId}`}
              className={({isActive}) => {
                return isActive ? "red" : "black"}}>Product {productId}</NavLink>
        ))}
        <Outlet />
      </div>
    </>
  );
};

export default Products;
