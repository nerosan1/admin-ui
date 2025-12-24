import CreateProduct from "./CreateProduct";
import { productApi } from "../../api/productApi";
import { useEffect, useState } from "react";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null); // product đang edit

  // fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await productApi.getProducts();
        setProducts(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product); // chọn product để edit
    window.scrollTo({ top: 0, behavior: "smooth" }); // scroll lên form
  };

  const refreshProducts = async () => {
    try {
      const res = await productApi.getProducts();
      setProducts(res.data.data);
      setSelectedProduct(null); // reset form
    } catch (err) {
      console.error(err);
    }
  };

  const applyDiscount = async (productId, discountPercent) => {
    if (!discountPercent) return alert("Missing discount percent");
    try {
      await productApi.applyDiscount(productId, Number(discountPercent));
      alert("✅ Discount applied");
      refreshProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to apply discount");
    }
  };

  const deactivate = async (productId) => {
    try {
      await productApi.deactivate(productId);
      alert("🛑 Product deactivated");
      refreshProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to deactivate product");
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Products</h1>

      {/* FORM CREATE / UPDATE */}
      <CreateProduct
        selectedProduct={selectedProduct}
        onSuccess={refreshProducts} // callback sau khi create/update
      />

      {/* LIST PRODUCTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-4 rounded shadow cursor-pointer hover:shadow-lg"
            onClick={() => handleSelectProduct(product)} // click để edit
          >
            <h2 className="font-semibold text-lg">{product.name}</h2>
            <p className="text-sm text-gray-500">{product.description}</p>
            <p className="text-sm">Price: <b>${product.basePrice}</b></p>
            <p className="text-sm text-gray-400">Category ID: {product.categoryId}</p>

            <div className="flex gap-2 mt-2">
              <button
                onClick={(e) => { e.stopPropagation(); applyDiscount(product.id, 10); }} // ví dụ discount 10%
                className="bg-green-600 text-white px-3 rounded"
              >
                Discount 10%
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); deactivate(product.id); }}
                className="bg-red-500 text-white px-3 rounded"
              >
                Deactivate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
