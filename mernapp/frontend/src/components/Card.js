import React, { useEffect, useState } from "react";
import { useCart, useDispatchCart } from "./ContextReducer";

function Card(props) {
  let dispatch = useDispatchCart();
  let data = useCart();
  const priceRef = React.useRef();
  let options = props.options;
  let priceOptions = Object.keys(options);

  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("");

  const handleAddToCart = async () => {
    let food = data.find(
      item =>
        item.id === props.foodItem._id &&
        item.size === size
    );

    if (food) {
      dispatch({
        type: "UPDATE",
        id: props.foodItem._id,
        price: finalPrice,
        qty: parseInt(qty),
        size: size,
      });
    } else {
      dispatch({
        type: "ADD",
        id: props.foodItem._id,
        name: props.foodItem.name,
        price: finalPrice,
        qty: parseInt(qty),
        size: size,
      });
    }
  };
  let finalPrice = qty * parseInt(options[size]);
  useEffect(() => {
    setSize(priceRef.current.value);
  }, []);

  return (
    <div className="card food-card h-100">
      <div className="food-card-img">
        <img
          className="card-img-top"
          src={props.foodItem.img}
          alt={props.foodItem.name}
        />
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{props.foodItem.name}</h5>
        {props.foodItem.description ? (
          <p className="food-card-desc">{props.foodItem.description}</p>
        ) : null}

        <div className="food-card-controls">
          <select
            className="gf-select gf-select-qty"
            aria-label="Quantity"
            onChange={(e) => setQty(e.target.value)}
          >
            {Array.from(Array(6), (e, i) => {
              return (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              );
            })}
          </select>

          <select
            className="gf-select gf-select-size"
            aria-label="Size"
            ref={priceRef}
            onChange={(e) => setSize(e.target.value)}
          >
            {priceOptions.map((data) => {
              return (
                <option key={data} value={data}>
                  {data}
                </option>
              );
            })}
          </select>
        </div>

        <div className="food-card-footer">
          <span className="gf-price">₹{finalPrice}/-</span>
          <button
            type="button"
            className="gf-add-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;
