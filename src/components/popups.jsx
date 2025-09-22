

export default function popups() {
  return (
    <div className="fixed bottom-0 bg-[#ee495f] text-white w-full flex justify-center p-1 ">
      <p className="text-sm flex flex-row gap-2 items-center font-medium">
    
        <span className="w-5">
          <img
            src="https://assets-v2.scaler.com/assets/technical-support-d11d16e019dbb2885dda285f9a01e7e03ebbb8e696e5e874bfe1e7e532117626.png.gz"
            alt=""
          />
        </span>
        Need Help? Talk to us at <span className="text-[16px]">08045579579</span> or
        <a href="#" className="underline text-[16px]">
          Request a Call
        </a>
      </p>
    </div>
  );
}
