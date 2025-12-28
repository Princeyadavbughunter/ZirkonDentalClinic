'use client';

interface BeforeAfterGalleryProps {
  onBookAppointment: () => void;
}

export default function BeforeAfterGallery({ onBookAppointment }: BeforeAfterGalleryProps) {
  const images = [
    {
      src: '/img/before-after/zirkon-superspeciality-dental-clinic-adajan-dn-surat-dentists-124mw11gpw.avif',
      alt: 'Dental treatment before and after'
    },
    {
      src: '/img/before-after/zirkon-superspeciality-dental-clinic-adajan-dn-surat-dentists-51ove37htv.avif',
      alt: 'Smile transformation'
    },
    {
      src: '/img/before-after/zirkon-superspeciality-dental-clinic-adajan-dn-surat-dentists-8saxitnxo8.avif',
      alt: 'Dental implant success story'
    },
    {
      src: '/img/before-after/zirkon-superspeciality-dental-clinic-adajan-dn-surat-dentists-s29cs96e12.avif',
      alt: 'Cosmetic dentistry result'
    },
  ];

  return (
    <section className="p-4 md:p-8 lg:p-12 bg-orange-50">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8">
          <div className="text-[#bf9e61] text-sm md:text-base font-medium mb-2">
            Real Results, Real Smiles
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
            Witness the Transformation
          </h2>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full mb-12">
          {images.map((image, index) => (
            <div key={index} className="relative rounded-xl overflow-hidden shadow-lg h-64 md:h-80 group">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* CTA Box */}
        <div className="text-center bg-white p-6 md:p-8 rounded-xl shadow-lg mt-8">
          <div className="text-center mt-12 bg-gray-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready for Your Own Transformation?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              See what&apos;s possible for your smile. From simple enhancements to complex reconstructions, our before and after gallery showcases the life-changing results we deliver every day.
            </p>
            <button onClick={onBookAppointment} className="bg-brandBlue text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:opacity-90 transition-colors">
              SCHEDULE YOUR CONSULTATION
            </button>
            <a
              href="tel:+917016616455"
              className="bg-brandBlue text-white px-8 py-3 rounded-lg font-bold text-lg hover:opacity-90 transition-colors text-center block mt-4"
            >
              Call Now: +91 7016616455
            </a>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Professional consultation includes digital scan
          </p>
        </div>
      </div>
    </section >
  );
}
