import React from "react";
import { Product } from "../Product.jsx";
import data from "../../db/data.json";

const images = [
    "https://picsum.photos/200/150?random=1",
    "https://picsum.photos/200/150?random=2",
    "https://picsum.photos/200/150?random=3",
    "https://picsum.photos/200/150?random=4"
];

export const Shop = () => {
    const handleBuy = (product) => {
        console.log(`Bought: id=${product.id}, name=${product.name}`);
    };

    return (
        <div style={{ display: "flex", flexWrap: "wrap" }}>
            {data.products.map((product) => {
                // выбираем случайное изображение
                const img = images[Math.floor(Math.random() * images.length)];
                return (
                    <Product
                        key={product.id}
                        product={product}
                        image={img}
                        onBuy={handleBuy}
                    />
                );
            })}
        </div>
    );
};
