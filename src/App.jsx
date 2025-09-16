import React from "react";
import { Shop } from "./components/Shop/Shop.jsx";

function App() {
    return (
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
            <h1>My Online Store</h1>
            <Shop />
        </div>
    );
}

export default App;
