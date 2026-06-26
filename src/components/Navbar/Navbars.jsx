import "./Navbars.css";
import { FaRegUserCircle } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";
function Navbars() {
  return (
    <>
      <nav>
        <div className="container">
          <div className="nav-wrapper">
            <h1 className="logo">SHOP.CO</h1>

            <ul className="links">
              <li>Shop</li>
              <li>On Sale</li>
              <li>New Arrivals</li>
              <li>Brands</li>
            </ul>

            <input type="text" placeholder="Search for products..." />

            <div className="icons">
              <span><FaRegUserCircle /></span>
              <span><MdOutlineShoppingCart /></span>
            </div>
          </div>
        </div>
      </nav>
      <hr />
    </>
  );
}

export default Navbars;
