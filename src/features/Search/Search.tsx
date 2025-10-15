/* eslint-disable @typescript-eslint/no-explicit-any */
import { FaSearch } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

const SearchItem = () => {
  return (
    <div className="flex cursor-pointer py-2 px-3 border border-gray-300 ">
      <div className="w-[50px] h-[50px] mr-4">
        <img className="w-[100%]" src="./images/p-2.jpg" alt="img" />
      </div>
      <div>
        <h4 className="font-bold text-lg">Lorem ipsum book name here</h4>
        <p className="text-gray-500">Lorem ipsum book name here</p>
        <span className="">BDT: 20 TK</span>
      </div>
    </div>
  );
};
function Search({ isSearch }: { isSearch: any }) {
  return (
    <div className="bg-white/30 backdrop-blur-md fixed top-0 left-0 w-full h-screen flex justify-center items-start ">
      <div className=" w-[550px] bg-white rounded-md  relative top-[120px]  ">
        <div className="flex border-b-2 border-gray-300 py-4 px-5 pb-5 items-center pt-4">
          <FaSearch className="text-[16px] cursor-pointer " />
          <input
            className=" w-full pl-5 focus:outline-none "
            type="search"
            placeholder="Type your favorite book name here ..."
          />
        </div>
        <IoMdClose
          onClick={() => isSearch()}
          className=" text-2xl absolute top-1.5 right-1.5 cursor-pointer"
        />
        <div className="flex justify-center items-center mt-4 mb-10 ">
          <p className="">No item found</p>
        </div>
        <div className=" overflow-y-scroll h-[250px] ">
          <SearchItem />
          <SearchItem />
          <SearchItem />
          <SearchItem />
          <SearchItem />
          <SearchItem />
          <SearchItem />
          <SearchItem />
        </div>
      </div>
    </div>
  );
}

export default Search;
