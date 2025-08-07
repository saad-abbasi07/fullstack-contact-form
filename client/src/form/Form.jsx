import React, { useState } from 'react';
import { Button, Label, Textarea, TextInput } from "flowbite-react";
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Form({ loadRecords }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const getValue = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const saveRecord = (e) => {
    e.preventDefault();
    axios.post("http://localhost:7000/website/records/insert", formData)
      .then(() => {
        toast.success("Record saved successfully");
        setFormData({ name: '', email: '', message: '' });
        loadRecords(); // Refresh table
      })
      .catch(() => toast.error("Something went wrong"));
  };

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ToastContainer />
      <form className="flex flex-col gap-4 w-full max-w-xl" onSubmit={saveRecord}>
        <div className="mb-2">
          <Label htmlFor="name" className="block text-left pb-2 text-[18px] font-bold">Your Name</Label>
          <TextInput name="name" value={formData.name} onChange={getValue} placeholder="Enter Your Name" required />
        </div>

        <div className="mb-2">
          <Label htmlFor="email" className="block text-left pb-2 text-[18px] font-bold">Your Email</Label>
          <TextInput type="email" name="email" value={formData.email} onChange={getValue} placeholder="you@example.com" required />
        </div>

        <div className="mb-2">
          <Label htmlFor="message" className="block text-left pb-2 text-[18px] font-bold">Your Message</Label>
          <Textarea name="message" value={formData.message} onChange={getValue} placeholder="Enter your message" rows={4} required />
        </div>

        <Button type="submit" className="bg-[#235e56] p-3">Submit</Button>
      </form>
    </div>
  );
}
