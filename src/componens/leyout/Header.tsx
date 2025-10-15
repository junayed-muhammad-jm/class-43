import { MdLightMode } from "react-icons/md";
import { TiShoppingCart } from "react-icons/ti";
import { useEffect, useState } from "react";
import { theemModeHandler } from "../../Utlis/TheemModeHandler";
function Header() {
  const [theme, setTheme] = useState("light-theme");

  const clickHandler = () => {
    
    setTheme((prev) => {
      if (prev == "dark-theme") {
        return "light-theme";
      } else {
        return "dark-theme";
      }
    });
  };
  useEffect(() => {
    theemModeHandler(theme);
  }, [theme]);

  return (
    <header className="py-3 border-b border-gray-300 px-4">
      <div className=" mx-auto flex justify-between items-center ">
        <span className="container font-bold text-2xl text-theme">
          DivineBook
        </span>

        <div className="flex gap-2">
          <button
            onClick={clickHandler}
            className="border border-gray-300 p-2 cursor-pointer rounded-md"
          >
            <MdLightMode className="dark:text-white" />
          </button>
          <button className="border border-gray-300 p-2 cursor-pointer rounded-md">
            <TiShoppingCart className="dark:text-white" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
