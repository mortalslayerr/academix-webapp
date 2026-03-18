import React, { useRef } from "react";

export const OTPInput = ({ length = 6  , value , onChange}) => {
  const inputs = useRef([]);

  var otp = [];
  const handleChange = (e, index) => {
    const val = e.target.value;
    const otpArray = value.split("");
    otpArray[index] = val;
    onChange(otpArray.join("").padEnd(length, ""));
    if (val.length === 1 && index < length - 1) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <div className="flex gap-2 md:gap-4  justify-center mb-8">
      {[...Array(length)].map((_, i) => (
        <div key={i}>
          <label htmlFor={`code-${i}`} className="sr-only">
            Code {i + 1}
          </label>
          <input
            type="text"
            id={`code-${i}`}
            maxLength="1"
            ref={(el) => (inputs.current[i] = el)}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className="block w-10 h-10 md:w-14 md:h-14 text-2xl font-bold text-center text-gray-900 bg-white border border-gray-400 rounded-md focus:outline-none  focus:border-primary  focus:border-2"
          />
        </div>
      ))}
    </div>
  );
};
