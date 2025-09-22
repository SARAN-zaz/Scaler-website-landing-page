import React, { useState } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

export default function Registrationcard() {
  const [value, setValue] = useState("");
  return (
    <div className=" min-h-0 flex items-center justify-around  lg:fixed lg:-top-5 lg:right-5 lg:h-full mt-1.5 ">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-md lg:overflow-y-auto lg:max-h-[57vh] ">
        <div className="bg-[#305fb7] text-white p-6 rounded-t-xl">
          <h2 className="text-xl font-semibold">Oops the class is over!</h2>
          <p className="text-sm mt-1">
            Don't worry! We've got your back. Connect with our team to know
            about upcoming interesting events.
          </p>
        </div>

        <form className="p-6 space-y-4 ">
          <div>
            <label className="block text-sm font-medium mb-1">
              Email Id <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              name="email"
              className="w-full border border-neutral-400  rounded-lg px-3 py-2 focus:outline-none focus:ring-0 focus:ring-blue-300"
              placeholder="Enter your Email ID"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="name"
                className="w-full border border-neutral-400 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="Enter your Full Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Graduation Year <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="graduation"
                className="w-full border border-neutral-400 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="Year of Graduation"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Job Title <span className="text-red-600">*</span>
              </label>
              <select
                name="job"
                className="w-full border border-neutral-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-0 focus:ring-blue-300 text-xs "
              >
                <option value="Engineering leadership">
                  Engineering leadership
                </option>
                <option value="Student">
                  Software Development Engineer(Backend)
                </option>
                <option value="Software Engineer">
                  Software Development Engineer(Frontend)
                </option>
                <option value="Other">
                  Software Developmentr Engineer (Fullstack)
                </option>
                <option value="Other">Data Scientist</option>
                <option value="">Android engineer</option>
                <option value="ios Engineer">ios Engineer</option>
                <option value="">Devops Engineer</option>
                <option value="">Support Engineer</option>
                <option value="">Research Engineer</option>
                <option value="">Engineering Intern</option>
                <option value="">QA Engineer</option>
                <option value="">Co-founder</option>
                <option value="">SDEDT</option>
                <option value="">Product Manager</option>
                <option value="">Product Designer</option>
                <option value="">Backend Architect</option>
                <option value="">Program Manager</option>
                <option value="">Release Engineer</option>
                <option value="">Security Leadership</option>
                <option value="">Database Administator</option>
                <option value="">Data Analyst</option>
                <option value="">Data Engineer</option>
                <option value="">Non Coder</option>
                <option value="">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Program <span className="text-red-600">*</span>
              </label>
              <select
                name="program"
                className="w-full border border-neutral-400 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-300 text-xs"
              >
                <option value="Software Development (Academy)">
                  Software Development (Academy)
                </option>
                <option value="Data Science">Data Science</option>
                <option value="AI & Machine Learning">
                  AI & Machine Learning
                </option>
                <option value="Devops">Devops</option>
                <option value="MS in CSE">MS in CSE</option>
              </select>
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-sm font-medium mb-1">
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <div className="flex gap-5">
              <div
                className="border border-neutral-400 rounded-lg px-2 py-2 bg-gray-50 w-20"
                defaultValue="+91"
              >
                <div value="+91">
                  <PhoneInput
                    placeholder=""
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                  />
                </div>
              </div>
              <input
                type="tel"
                name="mobile"
                className="flex-1 border border-neutral-400 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="Enter your mobile number"
              />
            </div>
            <p className="text-xs text-gray-500 mt-8">
              You'll receive an OTP on this number for verification
            </p>
          </div>

          <div className="">
            <p className="text-sm text-gray-500">
              By continuing, I have read and agree to Scaler's
              <a href="#" className="text-gray-900 ">
                Terms
              </a>
              and
              <a href="#" className="text-gray-900 ">
                Privacy Policy
              </a>
              .
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-red-500 text-white font-medium py-2 px-4 rounded hover:bg-gray-500 transition cursor-pointer"
          >
            Request a Call
          </button>
        </form>
      </div>
    </div>
  );
}
