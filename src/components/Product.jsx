import React from "react";

export const Product = ({ product, image, onBuy }) => {
    return (
        <div style={{
            border: "1px solid #ccc",
            padding: "10px",
            margin: "10px",
            width: "200px",
            textAlign: "center"
        }}>
            <img src={image} alt={product.name} style={{ width: "100%" }} />
            <h3>{product.name}</h3>
            <button onClick={() => onBuy(product)}>Buy now</button>
        </div>
    );
};
