export default function CTASection() {
  return (
    <section id="contact" className="py-12 md:py-16 lg:py-20 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="text-center text-white">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">
            Still Confused About Your Options?
          </h2>
          <p className="text-lg md:text-xl mb-6 md:mb-8 text-blue-100">
            Our experts are here to help you choose the best path for your future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center gap-2">
              Talk to a Counsellor
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </button>
            <div className="text-white">
              <span className="text-sm">Or Call us at: </span>
              <a href="tel:7666679366" className="font-bold hover:text-blue-200 transition-colors">+91 7666679366</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
