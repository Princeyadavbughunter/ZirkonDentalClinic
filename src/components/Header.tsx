import Image from "next/image";

interface HeaderProps {
  onBookAppointment: () => void;
}

export default function Header({ onBookAppointment }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm p-4 md:py-6">
      <div className="text-center max-w-6xl mx-auto md:flex md:items-center md:justify-between md:text-left">
        <div className="md:flex md:items-center md:gap-8">
          <Image
            src="/images/Zirkonlogo.jpeg"
            alt="Zirkon Superspeciality Dental Clinic"
            width={192}
            height={48}
            className="h-auto mx-auto mb-4 md:mb-0 md:mx-0"
          />
          <a
            href="https://www.google.com/maps/search/?api=1&query=305,+Helios+Complex,+Galaxy+Circle,+Pal+Adajan,+Surat+%E2%80%93+395009"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-700 mb-4 md:mb-0 hover:text-[#4d4c4d] transition-colors cursor-pointer block"
          >
            📍 <b>Zirkon Superspeciality Dental Clinic</b><br />
            305, Helios Complex, Galaxy Circle, Pal Adajan, Surat – 395009
          </a>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center md:gap-4">
          <button onClick={onBookAppointment} className="bg-brandBlue text-white px-6 py-3 rounded-lg font-bold hover:opacity-90 transition-colors">
            BOOK APPOINTMENT
          </button>
          <a href="tel:+917016616455" className="bg-brandBlue text-white px-6 py-3 rounded-lg font-bold hover:opacity-90 transition-colors text-center">
            CALL NOW 7016616455
          </a>
        </div>
      </div>
    </header>
  );
}