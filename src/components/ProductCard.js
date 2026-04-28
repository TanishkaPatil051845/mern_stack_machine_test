import React from 'react';

function ProductCard({ product , userId, onDelete}) {
    return(
        <div style={{border:"1px solid #ccc", padding:"10px", marginBottom:"10px", padding:"10px"}}>
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            
            // owner can check edit and delete button
            {product.createdBy === userId && (
                <>
                    <button style={{marginRight:"10px"}}>Edit</button>
                    <button onClick={() => onDelete(product.id)}>Delete</button>
                </>
            )}
        </div>
    );
}

export default ProductCard;