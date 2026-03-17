import React from "react";

const CouponTable = ({coupons}) => {

  return (
    <table className="couponTable">

      <thead>
        <tr>
          <th>Coupon Code</th>
          <th>Discount</th>
          <th>Expiry Date</th>
        </tr>
      </thead>

      <tbody>

        {coupons.map((c,i)=>(
          <tr key={i}>
            <td>{c.code}</td>
            <td>${c.discountAmount}</td>
            <td>{c.expiryDate}</td>
          </tr>
        ))}

      </tbody>

    </table>
  )

}

export default CouponTable