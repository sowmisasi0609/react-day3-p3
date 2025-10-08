export const validateCardNumber = (num) => {
  const regex = /^\d{16}$/; // 16 digits
  return regex.test(num);
};

export const validateExpiry = (exp) => {
  const regex = /^(0[1-9]|1[0-2])\/\d{2}$/; // MM/YY
  return regex.test(exp);
};

export const validateCVV = (cvv) => {
  const regex = /^\d{3}$/; // 3 digits
  return regex.test(cvv);
};

export const validateUPI = (upi) => {
  const regex = /^[\w.-]+@[\w.-]+$/; // simple UPI pattern
  return regex.test(upi);
};
