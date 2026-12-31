import React from "react";
import trash from "../trash.svg";
import { useCart, useDispatchCart } from "../components/ContextReducer";
import { CartIcon } from "../components/Icons";
function Cart() {
  let data = useCart();
  let dispatch = useDispatchCart();
  if (data.length === 0) {
    return (
      <div className="gf-empty-cart">
        <div className="gf-empty-cart-icon">
          <CartIcon size={40} />
        </div>
        <div className="fs-4 fw-semibold text-success">
          Your cart is empty
        </div>
        <p className="text-muted mb-0">
          Add some delicious items from the menu to get started
        </p>
      </div>
    );
  }

  const handleCheckOut = async () => {
    let userEmail = sessionStorage.getItem("userEmail");
    let response = await fetch(`${process.env.REACT_APP_API_URL}/api/orderData`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        order_data: data,
        email: userEmail,
        order_date: new Date().toDateString(),
      }),
    });
    console.log("ORDER RESPONSE", response.status);
    if (response.status === 200) {
      dispatch({ type: "DROP" });
    }
  };

  let totalPrice = data.reduce((total, food) => total + food.price, 0);
  return (
    <div>
      <div className="container m-auto mt-5 table-responsive  table-responsive-sm table-responsive-md">
        <table className="table table-hover ">
          <thead className=" fs-4 ">
            <tr>
              <th scope="col" className="text-success">
                #
              </th>
              <th scope="col" className="text-success">
                Name
              </th>
              <th scope="col" className="text-success">
                Quantity
              </th>
              <th scope="col" className="text-success">
                Option
              </th>
              <th scope="col" className="text-success">
                Amount
              </th>
              <th scope="col"></th>
            </tr>
          </thead>
          <tbody>
            {data.map((food, index) => (
              <tr>
                <th scope="row">{index + 1}</th>
                <td>{food.name}</td>
                <td>{food.qty}</td>
                <td>{food.size}</td>
                <td>{food.price}</td>
                <td>
                  <button type="button" className="btn p-0">
                    <img
                      src={trash}
                      alt="delete"
                      onClick={() => dispatch({ type: "REMOVE", index })}
                      style={{ height: "20px" }}
                    />
                  </button>{" "}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="gf-cart-summary">
          <div className="gf-total">
            Total Price: <span>₹{totalPrice}/-</span>
          </div>
          <button className="btn btn-success px-4" onClick={handleCheckOut}>Check Out</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
