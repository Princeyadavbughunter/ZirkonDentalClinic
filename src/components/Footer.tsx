import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-white p-4 md:p-8 lg:p-12">

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 md:mb-12">
          <Image
            src="/images/Zirkonlogo.jpeg"
            alt="Zirkon Superspeciality Dental Clinic"
            width={192}
            height={48}
            className="mx-auto mb-4 h-auto"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left mb-8">
          <div>
            <h3 className="font-bold text-[#bf9e61] mb-2 md:text-lg">Contact Us</h3>
            <a href="tel:+917016616455" className="block text-[#bf9e61] font-bold md:text-lg hover:text-black transition-colors">+91 7016616455</a>
          </div>

          <div>
            <h3 className="font-bold text-[#bf9e61] mb-2 md:text-lg">Open Hours</h3>
            <p className="text-gray-700 md:text-lg">
              Monday – Saturday: 10:00 AM – 8:00 PM<br />
              Sunday: 10:00 AM – 1:00 PM
            </p>
          </div>


          <div>
            <h3 className="font-bold text-[#bf9e61] mb-2 md:text-lg">Location</h3>
            <a
              href="https://www.google.com/maps/search/?api=1&query=305,+Helios+Complex,+Galaxy+Circle,+Pal+Adajan,+Surat+%E2%80%93+395009"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 font-bold hover:text-[#bf9e61] transition-colors cursor-pointer block"
            >
              📍 <b>Zirkon Superspeciality Dental Clinic</b><br />
              305, Helios Complex, Galaxy Circle, Pal Adajan, Surat – 395009
            </a>
            <p className="text-sm text-gray-500 mt-1">Click to open in Google Maps</p>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-6 bg-gray-200 rounded-lg overflow-hidden h-[300px] md:h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4664.596550246499!2d72.77683297603676!3d21.19009008221644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e3efbd49c69%3A0xa95b1f9e8fd021cd!2sZirkon%20Super%20Specialty%20Dental%20Clinic!5e1!3m2!1sen!2sin!4v1766920405283!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Zirkon Superspeciality Dental Clinic Location"
          ></iframe>
        </div>
      </div>
    </footer>
  );
}