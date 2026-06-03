import React, { useState } from 'react'
import { CiGlobe } from "react-icons/ci";
function Header() {
  const names = ["Reservations", "Speical Offers", "Locations", "Vehicles", "Product & Services", "Chauffeur Drive"]
  const extra = ["Book A Car", "View/Modify/Cancel A Reservation", "Online Check-In", "Qualifications & Requirements"]
  const [extraItems, setExtraItems] = useState([])
  const handleDisplay = (item) => {
    if (item === "Reservations") {
      setExtraItems(extra)
    }
  }
  const handleHide = (item) => {
    if (item === "Reservations") {
      setExtraItems([])
    }
  }
  return (
    <div>
      <div className='flex justify-around w-screen'>
        <div>
          <img style={{ height: "35px" }} src="https://images.hertz.com/misc/overlay/hertz-logo-black.png" alt="Logo" />
        </div>
        <ul className='flex gap-5 font-sans'>
          {
            names.map((item, index) => (
              <li key={index} onMouseLeave={() => { handleHide(item) }} onMouseEnter={() => { handleDisplay(item) }}>{item}</li>
            ))
          }
        </ul>
        <CiGlobe className='text-3xl' />
        <div>EN/IN</div>
      </div>
      <ul className='w-[20vw] pl-8 gap-5 font-sans'>
        {
          extraItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))
        }
      </ul>
    </div>
  )
}

export default Header