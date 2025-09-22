export default function events() {
  return (
    <section className="bg-[#f5f8ff] py-12 px-4 rounded max-w-4xl ml-30 mt-25">
      <div className="max-w-[400px] ">
        <div className="flex items-center mb-10 gap-3">
          <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>
          <button className="bg-[#fd416d] hover:bg-[#f92f5e] px-6 py-3 rounded-md text-white font-bold ">
            Explore all
          </button>
        </div>

        <div className="bg-white rounded-lg overflow-hidden shadow-md ">
          <img
            className="w-full h-auto object-cover"
            src="https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/148/325/original/M619_Lp_banner_%281%29_%281%29.webp?1756825742"
            alt=""
          />
          <div className="p-4">
            <h3 className="text-[21px] leading-4 font-semibold text-black mb-3">Fundamentals of Docker & Kubernetes</h3>
            <p className="text-gray-700"><strong>Start time:</strong> September 11, 2025 7:30 PM (IST)</p>
            <p className="text-gray-700"><strong>End time:</strong> September 11, 2025 10:30 PM (IST)</p>
            <hr className="mt-4  border-gray-300" />
            <button className="mt-4 bg-blue-700 text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-900 flex ml-auto" >Register Now link</button>
          </div>
        </div>
      </div>
    </section>
  );
}
