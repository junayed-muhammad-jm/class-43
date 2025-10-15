import { FaHeart } from "react-icons/fa";

function ProductDitalsPoput() {
  return (
    <div className="bg-white/30 backdrop-blur-md fixed top-0 left-0 w-full h-screen flex justify-center items-start z-10 ">
      <div className=" w-[800px] bg-white rounded-lg  relative top-[120px]   ">
        <div className="flex gap-1.5">
          <div className="w-[100%-400px]  ">
            <div className="pl-4">
              <h2 className="text-2xl mt-2 font-medium">
                Prenlter Prestion Pssquik
              </h2>
              <span className="py-3 block text-lg">Comedy/Drama</span>
              <p className="mb-4">
                When I Feel Alone is a deeply introspective story that explores
                themes of isolation, connection, and healing. Through the
                protagonist's journey, readers are reminded of the importance of
                reaching out and finding support in others.
              </p>
              <div className="flex gap-4 pb-4">
                <button className="bg-theme h-12 px-8 rounded-md text-center cursor-pointer flex items-center justify-center">
                  $140 | Add to cart
                </button>
                <button className="border border-theme h-12 w-12 text-theme rounded-md cursor-pointer flex items-center justify-center">
                  <FaHeart className="text-xl" />
                </button>

                <button className="bg-theme px-6 rounded-md text-center cursor-pointer ">
                  Close
                </button>
              </div>
            </div>
          </div>
          <div className="w-full md:w-[400px] h-[250px] md:h-auto rounded-r-lg overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src="./images/p-2.jpg"
              alt="img"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDitalsPoput;
