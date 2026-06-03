import React from 'react'

function Hero() {
  return (
    <section className='min-h-225 bg-center bg-[url(https://images.hertz.com/content/Intl/1920x900_Hero_Banner/Homepage_asia_33.jpg)]'>
        <h1 className='text-white font-semibold pt-30 ml-8 text-5xl font-sans'>Hertz Rental Car. Let’s Go!</h1>
        <div className='flex justify-center items-center'>
          <div className='mt-8 flex items-center justify-center bg-white w-[95vw] h-[60vh] '>
            <div>
              <div className='flex gap-4  justify-start px-8 pt-8'>
                <form action="">
                  <select className='border-2 rounded-sm' name="" id="">
                    <option value="">Different Drop off option</option>
                    <option value="">Same Drop off option</option>
                  </select>
                </form>
                <span className='text-blue-600 font-bold'>Add a Discount code</span>
              </div>
              <div>
                <div className='flex items-center'>
                  <input className='p-2 border rounded-sm mx-8 h-12.5' type="text" name="pck-loc" id="pck-loc" placeholder='Pick-up Location' />
                  <input className='p-2 border rounded-sm mx-1 h-12.5' type="text" name="pck-date" id="pck-date" placeholder='Pick-up Date' />
                  <div className='flex flex-col border  rounded-sm ml-3 pl-2 py-1 pr-2'>
                    <div>
                      Pick up Time
                    </div>
                    <select className='border-2 rounded-sm' name="" id="">
                      <option value="">17:00</option>
                      <option value="">18:00</option>
                    </select>
                  </div>
                  <input className='p-2 border rounded-sm mx-8 h-12.5' type="text" name="pck-loc" id="pck-loc" placeholder='Drop-off Date' />
                  <div className='flex flex-col border  rounded-sm ml-3 pl-2 py-1 pr-2'>
                    <div>
                      Drop off Time
                    </div>
                    <select className='border-2 rounded-sm' name="" id="">
                      <option value="">17:00</option>
                      <option value="">18:00</option>
                    </select>
                  </div>
                  <button className='border font-bold font-xl ml-3 p-3 rounded-sm bg-[#fc0] '>View Vehicles</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Hero