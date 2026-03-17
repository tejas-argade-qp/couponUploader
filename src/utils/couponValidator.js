export const validateCoupon = (coupon, index, existingCodes) => {
  const errors = []

  if (!coupon.code || typeof coupon.code !== "string") {
    errors.push(`Row ${index + 1}: Coupon code missing`)
  }

  if (existingCodes.has(coupon.code)) {
    errors.push(`Row ${index + 1}: Duplicate coupon code`)
  }

  if (
    typeof coupon.discountAmount !== "number" ||
    coupon.discountAmount < 1 ||
    coupon.discountAmount > 1000
  ) {
    errors.push(`Row ${index + 1}: Discount must be between 1 and 1000`)
  }

  if (!coupon.expiryDate || isNaN(Date.parse(coupon.expiryDate))) {
    errors.push(`Row ${index + 1}: Invalid expiry date`)
  }

  if (new Date(coupon.expiryDate) < new Date()) {
    errors.push(`Row ${index + 1}: Coupon expired`)
  }

  existingCodes.add(coupon.code)

  return errors
}