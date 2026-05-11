"use client";

import { useState } from "react";
import CustomSelect from "@/components/elements/CustomSelect";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };


    const options = [
        { value: "0", label: "General Inquiry 01" },
        { value: "1", label: "General Inquiry 02" },
        { value: "2", label: "General Inquiry 03" },
        { value: "3", label: "General Inquiry 04" },
    ];

    const handleSelectChange = (value: string) => {
    console.log("Selected value:", value);
    };

  return (

<form id="contact-form" onSubmit={handleSubmit} className="default-form2">

    <div className="row">
        <div className="col-xl-6 col-lg-6">
            <div className="input-box">
                <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter name here" />
            </div>
        </div>
        <div className="col-xl-6 col-lg-6">
            <div className="input-box">
                <input type="text" name="form_phone" id="formPhone"
                    placeholder="Phone number" />
            </div>
        </div>
        <div className="col-xl-6 col-lg-6">
            <div className="input-box">
                <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="Email Address" />
            </div>
        </div>
        <div className="col-xl-6 col-lg-6">
            <div className="input-box">
                <div className="select-box clearfix">
                    <CustomSelect options={options}  placeholder="General Inquiry" onChange={handleSelectChange} />
                </div>
            </div>
        </div>
        <div className="col-xl-12 col-lg-12 col-md-12">
            <div className="input-box">
                <textarea name="message" required rows={4} value={formData.message} onChange={handleChange} placeholder="Message goes here..." />
            </div>
        </div>
    </div>
    <div className="checked-box1">
        <input type="checkbox" name="agree" id="contact" defaultChecked />
        <label htmlFor="contact">
            <span></span>I agree to the Terms & Conditions and Privacy Policy..
        </label>
    </div>
    <div className="btn-box">
        <button type="submit">
            Send Your Request
            <i className="icon-angle-double-small-right"></i>
        </button>
    </div>
    {status === "loading" && <p>Sending...</p>}
    {status === "success" && <p>Message sent successfully ✅</p>}
    {status === "error" && <p>Something went wrong ❌</p>}
</form>

  );
}
