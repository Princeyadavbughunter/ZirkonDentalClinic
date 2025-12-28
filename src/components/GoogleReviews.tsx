import Image from "next/image";

export default function GoogleReviews() {
  const reviews = [
    {
      name: "Hetu Naik",
      initials: "HN",
      date: "4 months ago",
      review: "I recently had my wisdom teeth removed at this clinic, and the experience was surprisingly painless! The treatment was excellent, and I highly recommend them."
    },
    {
      name: "Tawakkal tex",
      initials: "TT",
      date: "1 months ago",
      review: "I had an amazing experience at Zirkon Dental Clinic with Dr. Ankur Prajapati! From the moment I entered, the staff was warm and welcoming, and the clinic had a modern and clean ambiance. Dr. Ankur is highly skilled and explained every step of the procedure in detail, which made me feel comfortable and confident throughout. The treatment was smooth, pain-free, and the results exceeded my expectations. I highly recommend Zirkon Dental Clinic and Dr. Ankur Prajapati for anyone seeking exceptional dental care!"
    },
    {
      name: "Ashok Singhal",
      initials: "AS",
      date: "8 months ago",
      review: "I recently got done my full mouth implant , doctor sahab dr ankur is very experienced for implant work and humble by nature , i recommend everyone for their dental implant work"
    },
    {
      name: "Kishor Ladva",
      initials: "KL",
      date: "6 months ago",
      review: "Excellent Dental Clinic. Mr Ankur is very knowledgeable Doctor. Also very humble."
    }
  ];

  return (
    <section className="p-4 md:p-8 lg:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 md:mb-10">
          <Image
            src="/images/google.png"
            alt="Google Logo"
            width={128}
            height={48}
            className="mx-auto mb-4 object-contain"
          />
          <h2 className="text-xl md:text-3xl font-bold">What Our Patients Say</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white border rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                  {review.initials}
                </div>
                <div>
                  <h3 className="font-bold md:text-lg">{review.name}</h3>
                  <p className="text-sm text-gray-600">{review.date}</p>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
              <p className="text-gray-700 text-sm md:text-base">{review.review}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}