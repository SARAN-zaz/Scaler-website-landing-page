import Registrationcard from "./registrationcard";





export default function hero() {
  return (
    <div className="w-full overflow-x-hidden">
      <div>
        {/*large screen image */}
        <img
          src="https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/146/063/original/Lp_banner_%285%29.webp?1756202406"
          className="hidden md:block w-full h-auto object-cover"
          alt=""
        />

        {/*small screen image */}
        <img
          src="https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/146/064/original/MB__%284%29.webp?1756202417"
          className="w-full h-auto object-cover md:hidden"
          alt=""
        />
      </div>
      
      <Registrationcard/>
      
      <div className="max-w-5xl ml-10 md:ml-30 mt-6 md:mt-10 px-4 ">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 ">
          DevOps vs. SRE vs. Cloud Engineer vs.
          <br />
          Platform Engineer
        </h1>

        <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 text-gray-600 text-sm md:text-base">
            <p>
              <span className="font-bold">STARTS ON:</span>
              <span className="ml-2">September 6, 2025 5:00 PM (IST)</span>
              <span className="ml-6 font-bold">ENDS ON:</span>
              <span className="ml-2">September 6, 2025 7:00 PM (IST)</span>
            </p>
            <p>
              <span className="font-bold">VENUE:</span>
              <span className="ml-2">Online</span>
            </p>
          </div>

          <div className="mr-30">
            <button className="bg-emerald-600 text-white font-medium px-4 py-2 rounded-md hover:bg-emerald-700 transition md:w-auto w-2xl">
              View Upcoming Events
            </button>
          </div>
        </div>
        <hr className="mt-6 border-gray-300 md:w-[87%] max-w-full " />
      </div> 
    </div>
  );
}
