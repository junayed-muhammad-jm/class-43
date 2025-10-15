import { FaStar } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";

const Productcarts = () => {
  return (
    <div className="border border-gray-300 dark:border-white/50 px-2 py-4 rounded-xl cursor-pointer">
      <img className="" src="./images/p-2.jpg" alt="img" />

      <h4 className="mt-2  dark:text-white dark:font-medium">
        Once Upon a Time... in Hollywood
      </h4>
      <span className="dark:text-white/60 py-2  ">Comedy/Drama</span>

      <div className="flex mt-2 gap-2 dark:text-theme">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </div>
      <div className="flex gap-4 mt-4 items-center">
        <button className="bg-theme h-12 px-5 rounded-md text-center cursor-pointer flex items-center justify-center">
          $140 | Add to cart
        </button>
        <button className="border border-theme h-12 w-12 text-theme rounded-md cursor-pointer flex items-center justify-center">
          <FaHeart className="text-xl" />
        </button>
      </div>
    </div>
  );
};
export default Productcarts;
