import { useEffect,useState } from "react";
import {api} from "../services/api";
import ProductCard from "../components/ProductCard";

function Dashboard() {
    const [products, setProducts] = useState([]);
    const userId = localStorage.getItem("userId");
    const fetchProducts = () =>{
        api("/products")
        .then(data => setProducts(data));
    };
    useEffect(()=>{
        fetchProducts();
    }, []); 

    // Add product function
    const addProduct = async() =>{
       await api("/products","POST",{name:"Mobile",category:"Electronics",price:20000,stock:10});
         fetchProducts();
    };

    // Delete product function
    const deleteProduct = async(id) =>
    {
        await api(`/products/${id}`,"DELETE");
        fetchProducts();
    };

    // Edit product function
    const editProduct = async(id) =>{
        await api(`/products/${id}`,"PUT",{name:"Mobile",category:"Electronics",price:20000,stock:10});
        fetchProducts();
    };

    return(
        <div>
            <h2>Dashboard</h2>
            <button onClick={addProduct}>Add Product</button>
            {products.map(product => (
                <ProductCard key={product.id} product={product} userId={userId} onDelete={deleteProduct} />
            ))}
        </div>
    );
}

export default Dashboard;