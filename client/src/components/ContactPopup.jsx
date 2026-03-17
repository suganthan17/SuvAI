import React from "react";
import { X, Github, Linkedin, MessageCircle, Send, Instagram } from "lucide-react";

const ContactPopup = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
      <div className="relative bg-white w-[420px] p-8 rounded-2xl shadow-2xl">

        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black transition">
          <X size={22} />
        </button>

        <h2 className="text-xl font-bold text-gray-800 mb-1">Get in Touch</h2>
        <p className="text-gray-400 text-sm mb-8">Reach out on any platform below.</p>

        <div className="flex gap-4 flex-wrap">

          <a href="https://github.com/suganthan17" target="_blank" rel="noreferrer" className="p-4 rounded-full bg-slate-100 hover:bg-gray-900 transition duration-300 group">
            <Github size={22} className="text-slate-700 group-hover:text-white" />
          </a>

          <a href="https://www.linkedin.com/in/suganthan-s-v-63308b321/" target="_blank" rel="noreferrer" className="p-4 rounded-full bg-slate-100 hover:bg-blue-600 transition duration-300 group">
            <Linkedin size={22} className="text-slate-700 group-hover:text-white" />
          </a>

          <a href="https://wa.me/916383405402" target="_blank" rel="noreferrer" className="p-4 rounded-full bg-slate-100 hover:bg-green-500 transition duration-300 group">
            <MessageCircle size={22} className="text-slate-700 group-hover:text-white" />
          </a>

          <a href="https://t.me/Suganthan_SV" target="_blank" rel="noreferrer" className="p-4 rounded-full bg-slate-100 hover:bg-sky-500 transition duration-300 group">
            <Send size={22} className="text-slate-700 group-hover:text-white" />
          </a>

          <a href="https://www.instagram.com/suganthan_sv17/" target="_blank" rel="noreferrer" className="p-4 rounded-full bg-slate-100 hover:bg-pink-500 transition duration-300 group">
            <Instagram size={22} className="text-slate-700 group-hover:text-white" />
          </a>

        </div>
      </div>
    </div>
  );
};

export default ContactPopup;