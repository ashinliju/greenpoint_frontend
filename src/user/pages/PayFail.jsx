import React from 'react'

export default function PayFail() {
  return (
    <div>
      
<div className="fixed inset-0 h-dvh w-full overflow-hidden">
  <img
    src="https://www.bing.com/th/id/OGC.effe2961b8bba037e902f407897e033a?r=0&o=7&pid=1.7&rm=3&rurl=https%3a%2f%2feasyfashion.com.bd%2fwp-content%2fuploads%2f2021%2f04%2fpayment-failed-min.gif&ehk=zOURKpxRcGiR7QsCYBnkuMiD%2bxnMRCeAZBxAJZsSgiw%3d"
    alt="Payment failed animation"
    className="h-full w-full object-cover object-center"
  />

  <div className="absolute inset-0 flex flex-col items-center justify-end pb-10">
    <h1 className="text-2xl font-bold text-red-600 sm:text-4xl">
      Payment Failed!
    </h1>

    <p className="mt-2 text-center text-black">
      Something went wrong. Please try again.
    </p>
  </div>
</div>
    </div>
  )
}
