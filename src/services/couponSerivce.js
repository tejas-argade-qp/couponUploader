const API_URL = "https://api.example.com/upload"

export const uploadCoupons = async (coupons) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(coupons)
  })

  if (!response.ok) {
    throw new Error("Upload failed")
  }

  return response.json()
}