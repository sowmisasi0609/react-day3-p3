import React, { useState, useEffect } from "react";
import {
  validateCardNumber,
  validateExpiry,
  validateCVV,
  validateUPI,
} from "./Validation";
import "../styles.css";

const CheckoutForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    paymentMode: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    upi: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [editable, setEditable] = useState(true);

  // Reset after 5s
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        resetForm();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitted]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // live validation
    if (name === "cardNumber" && value) {
      setErrors((prev) => ({
        ...prev,
        cardNumber: validateCardNumber(value) ? "" : "Invalid Card Number",
      }));
    }
    if (name === "expiry" && value) {
      setErrors((prev) => ({
        ...prev,
        expiry: validateExpiry(value) ? "" : "Invalid Expiry (MM/YY)",
      }));
    }
    if (name === "cvv" && value) {
      setErrors((prev) => ({
        ...prev,
        cvv: validateCVV(value) ? "" : "Invalid CVV",
      }));
    }
    if (name === "upi" && value) {
      setErrors((prev) => ({
        ...prev,
        upi: validateUPI(value) ? "" : "Invalid UPI ID",
      }));
    }
  };

  const validate = () => {
    let newErrors = {};
    // shipping validation
    if (!formData.name) newErrors.name = "Name required";
    if (!formData.phone) newErrors.phone = "Phone required";
    if (!formData.street) newErrors.street = "Street required";
    if (!formData.city) newErrors.city = "City required";
    if (!formData.state) newErrors.state = "State required";
    if (!formData.pincode) newErrors.pincode = "Pincode required";
    if (formData.pincode && !/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Pincode must be 6 digits";
    }

    // payment validation
    if (!formData.paymentMode) newErrors.paymentMode = "Select payment mode";
    if (formData.paymentMode === "Card") {
      if (!validateCardNumber(formData.cardNumber))
        newErrors.cardNumber = "Invalid card number";
      if (!validateExpiry(formData.expiry))
        newErrors.expiry = "Invalid expiry (MM/YY)";
      if (!validateCVV(formData.cvv)) newErrors.cvv = "Invalid CVV";
    }
    if (formData.paymentMode === "UPI") {
      if (!validateUPI(formData.upi)) newErrors.upi = "Invalid UPI ID";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // mock API
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitted(true);
      setEditable(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
      paymentMode: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      upi: "",
    });
    setErrors({});
    setSubmitted(false);
    setEditable(true);
  };

  return (
    <div className="form-container">
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <h2>Shipping Address</h2>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            disabled={!editable}
            className={errors.name ? "error" : ""}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            disabled={!editable}
            className={errors.phone ? "error" : ""}
          />
          {errors.phone && <p className="error-text">{errors.phone}</p>}

          <input
            type="text"
            name="street"
            placeholder="Street"
            value={formData.street}
            onChange={handleChange}
            disabled={!editable}
            className={errors.street ? "error" : ""}
          />
          {errors.street && <p className="error-text">{errors.street}</p>}

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            disabled={!editable}
            className={errors.city ? "error" : ""}
          />
          {errors.city && <p className="error-text">{errors.city}</p>}

          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            disabled={!editable}
            className={errors.state ? "error" : ""}
          />
          {errors.state && <p className="error-text">{errors.state}</p>}

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            disabled={!editable}
            className={errors.pincode ? "error" : ""}
          />
          {errors.pincode && <p className="error-text">{errors.pincode}</p>}

          <button
            type="button"
            onClick={() => setEditable(!editable)}
            className="edit-btn"
          >
            {editable ? "Lock Address" : "Edit Address"}
          </button>

          <h2>Payment Details</h2>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="paymentMode"
                value="Card"
                checked={formData.paymentMode === "Card"}
                onChange={handleChange}
              /> Card
            </label>
            <label>
              <input
                type="radio"
                name="paymentMode"
                value="UPI"
                checked={formData.paymentMode === "UPI"}
                onChange={handleChange}
              /> UPI
            </label>
            <label>
              <input
                type="radio"
                name="paymentMode"
                value="COD"
                checked={formData.paymentMode === "COD"}
                onChange={handleChange}
              /> Cash on Delivery
            </label>
          </div>
          {errors.paymentMode && <p className="error-text">{errors.paymentMode}</p>}

          {formData.paymentMode === "Card" && (
            <div>
              <input
                type="text"
                name="cardNumber"
                placeholder="Card Number (16 digits)"
                value={formData.cardNumber}
                onChange={handleChange}
                className={errors.cardNumber ? "error" : ""}
              />
              {errors.cardNumber && (
                <p className="error-text">{errors.cardNumber}</p>
              )}

              <input
                type="text"
                name="expiry"
                placeholder="MM/YY"
                value={formData.expiry}
                onChange={handleChange}
                className={errors.expiry ? "error" : ""}
              />
              {errors.expiry && (
                <p className="error-text">{errors.expiry}</p>
              )}

              <input
                type="password"
                name="cvv"
                placeholder="CVV"
                value={formData.cvv}
                onChange={handleChange}
                className={errors.cvv ? "error" : ""}
              />
              {errors.cvv && <p className="error-text">{errors.cvv}</p>}
            </div>
          )}

          {formData.paymentMode === "UPI" && (
            <div>
              <input
                type="text"
                name="upi"
                placeholder="yourname@upi"
                value={formData.upi}
                onChange={handleChange}
                className={errors.upi ? "error" : ""}
              />
              {errors.upi && <p className="error-text">{errors.upi}</p>}
            </div>
          )}

          <button type="submit" className="submit-btn">Place Order</button>
        </form>
      ) : (
        <p className="success-msg">✅ Order Placed Successfully! 🎉</p>
      )}
    </div>
  );
};

export default CheckoutForm;
