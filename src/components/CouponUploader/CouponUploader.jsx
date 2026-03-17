import React, {useState} from "react";
import { useCouponUpload } from "../../hooks/useCouponUpload";
import CouponTable from "./CouponTable";
import "./CouponUploader.css";

const CouponUploader = () => {

  const {
    coupons,
    errors,
    loading,
    message,
    processFile,
    upload
  } = useCouponUpload();

  const [dragActive,setDragActive] = useState(false)
  const [fileName,setFileName] = useState("")

  const handleDrop = (e)=>{
    e.preventDefault()
    setDragActive(false)

    const file = e.dataTransfer.files[0]
    if(file){
      setFileName(file.name)
      processFile(file)
    }
  }

  const handleDragOver = (e)=>{
    e.preventDefault()
    setDragActive(true)
  }

  const handleDragLeave = ()=>{
    setDragActive(false)
  }

  const handleFileChange = (e)=>{
    const file = e.target.files[0]
    if(file){
      setFileName(file.name)
      processFile(file)
    }
  }

  return (

    <div className="container">

      <h2 className="title">Coupon Upload Dashboard</h2>

      <div
        className={`dropZone ${dragActive ? "activeDrop" : ""}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >

        <p>Drag & Drop JSON file here</p>
        <p>or</p>

        <input
          type="file"
          accept=".json"
          onChange={handleFileChange}
        />

        {fileName && (
          <p className="fileName">
            Uploaded File: {fileName}
          </p>
        )}

      </div>

      {errors.length > 0 && (
        <div className="errorBox">
          {errors.map((err,i)=>(
            <p key={i}>{err}</p>
          ))}
        </div>
      )}

      {coupons.length > 0 && (
        <>
          <p className="countInfo">
            Valid Coupons: {coupons.length}
          </p>

          <CouponTable coupons={coupons}/>
        </>
      )}

      <button
        className="uploadBtn"
        onClick={upload}
        disabled={loading}
      >
        {loading ? "Uploading..." : "Upload Coupons"}
      </button>

      {message && (
        <div className="messageBox">
          {message}
        </div>
      )}

    </div>
  )
}

export default CouponUploader