import Productcarts from "./ProductCarts";

const ProductList = () => {
  return (
    <div className="grid grid-cols-4 gap-2 p-3 overflow-y-scroll w-full ">
      <Productcarts />
      <Productcarts />
      <Productcarts />
      <Productcarts />
      <Productcarts />
      <Productcarts />
    </div>
  );
};

export default ProductList;
