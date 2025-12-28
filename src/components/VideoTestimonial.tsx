export default function VideoTestimonial() {
  return (
    <section className="p-4 md:p-8 lg:p-12 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Patient Stories</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hear directly from our satisfied patients about their experience at Zirkon Superspeciality Dental Clinic.
          </p>
        </div>

        <div className="bg-white border rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center">
            <img
              src="/images/patent1.jpeg"
              alt="Testimonial 1"
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
            <img
              src="/images/patent2.jpeg"
              alt="Testimonial 2"
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
            <img
              src="/images/patent3.jpeg"
              alt="Testimonial 3"
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
            <img
              src="/images/patent4.jpeg"
              alt="Testimonial 4"
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
