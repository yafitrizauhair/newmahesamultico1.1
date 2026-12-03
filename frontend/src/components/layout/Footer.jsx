import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <h3 className="text-2xl font-extrabold">
            MAHESA<span className="text-amber-500"> MULTICO</span>
          </h3>
          <p className="mt-5 max-w-sm leading-7 text-slate-400">
            Building Trust. Creating Value. Memberikan layanan profesional
            dan solusi berkualitas bagi mitra bisnis.
          </p>
        </div>

        <div>
          <h4 className="mb-5 font-bold">Quick Links</h4>
          <div className="flex flex-col gap-3 text-slate-400">
            <Link to="/#about" className="hover:text-amber-500">About Us</Link>
            <Link to="/#services" className="hover:text-amber-500">Services</Link>
            <Link to="/#portfolio" className="hover:text-amber-500">Portfolio</Link>
            <Link to="/#contact" className="hover:text-amber-500">Contact</Link>
          </div>
        </div>

        <div>
          <h4 className="mb-5 font-bold">Contact Information</h4>
          <div className="flex flex-col gap-4 text-slate-400">
            <p className="flex gap-3"><MapPin size={19} /> Indonesia</p>
            <p className="flex gap-3"><Mail size={19} /> info@mahesamultico.com</p>
            <p className="flex gap-3"><Phone size={19} /> +62 000 0000 0000</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 px-6 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Mahesa Multico. All rights reserved.
      </div>
    </footer>
  );
}
