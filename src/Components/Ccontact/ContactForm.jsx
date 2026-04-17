import React from "react";

const ContactForm = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50  text-[14px] overflow-hidden ">
      <form className="w-full max-w-2xl bg-white px-2">
        <div className="grid grid-cols-1 gap-2">
          {/* First Name */}
          <div className="">
            <label className="block text-sm ">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full border border-black text-[12px] "
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block font-medium">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full border border-black text-[12px] "
            />
          </div>

          {/* Email */}
          <div>
            <label className="block font-medium">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              className="w-full border border-black text-[12px] "
            />
          </div>

          {/* Job Title */}
          <div>
            <label className="block font-medium">Job Title</label>
            <input
              type="text"
              className="w-full border border-black text-[12px]"
            />
          </div>

          {/* Company */}
          <div>
            <label className="block font-medium">
              Company <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full border border-black text-[12px] "
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block font-medium">Phone</label>
            <input
              type="text"
              className="w-full border border-black text-[12px] "
            />
          </div>

          {/* How can we help? */}
          <div>
            <label className="block font-medium">
              How can we help? <span className="text-red-500">*</span>
            </label>
            <select className="w-full border border-blacktext-[12px]">
              <option>Business</option>
              <option>Support</option>
              <option>Other</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block font-medium">
              Please share a bit more on why you contacted us today
            </label>
            <input
              type="text"
              className="w-full border border-black text-[12px] "
            />
          </div>

          {/* Country */}
          <div>
            <label className="block font-medium">
              Country <span className="text-red-500">*</span>
            </label>
            <select className="w-full border border-blacktext-[12px]">
              <option>-- Please Select --</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
            </select>
          </div>

          {/* Email Opt-in */}
          <div>
            <p className="text-sm mb-1">
              I agree to receive emailed reports, articles, and event
              invitations. I understand I may unsubscribe at any time by
              clicking the link included in emails.
            </p>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input type="radio" name="emailOptIn" className="mr-2" /> Yes
              </label>
              <label className="flex items-center">
                <input type="radio" name="emailOptIn" className="mr-2" /> No
              </label>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="flex items-start gap-2">
            <input type="checkbox" />
            <p className="text-sm">
              I have read and accept the terms of use. The submission of
              personal information through this page is subject to Deloitte's{" "}
              <a href="#" className="text-blue-600 underline">
                Privacy Statement
              </a>{" "}
              and{" "}
              <a href="#" className="text-blue-600 underline">
                Legal Terms
              </a>
              .
            </p>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className=" border-1 border-black-2 text-gray-600 py-2 px-6 rounded"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
