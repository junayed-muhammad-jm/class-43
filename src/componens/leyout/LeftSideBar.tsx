import { GoSearch } from "react-icons/go";
import { PiFireSimple } from "react-icons/pi";
import React, { useState } from "react";
import { FaFolderMinus } from "react-icons/fa6";
import { IoPartlySunnySharp } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import Search from "../../features/Search/Search";

interface ListItemProps {
  title: string;
  icon: React.ReactNode;
}

const ListItem: React.FC<ListItemProps> = ({ title, icon }) => {
  return (
    <li>
      <button className=" mb-4 w-full border-[2px] border-gray-300 rounded-md p-2 flex items-center cursor-pointer hover:bg-theme">
        <span className="ml-4 mr-4 text-[20px] dark:text-white">{icon}</span>
        <p
          className="dark:text-white (condition) {
            
        }"
        >
          {title}
        </p>
      </button>
    </li>
  );
};

function LeftSidebar() {
  const [isSearchShow, setisSearchShow] = useState(false);

  const isSearchHandler = () => {
    setisSearchShow(!isSearchShow);
  };

  return (
    <div className="p-4 border-r-2 border-gray-400 h-[calc(100%)] w-[280px]">
      <div
        onClick={() => {
          setisSearchShow(!isSearchShow);
        }}
        className=" border-[2px] border-theme rounded-md p-2 flex items-center cursor-pointer"
      >
        <GoSearch className=" ml-4 mr-4 text-[20px]  dark:text-white" />
        <span className="text-lg dark:text-white/90">Quick search...</span>
      </div>
      <div className="mt-4">
        <ul>
          <ListItem title="Trending" icon={<PiFireSimple />} />
          <ListItem title="New Releases" icon={<FaFolderMinus />} />
          <ListItem title="Coming Soon" icon={<IoPartlySunnySharp />} />
          <ListItem title="Favorites" icon={<CiHeart />} />
        </ul>
      </div>
      {/* {isSearchShow ? <Search /> : ""} */}
      {isSearchShow && <Search isSearch={isSearchHandler} />}
    </div>
  );
}

export default LeftSidebar;
