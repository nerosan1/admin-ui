import { useState, useEffect } from "react";
import { productApi } from "../../api/productApi";

export default function CreateProduct({ selectedProduct, onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    categoryId: "",
    basePrice: "",
    imageUrls: [""],
    variants: [{ size: "", color: "", stockQty: "", sku: "" }]
  });

  // ===== useEffect: sync form với selectedProduct =====
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!selectedProduct) {
        setForm({
          name: "",
          description: "",
          categoryId: "",
          basePrice: "",
          imageUrls: [""],
          variants: [{ size: "", color: "", stockQty: "", sku: "" }]
        });
        return;
      }

      // Nếu update, chỉ set basic info, không set images/variants
      setForm({
        name: selectedProduct.name || "",
        description: selectedProduct.description || "",
        categoryId: selectedProduct.categoryId || "",
        basePrice: selectedProduct.basePrice || "",
        imageUrls: [], // ẩn images
        variants: []   // ẩn variants
      });
    }, 0);

    return () => clearTimeout(timer);
  }, [selectedProduct]);

  // ===== HANDLERS =====
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (i, value) => {
    const images = [...form.imageUrls];
    images[i] = value;
    setForm({ ...form, imageUrls: images });
  };

  const handleVariantChange = (i, field, value) => {
    const variants = [...form.variants];
    variants[i][field] = value;
    setForm({ ...form, variants });
  };

  const addVariant = () => {
    setForm({
      ...form,
      variants: [...form.variants, { size: "", color: "", stockQty: "", sku: "" }]
    });
  };

  const submit = async () => {
    try {
      const payload = {
        ...form,
        basePrice: Number(form.basePrice),
        variants: form.variants.map(v => ({ ...v, stockQty: Number(v.stockQty) }))
      };

      if (selectedProduct) {
        // UPDATE
        await productApi.update(selectedProduct.id, payload);
        alert("✏️ Product updated");
      } else {
        // CREATE
        await productApi.create(payload);
        alert("✅ Product created");
      }

      onSuccess(); // refresh danh sách + reset form
    } catch (e) {
      console.error("Error:", e);
      alert("❌ Operation failed");
    }
  };

  // ===== UI =====
  return (
    <div className="bg-white p-6 rounded shadow">
      <h1 className="text-xl font-bold mb-4">
        {selectedProduct ? "Update Product" : "Create Product"}
      </h1>

      {/* BASIC INFO */}
      <div className="grid grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Product name"
          className="border p-2 rounded"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="categoryId"
          placeholder="Category ID"
          className="border p-2 rounded"
          value={form.categoryId}
          onChange={handleChange}
        />
        <input
          name="basePrice"
          type="number"
          placeholder="Base price"
          className="border p-2 rounded"
          value={form.basePrice}
          onChange={handleChange}
        />
      </div>

      <textarea
        name="description"
        placeholder="Description"
        className="border p-2 rounded w-full mt-4"
        value={form.description}
        onChange={handleChange}
      />

      {/* ===== ONLY SHOW IMAGES & VARIANTS WHEN CREATING ===== */}
      {!selectedProduct && (
        <>
          {/* IMAGES */}
          <h2 className="font-semibold mt-6">Images</h2>
          {form.imageUrls.map((url, i) => (
            <input
              key={i}
              placeholder="Image URL"
              className="border p-2 rounded w-full mt-2"
              value={url}
              onChange={(e) => handleImageChange(i, e.target.value)}
            />
          ))}

          {/* VARIANTS */}
          <h2 className="font-semibold mt-6">Variants</h2>
          {form.variants.map((v, i) => (
            <div key={i} className="grid grid-cols-4 gap-2 mt-2">
              <input
                placeholder="Size"
                className="border p-2 rounded"
                value={v.size}
                onChange={(e) => handleVariantChange(i, "size", e.target.value)}
              />
              <input
                placeholder="Color"
                className="border p-2 rounded"
                value={v.color}
                onChange={(e) => handleVariantChange(i, "color", e.target.value)}
              />
              <input
                placeholder="Stock"
                type="number"
                className="border p-2 rounded"
                value={v.stockQty}
                onChange={(e) => handleVariantChange(i, "stockQty", e.target.value)}
              />
              <input
                placeholder="SKU"
                className="border p-2 rounded"
                value={v.sku}
                onChange={(e) => handleVariantChange(i, "sku", e.target.value)}
              />
            </div>
          ))}

          <button onClick={addVariant} className="mt-3 text-blue-500">
            + Add variant
          </button>
        </>
      )}

      {/* SUBMIT */}
      <button
        onClick={submit}
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded"
      >
        {selectedProduct ? "Update Product" : "Create Product"}
      </button>
    </div>
  );
}
