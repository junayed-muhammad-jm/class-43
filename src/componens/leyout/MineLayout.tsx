import ProductList from "../../features/prodect/ProductList";
import Footer from "./Foter";
import Header from "./Header";
import LeftSidebar from "./LeftSideBar";

function MainLeyOut() {
  return (
    <>
      <Header />
      <div className=""></div>

      <div className="flex h-[calc(100vh-110px)]">
        <LeftSidebar />
        <ProductList />
      </div>
      <Footer />
    </>
  );
}

export default MainLeyOut;
