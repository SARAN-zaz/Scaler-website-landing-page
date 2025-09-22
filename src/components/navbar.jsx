import { useState } from "react";
import { LuPhoneCall } from "react-icons/lu";
import { IoMenuSharp, IoCloseSharp } from "react-icons/io5";
import PhoneInput from "react-phone-number-input";


export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [value, setValue] = useState("");

  return (
    <>
      <nav className="bg-white shadow justify-between items-center px-2 py-3 relative z-50 font-mono">
        <div className="flex items-center space-x-2 w-full">
          <div>
            <img
              src="https://assets-v2.scaler.com/assets/scaler/svg/scaler-logo-new-15cddca2e0196e677600f6671b42a288bdc89c398adc29fe82b7441503c4b129.svg.gz"
              className="w-24 h-12 ml-40 mr-auto"
              alt="logo img"
            />
          </div>

          <a
            href="#"
            className="hidden lg:block ml-20  hover:text-blue-600 text-[15px] font-semibold cursor-pointer"
          >
            Devops Program
          </a>

          <button className="md:hidden p-2 bg-white border border-blue-600 text-blue-600 rounded-[8px] cursor-pointer text-[15px] font-bold flex items-center ml-auto">
            <LuPhoneCall />
            Request a Call
          </button>

          <button
            onClick={() => setIsSidebarOpen(true)}
            className="hidden lg:inline-flex items-center px-4 py-2 bg-white border border-blue-600 font-semibold text-blue-600 rounded-md hover:bg-blue-700 hover:text-white cursor-pointer ml-auto mr-40 select-none"
            type="button"
          >
            Login
          </button>

          <button className="text-blue-700 text-[35px] lg:hidden flex ml-auto cursor-pointer">
            <IoMenuSharp />
          </button>
        </div>
      </nav>

      <div
        className={`fixed top-0 right-0 h-full w-[40%] bg-white shadow-lg transform transition-transform duration-300 z-60
          ${isSidebarOpen ? "translate-x-0" : "translate-x-full"}`}
        aria-hidden={!isSidebarOpen}
      >
        <p className="flex justify-end text-2xl mr-10 mt-10">
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="cursor-pointer"
          >
            <IoCloseSharp />
          </button>
        </p>

        <div className="ml-10 space-y-2">
          <h2 className="text-3xl font-bold">Login</h2>
          <p className="text-gray-500">
            or{" "}
            <span className="text-blue-600 font-bold cursor-pointer">
              create your scaler account
            </span>
          </p>

          <label className="block text-sm font-medium mt-10 ">
            Mobile Number <span className="text-red-600">*</span>
          </label>
 
          <div className="flex gap-2 items-center">
            <div
              className="border border-neutral-400 rounded-sm px-2 py-2 bg-gray-50 text-sm cursor-pointer"
              defaultValue="+91"
            >
              <div className="w-20" value="+91">
                <PhoneInput
                    placeholder=""
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                  /></div>
            </div>
            <input
              type="tel"
              name="mobile"
              className="border border-neutral-400 rounded-sm px-3 py-1.5 w-9/12"
              placeholder="Enter your mobile number"
            />
          </div>

          <div className="flex flex-row mt-10 mr-10 items-center gap-3">
            <button className="bg-[#fd416d] hover:bg-[#ff5887] px-6 py-2 rounded-md text-white font-bold cursor-pointer">
              Login
            </button>
            <p className="text-blue-600 font-bold underline ml-60 cursor-pointer">
              continue using email
            </p>
          </div>

          <div className="flex items-center ">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-gray-500 text-sm font-medium">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          <div>
            <p className="text-gray-600">Log in using</p>
            <div className="flex flex-4 gap-10 w-13 mt-8 cursor-pointer">
              <img
                src="https://assets-v2.scaler.com/assets/auth/fb-oauth-517731fada42c712a42e21bf11e592ed9aaa24d6444e251754a3d828f7b5b28e.png.gz"
                alt="facebook logo"
              />
              <img
                src="https://assets-v2.scaler.com/assets/auth/ln-oauth-8fa2b2518a2b8c74034e267e3a26c0c808fe6c7f90e7602b8ce823a77ed13f8e.png.gz"
                alt="linkedin logo"
              />
              <img
                src="https://assets-v2.scaler.com/assets/auth/git-oauth-6e42df27a979324867fb032ee90829f1b437b1452e1656ad8350e1e2999851ba.png.gz"
                alt="github logo"
              />
              <img
                src="https://assets-v2.scaler.com/assets/auth/google-oauth-24cba186e53a1c30ef682062820af75fb8fb0814bd1d6ef1c448e888dfe39323.png.gz"
                alt="google logo"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
