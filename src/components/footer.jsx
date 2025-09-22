import {
  FaFacebook,
  FaYoutube,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaQuora,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0e1014] text-gray-300 py-10 px-6 md:px-20 mt-15">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between gap-10">
        <div>
          <img
            src="https://assets-v2.scaler.com/assets/scaler/svg/footer-scaler-logo-ccdd7877f3cc8bfa0f7bee8e1b30bdbf8e6aab7828c604a6a22cf67db3824b5a.svg.gz"
            alt=""
            className="w-53"
          />

          <div className="flex gap-4 mt-4 text-[16px]">
            <FaFacebook className="hover:text-blue-500 cursor-pointer" />
            <FaYoutube className="hover:text-red-500 cursor-pointer" />
            <FaLinkedin className="hover:text-blue-400 cursor-pointer" />
            <FaTwitter className="hover:text-sky-400 cursor-pointer" />
            <FaInstagram className="hover:text-pink-500 cursor-pointer" />
            <FaQuora className="hover:text-red-600 cursor-pointer" />
          </div>

          <div className="flex gap-4 mt-10">
            <div>
              <img
                src="https://assets-v2.scaler.com/assets/scaler/svg/delve-iso-badge-8be35642f9969bd74348bc962d0c23da85512c662a9bbda4c1b56a2092deaf37.svg.gz"
                alt=""
                className="hover:cursor-pointer"
              />
            </div>
            <div>
              <img
                src="https://assets-v2.scaler.com/assets/scaler/svg/delve-soc-badge-7db44115c30f49a4599582ed6ee095b4047d6af21bfe10e1a1abb52c163f10d2.svg.gz"
                alt=""
                className="hover:cursor-pointer"
              />
            </div>
          </div>

          <div className="mt-10">
            <div className="flex items-center gap-3">
              <img
                src="https://assets-v2.scaler.com/assets/scaler/svg/qr_code-6a66adcb8b6ae184ff4eb7dc2b1e26461494bfca27cb596f4946c8b6d0a6667f.svg.gz"
                alt="QR Code"
                className="w-20 h-18"
              />

              <div>
                <p className="text-white font-bold mb-2">Download our App</p>

                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Google Play"
                    className="h-10"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">Scaler Offerings</h2>
          <ul className="mt-4 space-y-2">
            <li className="hover:cursor-pointer text-gray-500">
              Software Development (Academy)
            </li>
            <li className="hover:cursor-pointer text-gray-500">Data Science</li>
            <li className="hover:cursor-pointer text-gray-500">
              DevOps and Cloud Computing
            </li>
            <li className="hover:cursor-pointer text-gray-500">
              Advanced AI & Machine Learning
            </li>
            <li className="hover:cursor-pointer text-gray-500">
              Scaler School of Technology
            </li>
            <li className="hover:cursor-pointer text-gray-500">Scaler School of Business</li>
            <li className="hover:cursor-pointer text-gray-500">
              Scaler Neovarsity (Master's Program)
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">Resources</h2>
          <ul className="mt-4 space-y-2">
            <li className="hover:cursor-pointer text-gray-500">Events</li>
            <li className="hover:cursor-pointer text-gray-500">Scaler Topics</li>
            <li className="hover:cursor-pointer text-gray-500">Alumini Review</li>
            <li className="hover:cursor-pointer text-gray-500">Scaler Blogs</li>
            <li className="hover:cursor-pointer text-gray-500">Careers</li>
            <li className="hover:cursor-pointer text-gray-500">Terms of Use</li>
            <li className="hover:cursor-pointer text-gray-500">Privacy Policy</li>
          </ul>
        </div>

        <div> 
          <h2 className="text-white font-bold text-lg">Others</h2>
          <ul className="mt-4 space-y-2">
            <li className="hover:cursor-pointer text-gray-500"> About Us</li>
            <li className="hover:cursor-pointer text-gray-500">Contact Us</li>
            <li className="hover:cursor-pointer text-gray-500">
              Become a Mentaor
            </li>
            <li className="hover:cursor-pointer text-gray-500">Became a TA</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
