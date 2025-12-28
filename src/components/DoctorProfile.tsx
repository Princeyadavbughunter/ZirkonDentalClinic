import Image from "next/image";

interface DoctorProfileProps {
  onBookAppointment: () => void;
}

export default function DoctorProfile({ onBookAppointment }: DoctorProfileProps) {
  return (
    <section className=" bg-brandBlue p-4 md:p-8 lg:p-12">
      <h2 className="text-white md:text-3xl font-bold text-center mb-6">Meet Our Principal Dentist</h2>

      <div className="bg-white rounded-lg p-4 md:p-8 shadow-sm max-w-6xl mx-auto">
        <div className="md:flex md:gap-8 md:items-start mb-8">
          <div className="text-center mb-6 md:mb-0 md:flex-shrink-0">
            <div className="w-48 h-48 md:w-64 md:h-64 bg-gray-200 rounded-lg mx-auto mb-4 flex items-center justify-center overflow-hidden relative">
              <Image src="/images/dr.ankur.webp" alt="Dr. Ankur Prajapati" layout="fill" objectFit="cover" className="rounded-lg" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-[#bf9e61]">Dr. Ankur Prajapati</h3>
            <p className="text-gray-600 font-medium">Principal Dentist at Zirkon Superspeciality Dental Clinic</p>
          </div>

          <div className="space-y-4 text-gray-700 md:flex-grow">
            <p className="md:text-lg">
              Dr. Ankur Prajapati is a highly experienced dental professional known for delivering advanced, ethical, and patient-focused dental care. With over 10 years of expertise in implant and prosthodontic dentistry, the doctor is committed to creating healthy and confident smiles using modern techniques and technology.
            </p>

            <p className="md:text-lg">
              Expert Dental Care Backed by 10+ Years of Experience
              Specializing in advanced implant surgery and full mouth rehabilitation with patient-first care.
            </p>

            <div className="md:grid md:grid-cols-2 md:gap-8 mt-6">
              <div>
                <h3 className="font-bold text-[#bf9e61] mb-3 md:text-lg">Expertise & Specializations</h3>
                <p className="md:text-lg mb-4">
                  With over 10+ years of clinical experience, Dr. Ankur Prajapati specializes in providing comprehensive and ethical dental care using modern techniques.
                </p>
                <h4 className="font-bold text-gray-800 mb-2">Specializations</h4>
                <ul className="list-disc list-inside md:text-lg space-y-1">
                  <li>Advanced Dental Implant Surgery</li>
                  <li>Prosthodontics</li>
                  <li>Oral Implantology</li>
                  <li>Full Mouth Rehabilitation</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-[#bf9e61] mt-6 mb-3 md:mt-0 md:text-lg">⭐ Clinic Highlights</h3>
                <ul className="list-none md:text-lg space-y-2 mb-6">
                  <li className="flex items-start gap-2"><span>✅</span> <span>Superspeciality dental implant setup</span></li>
                  <li className="flex items-start gap-2"><span>✅</span> <span>Advanced implant surgery infrastructure</span></li>
                  <li className="flex items-start gap-2"><span>✅</span> <span>Precision-driven prosthodontic treatments</span></li>
                  <li className="flex items-start gap-2"><span>✅</span> <span>Patient-focused, ethical treatment planning</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <button onClick={onBookAppointment} className="bg-brandBlue text-white py-3 px-6 rounded-lg font-bold w-full md:max-w-md md:mx-auto md:block">
          BOOK APPOINTMENT WITH DR. Ankur Prajapati
        </button>
      </div>
    </section>
  );
}