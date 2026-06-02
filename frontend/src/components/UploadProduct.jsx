import React from "react";
import { uploadProduct } from "../APIS/authApi";
import { useToast } from "../context/ToastContext";
import "./UploadProduct.css";
import { CameraIcon, HourglassIcon, MapPinIcon } from "./SvgIcons";

const CATEGORIES = ["Mobiles", "Cars", "Bikes", "Electronics", "Furniture", "Fashion", "Books", "Pets"];
const CONDITIONS = ["New", "Like New", "Good", "Used", "Fair"];

function UploadProductForm({ onProductUploaded }) {
  const { addToast } = useToast();
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [category, setCategory] = React.useState(CATEGORIES[0]);
  const [condition, setCondition] = React.useState(CONDITIONS[3]); // Default: Used
  const [brand, setBrand] = React.useState("");
  const [city, setCity] = React.useState("");
  const [state, setState] = React.useState("");
  const [isNegotiable, setIsNegotiable] = React.useState(false);
  const [deliveryType, setDeliveryType] = React.useState("Cash on Delivery");
  const [images, setImages] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [detecting, setDetecting] = React.useState(false);

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      addToast("Geolocation is not supported by your browser.", "error");
      return;
    }

    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          if (data && data.address) {
            const addr = data.address;
            const cityVal = addr.city || addr.town || addr.village || addr.municipality || "";
            const stateVal = addr.state || addr.state_district || "";
            setCity(cityVal);
            setState(stateVal);
          } else {
            addToast("Unable to retrieve location details.", "error");
          }
        } catch (err) {
          console.error("Reverse geocoding error:", err);
          addToast("Failed to retrieve location details.", "error");
        } finally {
          setDetecting(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        addToast("Location access denied or unavailable.", "error");
        setDetecting(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    
    if (images.length + files.length > 4) {
      addToast("You can only upload up to 4 images per product listing.", "error");
      return;
    }
    
    files.forEach(file => {
      // Ensure file is an image
      if (!file.type.startsWith("image/")) {
        addToast("Please select only image files.", "error");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !title.trim()) {
      addToast("Listing Title is required.", "error");
      return;
    }
    if (title.trim().length < 3 || title.trim().length > 100) {
      addToast("Title must be between 3 and 100 characters.", "error");
      return;
    }

    if (!description || !description.trim()) {
      addToast("Detailed Description is required.", "error");
      return;
    }
    if (description.trim().length < 10 || description.trim().length > 2000) {
      addToast("Description must be between 10 and 2000 characters.", "error");
      return;
    }

    const parsedPrice = Number(price);
    if (isNaN(parsedPrice) || parsedPrice < 0) {
      addToast("Please enter a valid price greater than or equal to 0.", "error");
      return;
    }

    if (!category) {
      addToast("Please select a category.", "error");
      return;
    }

    if (images.length > 4) {
      addToast("You can only upload up to 4 images per product listing.", "error");
      return;
    }

    const data = {
      title: title.trim(),
      description: description.trim(),
      price: parsedPrice,
      category,
      condition,
      brand: brand ? brand.trim() : "",
      city: city ? city.trim() : "",
      state: state ? state.trim() : "",
      isNegotiable,
      deliveryType,
      images
    };

    try {
      setLoading(true);
      const response = await uploadProduct(data);

      addToast(response.message || "Product listed successfully", "success");

      // Reset states
      setTitle("");
      setDescription("");
      setPrice("");
      setCategory(CATEGORIES[0]);
      setCondition(CONDITIONS[3]);
      setBrand("");
      setCity("");
      setState("");
      setIsNegotiable(false);
      setDeliveryType("Cash on Delivery");
      setImages([]);

      // Trigger callback if provided
      if (typeof onProductUploaded === "function") {
        onProductUploaded();
      }
    } catch (err) {
      console.error("Upload error:", err);
      addToast("Failed to list item. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-card">
      <h3>List New Item for Sale</h3>

      <form className="upload-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Listing Title</label>
          <input
            type="text"
            id="title"
            placeholder="E.g., iPhone 15 Pro Max 256GB"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* File Photo Upload Box */}
        <div className="form-group image-upload-group">
          <label>Product Photos</label>
          <div className="file-input-wrapper">
            <input
              type="file"
              id="file-upload"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="file-input"
            />
            <label htmlFor="file-upload" className="file-input-btn" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
              <CameraIcon size={16} />
              <span>Choose Photos</span>
            </label>
            <span className="file-input-info">Select up to 4 photos of your item</span>
          </div>

          {images.length > 0 && (
            <div className="image-previews-grid">
              {images.map((img, idx) => (
                <div key={idx} className="preview-thumbnail-wrapper">
                  <img src={img} alt="preview" className="preview-thumbnail" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="remove-preview-btn"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="form-row-grid">
          <div className="form-group">
            <label htmlFor="price">Price (₹)</label>
            <input
              type="number"
              id="price"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="upload-select"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row-grid">
          <div className="form-group">
            <label htmlFor="condition">Condition</label>
            <select
              id="condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="upload-select"
            >
              {CONDITIONS.map(cond => (
                <option key={cond} value={cond}>{cond}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="brand">Brand</label>
            <input
              type="text"
              id="brand"
              placeholder="E.g., Apple, Honda, Nike"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            />
          </div>
        </div>

        <div className="location-detect-row">
          <button
            type="button"
            onClick={handleDetectLocation}
            className="detect-location-btn inline-detect animate-pulse"
            disabled={detecting}
          >
            {detecting ? (
              <>
                <HourglassIcon size={16} className="spin-icon" style={{ marginRight: "6px" }} /> Locating...
              </>
            ) : (
              <>
                <MapPinIcon size={16} style={{ marginRight: "6px" }} /> Auto-Detect Location
              </>
            )}
          </button>
        </div>

        <div className="form-row-grid">
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              placeholder="E.g., Mumbai"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="state">State</label>
            <input
              type="text"
              id="state"
              placeholder="E.g., Maharashtra"
              value={state}
              onChange={(e) => setState(e.target.value)}
            />
          </div>
        </div>

        <div className="form-row-grid">
          <div className="form-group">
            <label htmlFor="deliveryType">Delivery Method</label>
            <select
              id="deliveryType"
              value={deliveryType}
              onChange={(e) => setDeliveryType(e.target.value)}
              className="upload-select"
            >
              <option value="Cash on Delivery">Cash on Delivery (COD) Only</option>
            </select>
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={isNegotiable}
                onChange={(e) => setIsNegotiable(e.target.checked)}
              />
              <span>Price is Negotiable</span>
            </label>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Detailed Description</label>
          <textarea
            id="description"
            placeholder="Describe condition, specifications, and other details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

        <button disabled={loading} className="upload-submit-btn">
          {loading ? "Listing Product..." : "List Item on Marketplace"}
        </button>
      </form>
    </div>
  );
}

export default UploadProductForm;
