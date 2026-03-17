import { useState } from "react"
import { toast } from "react-toastify";
import { validateCoupon } from "../utils/couponValidator"
import { uploadCoupons } from "../services/couponSerivce"

export const useCouponUpload = () => {

  const [coupons, setCoupons] = useState([])
  const [errors, setErrors] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const processFile = (file) => {

    if (!file) return

    if (file.type !== "application/json") {
      setErrors(["Only JSON files allowed"])
      return
    }

    const reader = new FileReader()

    reader.onload = (event) => {

      try {
        const data = JSON.parse(event.target.result)

        if (!Array.isArray(data)) {
          setErrors(["JSON must be an array"])
          return
        }

        const validCoupons = []
        const validationErrors = []
        const codeSet = new Set()

        data.forEach((coupon, index) => {

          const errs = validateCoupon(coupon, index, codeSet)

          if (errs.length) {
            validationErrors.push(...errs)
          } else {
            validCoupons.push(coupon)
          }

        })

        setCoupons(validCoupons)
        setErrors(validationErrors)

      } catch {
        setErrors(["Invalid JSON file"])
      }

    }

    reader.readAsText(file)

  }

  const upload = async () => {
    if (!coupons.length) {
      setMessage("No valid coupons to upload")
      toast.error("No valid coupons to upload")
      return
    }
    try {
      setLoading(true)
      await uploadCoupons(coupons)
      setMessage("Upload successful")
      toast.success("Upload successful")
      setCoupons([])
    } catch {
      setMessage("Upload failed")
      toast.error("Upload failed")
    } finally {
      setLoading(false)
    }
  }

  return {
    coupons,
    errors,
    loading,
    message,
    processFile,
    upload
  }

}