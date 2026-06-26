import "./Heros.css";
function Heros() {
  return (
    <>
      <section class="cart">
        <div class="container">
          <div class="breadcrumbs">
            <a href="#">Home</a>
            <span></span>
            <p>Cart</p>
          </div>
            <h1 className="Cartttt" >YOUR CART</h1>

          <div class="cart-wrapper">
            <div class="cart-products">
              <div class="cart-item">
                {/* <img src="./images/shirt1.png" alt=""> */}

                <div class="item-info">
                  <h3>Gradient Graphic T-shirt</h3>
                  <p>Size: Large</p>
                  <p>Color: White</p>
                  <h4>$145</h4>
                </div>

                <div class="item-actions">
                  <button class="delete-btn">🗑</button>

                  <div class="quantity">
                    <button>-</button>
                    <span>1</span>
                    <button>+</button>
                  </div>
                </div>
              </div>

              <div class="cart-item">
                {/* <img src="./images/shirt2.png" alt=""> */}

                <div class="item-info">
                  <h3>Checkered Shirt</h3>
                  <p>Size: Medium</p>
                  <p>Color: Red</p>
                  <h4>$180</h4>
                </div>

                <div class="item-actions">
                  <button class="delete-btn">🗑</button>

                  <div class="quantity">
                    <button>-</button>
                    <span>1</span>
                    <button>+</button>
                  </div>
                </div>
              </div>

              <div class="cart-item">
                {/* <img src="./images/jeans.png" alt=""> */}

                <div class="item-info">
                  <h3>Skinny Fit Jeans</h3>
                  <p>Size: Large</p>
                  <p>Color: Blue</p>
                  <h4>$240</h4>
                </div>

                <div class="item-actions">
                  <button class="delete-btn">🗑</button>

                  <div class="quantity">
                    <button>-</button>
                    <span>1</span>
                    <button>+</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="order-summary">
              <h2>Order Summary</h2>

              <div class="summary-row">
                <span>Subtotal</span>
                <strong>$565</strong>
              </div>

              <div class="summary-row">
                <span>Discount (-20%)</span>
                <strong class="discount">-$113</strong>
              </div>

              <div class="summary-row">
                <span>Delivery Fee</span>
                <strong>$15</strong>
              </div>

              <hr />

              <div class="summary-row total">
                <span>Total</span>
                <strong>$467</strong>
              </div>

              <div class="promo">
                {/* <input type="text" placeholder="Add promo code"> */}
                <button>Apply</button>
              </div>

              <button class="checkout-btn">Go to Checkout →</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Heros;
