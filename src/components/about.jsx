import image from "../assets/image.jpg"

export default function About() {
  return (
    <div className="max-w-4xl ml-10 md:ml-30 mt-8 px-4">
      <div className="bg-blue-50 px-4 py-2 rounded-md">
        <h2 className="text-xl font-bold text-[#1f63c2]">
          About this Masterclass
        </h2>
      </div>

      <div className="mt-4 space-y-2 text-gray-700">
        <p>
          Looking to break into infrastructure roles but confused between
          DevOps, SRE, Cloud Engineer, and Platform Engineer?
        </p>

        <p>
          Whether you're an early-stage developer, a working professional
          planning your next career move, or simply someone curious about how
          infrastructure teams operate, this is your chance to get real clarity
          from someone who's worked deep in these systems. Walk away from the
          session with actionable insight, role clarity, and a roadmap for where
          to invest your time next.
        </p>

        <p>
          Join us on
          <span className="font-semibold">6th September 2025, at 5:00 PM</span>,
          for a masterclass with
          <span className="font-semibold">@Anshuman Singh</span> that will
          demystify the responsibilities, skill sets, and growth paths for each
          of these high-demand roles.
        </p>

        <p className="">Register Now!</p>
      </div>

      <div className="bg-blue-50 px-4 py-2 rounded-md mt-8">
        <h2 className="text-xl font-bold text-[#1f63c2]">
          What you will gain from this Masterclass
        </h2>
      </div>

      <div className="mt-4 ">
        <ul className="list-disc text-gray-700 pl-6 mt-4">
          <li>
            Understand the fundamental distinctions between DevOps, SRE, Cloud
            Engineering, and Platform Engineering roles.{" "}
          </li>
          <li>
            Grasp the core principles of DevOps, emphasising collaboration,
            automation, and a culture of continuous improvement.
          </li>
          <li>
            Explore the foundational concepts of Site Reliability Engineering
            (SRE), focusing on reliability, scalability, and the use of
            automation to manage complex systems
          </li>
          <li>
            Understand different levels in these roles and how salaries change
            for different roles with increasing levels and experience.
          </li>
        </ul>
      </div>

      <div className="bg-blue-50 px-4 py-2 rounded-md mt-8">
        <h2 className="text-xl font-bold text-[#1f63c2]">Meet Anshuman Sing</h2>
      </div>

      <div className="mt-4">
        <ul className="list-disc text-gray-700 pl-6 mt-4">
          <li>Co-founder, Scaler </li>
          <li>
            Worked with Mark Zuckerberg & led the team that built Facebook
            Messenger
          </li>
          <li>
            Was responsible for setting up Facebook's office outside the US
          </li>
          <li>Former Tech Team Lead at Facebook</li>
          <li>
            Star coder who represented India in the ICPC world finals twice
          </li>
        </ul>

        <br />
        <p>
          <strong>Certificates:</strong> All attendees get certificates from
          Scaler Academy! Please be careful while entering your details while
          registering, since they will go on your certificates.
        </p>
      </div>

      <div className="bg-blue-50 px-4 py-2 rounded-md mt-8">
        <h2 className="text-xl font-bold text-[#1f63c2]">
          This Masterclass is for
        </h2>
      </div>

      <div className="flex justify-center items-center space-x-16 ">
        <div className="flex  items-center space-x-6 py-10">
          <img
            className="w-17.5 "
            src="https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/025/661/original/mc_for_1.webp?1676371296"
            alt=""
          />
          <span>SDEs looking to upskill</span>
        </div>

        <div className="flex justify-center items-center space-x-6 ">
          <img
            className="w-17.5 "
            src="https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/025/662/original/mc_for_2.webp?1676371311"
            alt=""
          />
          <span>
            SDEs wanting to change from Service to <br /> Product Companies
          </span>
        </div>
      </div>

      <div className="bg-blue-50 px-4 py-2 rounded-md ">
        <h2 className="text-xl font-bold text-[#1f63c2]">
          What our Learners have to say
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:items-stretch ">

        <div className=" ">
        <img
          src="https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/025/669/original/mc_test_1.webp?1676372580"
          alt="feedback 1"
          className=""
        />
        </div>
        
        <div>
        <img
          src="https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/025/669/original/mc_test_1.webp?1676372580"
          alt="feedback 2"
        />
        </div>
        
        <div>
        <img
          src="https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/025/670/original/mc_test_3.webp?1676372595"
          alt="feedback 3"
        />
        </div>
      
      </div>

      <div className="mt-8">
        <img src={image} alt="" className="h-85 w-7xl"/>
      </div>

      

      <div className="bg-blue-50 px-4 py-2 rounded-md mt-6 ">
        <h2 className="text-xl font-bold text-[#1f63c2]">
          About Scaler Academy
        </h2>
      </div>

      <div className="mt-5 space-y-2 text-gray-700">
        <p>
          Many aspirants (like us!) who enter software engineering are exposed
          to conventional teaching methods and are taught to 'cram' content.
          This creates a gap in their Computer Science learning, makes them
          underconfident, and prevents them from accelerating in their career.
          Enter Scaler Academy!
        </p>

        <p>
          Scaler Academy is a tailor-made program, by the industry, for the
          industry. It is to help master the foundations of Computer Science
          (Data Structure Algorithms & System Design) and take their career to
          the next level, via:
        </p>

        <div className="mt-4">
          <ul className="list-disc text-gray-700 pl-10 mt-5">
            <li>
              A <span className="font-bold"> Structured, Guided </span>and
              <span className="font-bold">Industry-Vetted curriculum</span>
            </li>
            <li>
              <span className="font-bold">Live Classes</span>by
              <span className="font-bold">Experts</span> who have been there,
              done that
            </li>
            <li>
              <span className="font-bold">Guided 1:1 Mentorship</span> from
              Industry Veterans
            </li>
            <li>
              <span className="font-bold">
                Hyper-personalised learning experience
              </span>
              through real-life projects
            </li>
            <li>
              Dedicated
              <span className="font-bold">
                Career Support, Placement Assistance & 900 Employer Partners
              </span>
            </li>
            <li>
              Aspirational peer group of
              <span className="font-bold">30K+ Scaler Students</span> & Alumni
            </li>
            <li>
              We've introduced <span className="font-bold"> 2 Electives </span>
              - Advanced DSA Data Structure Algorithms for Competitive
              Programming, and Product Management to help you further accelerate
              your tech career. These will be taught at the end of the course,
              and are entirely optional. However, they provide deep insight into
              crucial topics, so we strongly advise you to opt for them! NEW!
              You can now get a sense of our core offering for free. Experience
              everything that the Academy offers and take the leap to your dream
              company. Attend a Free Class, watch Recorded content from our
              experts, attempt practice problems and block a mentor from top
              tech companies to get structured guidance
            </li>
          </ul>
          <p className="mt-4">
            The
            <span className="font-bold">
              curriculum is designed to make you a solid engineer
            </span>
            by preparing you for the toughest challenges you may face as you
            make headway in your career.
          </p>
        </div>
      </div>
    </div>
  )
}