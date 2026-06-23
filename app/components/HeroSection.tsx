'use client';

import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedPackageType, setSelectedPackageType] = useState<'basic' | 'premium'>('basic');
  const [bookingData, setBookingData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    address: '',
    tenthPercentage: '',
    twelfthPercentage: '',
    homeUniversity: '',
    cetPercentile: '',
    jeePercentile: '',
    caste: '',
    preference1: '',
    preference2: '',
    preference3: '',
    preference4: '',
    preference5: ''
  });

  // Auto-scroll slides every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (showBookingForm) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showBookingForm]);

  const maharashtraDistricts = [
    'Ahmednagar', 'Akola', 'Amravati', 'Aurangabad', 'Beed', 'Bhandara',
    'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli',
    'Jalgaon', 'Jalna', 'Kolhapur', 'Latur', 'Mumbai City', 'Mumbai Suburban',
    'Nagpur', 'Nanded', 'Nandurbar', 'Nashik', 'Osmanabad', 'Palghar',
    'Parbhani', 'Pune', 'Raigad', 'Ratnagiri', 'Sangli', 'Satara',
    'Sindhudurg', 'Solapur', 'Thane', 'Wardha', 'Washim', 'Yavatmal'
  ];

  const casteCategories = ['Open', 'OBC', 'SC', 'ST', 'NT-A', 'NT-B', 'NT-C', 'NT-D', 'SBC', 'EWS', 'VJ'];

  const slides = [
    { title: 'Excellence in Engineering Counseling', subtitle: 'Guiding 10,000+ students to their dream colleges', color: 'from-blue-400 via-blue-500 to-blue-600', overlay: 'from-blue-900/40 to-transparent' },
    { title: 'Expert Guidance, Proven Results', subtitle: '98% success rate in college placements', color: 'from-purple-400 via-purple-500 to-purple-600', overlay: 'from-purple-900/40 to-transparent' },
    { title: 'Personalized College Selection', subtitle: '350+ engineering colleges across Maharashtra', color: 'from-green-400 via-green-500 to-green-600', overlay: 'from-green-900/40 to-transparent' },
    { title: '24/7 Support for Your Success', subtitle: 'Dedicated mentors for every student', color: 'from-orange-400 via-orange-500 to-orange-600', overlay: 'from-orange-900/40 to-transparent' }
  ];

  const packages = {
    basic: {
      name: 'Classic Package',
      price: '₹500',
      tagline: 'Get deep analysed college recommendations',
      subtitle: 'Personalized College List + Cutoff Analysis',
      services: [
        'Deep analysed college recommendations based on your score',
        'Detailed cutoff analysis for your category',
        'Branch-wise suggestions matching preferences',
        'Comprehensive digital college list report',
        'Valid for current admission cycle',
        'Delivered within 24 hours via email'
      ]
    },
    premium: {
      name: 'Premium Package',
      price: '₹1000',
      tagline: 'Complete guidance with personal mentor',
      subtitle: 'Personal Mentor + Telephonic Counseling + College List',
      services: [
        'Everything included in Classic Package',
        'One-on-one telephonic counseling (45 minutes)',
        'Dedicated personal mentor assigned to you',
        'Expert guidance on CAP choice filling strategy',
        'Support during all admission rounds',
        '24/7 WhatsApp support for all your queries',
        'Follow-up call after admission results'
      ]
    }
  };

  const handleBookPackage = (packageType: 'basic' | 'premium') => {
    setSelectedPackageType(packageType);
    setShowBookingForm(true);
  };

  const handleBookingInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleConfirmAndPay = () => {
    // Validate required fields
    const requiredFields = ['fullName', 'email', 'mobile', 'address', 'tenthPercentage', 'twelfthPercentage', 'homeUniversity', 'cetPercentile', 'jeePercentile', 'caste', 'preference1', 'preference2', 'preference3', 'preference4', 'preference5'];
    const missingFields = requiredFields.filter(field => !bookingData[field as keyof typeof bookingData]);
    
    if (missingFields.length > 0) {
      alert('Please fill all required fields marked with *');
      return;
    }
    
    // Here you would integrate payment gateway
    alert(`Booking confirmed for ${packages[selectedPackageType].name} - ${packages[selectedPackageType].price}`);
    setShowBookingForm(false);
    setBookingData({
      fullName: '',
      email: '',
      mobile: '',
      address: '',
      tenthPercentage: '',
      twelfthPercentage: '',
      homeUniversity: '',
      cetPercentile: '',
      jeePercentile: '',
      caste: '',
      preference1: '',
      preference2: '',
      preference3: '',
      preference4: '',
      preference5: ''
    });
  };

  return (
    <>
      {/* Full-Screen Hero Carousel */}
      <section id="home" className="relative w-screen h-screen overflow-hidden">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Gradient Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.color}`} />
            
            {/* Overlay for better text readability */}
            <div className={`absolute inset-0 bg-gradient-to-t ${slide.overlay}`} />
            
            {/* Image Placeholder - Full Screen */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-white text-9xl opacity-10">📚</div>
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-12">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 drop-shadow-2xl">
                {slide.title}
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white/90 max-w-4xl drop-shadow-lg">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + 4) % 4)}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 sm:p-4 rounded-full transition-all z-10"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % 4)}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 sm:p-4 rounded-full transition-all z-10"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots Navigation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Package Selection Section */}
      <section id="counseling" className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 xl:px-16 bg-gradient-to-br from-blue-50 via-purple-50 to-green-50">
        <div className="w-full">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-center mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Choose Your Counseling Package
          </h2>
          <p className="text-center text-gray-600 text-lg sm:text-xl lg:text-2xl mb-12 sm:mb-16">
            Expert guidance tailored to your needs
          </p>

          {/* Equal Height Package Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16">
            {/* Basic Package */}
            <div className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all border-2 border-blue-200 hover:border-blue-400">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 sm:p-8 text-white">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
                  {packages.basic.name}
                </h3>
                <p className="text-blue-100 text-sm sm:text-base lg:text-lg mb-4 opacity-90">
                  {packages.basic.subtitle}
                </p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-bold">{packages.basic.price}</span>
                  <span className="text-xl sm:text-2xl text-blue-100">one-time</span>
                </div>
                <p className="text-blue-100 text-base sm:text-lg italic">{packages.basic.tagline}</p>
              </div>

              {/* Package Image Placeholder */}
              <div className="w-full h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                <span className="text-7xl sm:text-8xl lg:text-9xl">📊</span>
              </div>

              {/* Services List - flex-grow makes this section take remaining space */}
              <div className="flex-grow p-6 sm:p-8">
                <h4 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-gray-800">What You Get:</h4>
                <ul className="space-y-3 sm:space-y-4">
                  {packages.basic.services.map((service, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700 text-base sm:text-lg">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Book Button at bottom */}
              <div className="p-6 sm:p-8">
                <button
                  onClick={() => handleBookPackage('basic')}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-4 sm:py-5 px-6 rounded-xl text-lg sm:text-xl font-semibold transition-all shadow-lg hover:shadow-xl"
                >
                  Book Package
                </button>
              </div>
            </div>

            {/* Premium Package */}
            <div className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all border-2 border-purple-200 hover:border-purple-400 relative">
              {/* Popular Badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-yellow-400 text-purple-900 px-4 py-2 rounded-full text-sm sm:text-base font-bold shadow-lg animate-pulse">
                  ⭐ POPULAR
                </span>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 sm:p-8 text-white">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
                  {packages.premium.name}
                </h3>
                <p className="text-purple-100 text-sm sm:text-base lg:text-lg mb-4 opacity-90">
                  {packages.premium.subtitle}
                </p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-bold">{packages.premium.price}</span>
                  <span className="text-xl sm:text-2xl text-purple-100">one-time</span>
                </div>
                <p className="text-purple-100 text-base sm:text-lg italic">{packages.premium.tagline}</p>
              </div>

              {/* Package Image Placeholder */}
              <div className="w-full h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
                <span className="text-7xl sm:text-8xl lg:text-9xl">👨‍🏫</span>
              </div>

              {/* Services List - flex-grow makes this section take remaining space */}
              <div className="flex-grow p-6 sm:p-8">
                <h4 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-gray-800">What You Get:</h4>
                <ul className="space-y-3 sm:space-y-4">
                  {packages.premium.services.map((service, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700 text-base sm:text-lg">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Book Button at bottom */}
              <div className="p-6 sm:p-8">
                <button
                  onClick={() => handleBookPackage('premium')}
                  className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-4 sm:py-5 px-6 rounded-xl text-lg sm:text-xl font-semibold transition-all shadow-lg hover:shadow-xl"
                >
                  Book Package
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl my-8">
            {/* Modal Header */}
            <div className={`${selectedPackageType === 'basic' ? 'bg-gradient-to-r from-blue-500 to-blue-600' : 'bg-gradient-to-r from-purple-500 to-purple-600'} p-6 sm:p-8 text-white rounded-t-2xl`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-2">Book Your Package</h3>
                  <p className="text-lg sm:text-xl">{packages[selectedPackageType].name} - {packages[selectedPackageType].price}</p>
                </div>
                <button
                  onClick={() => setShowBookingForm(false)}
                  className="text-white hover:bg-white/20 rounded-full p-2 transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Body - Form */}
            <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto">
              <p className="text-sm text-gray-600 mb-6">Fields marked with <span className="text-red-500">*</span> are required</p>
              
              <form className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={bookingData.fullName}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={bookingData.email}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                    placeholder="Enter your email address"
                    required
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={bookingData.mobile}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                    placeholder="Enter your 10-digit mobile number"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    required
                  />
                </div>

                {/* Address (District) */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Address (District) <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="address"
                    value={bookingData.address}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                    required
                  >
                    <option value="">Select District</option>
                    {maharashtraDistricts.map(district => (
                      <option key={district} value={district}>{district}</option>
                    ))}
                  </select>
                </div>

                {/* 10th Percentage */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    10th Percentage <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="tenthPercentage"
                    value={bookingData.tenthPercentage}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                    placeholder="Enter your 10th percentage"
                    min="0"
                    max="100"
                    step="0.01"
                    required
                  />
                </div>

                {/* 12th Percentage */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    12th Percentage <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="twelfthPercentage"
                    value={bookingData.twelfthPercentage}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                    placeholder="Enter your 12th percentage"
                    min="0"
                    max="100"
                    step="0.01"
                    required
                  />
                </div>

                {/* Home University */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Home University <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="homeUniversity"
                    value={bookingData.homeUniversity}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                    placeholder="Enter your home university"
                    required
                  />
                </div>

                {/* CET Percentile */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    CET Percentile <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="cetPercentile"
                    value={bookingData.cetPercentile}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                    placeholder="Enter your CET percentile"
                    min="0"
                    max="100"
                    step="0.01"
                    required
                  />
                </div>

                {/* JEE Percentile */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    JEE Percentile <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="jeePercentile"
                    value={bookingData.jeePercentile}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                    placeholder="Enter your JEE percentile"
                    min="0"
                    max="100"
                    step="0.01"
                    required
                  />
                </div>

                {/* Caste Category */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Caste Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="caste"
                    value={bookingData.caste}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                    required
                  >
                    <option value="">Select Category</option>
                    {casteCategories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Preferences Section */}
                <div className="border-t-2 border-gray-200 pt-6">
                  <h4 className="text-xl font-semibold mb-4 text-gray-800">District Preferences</h4>
                  
                  {/* 1st Preference */}
                  <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2">
                      1st Preference <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="preference1"
                      value={bookingData.preference1}
                      onChange={handleBookingInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                      required
                    >
                      <option value="">Select District</option>
                      {maharashtraDistricts.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                  </div>

                  {/* 2nd Preference */}
                  <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2">
                      2nd Preference <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="preference2"
                      value={bookingData.preference2}
                      onChange={handleBookingInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                      required
                    >
                      <option value="">Select District</option>
                      {maharashtraDistricts.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                  </div>

                  {/* 3rd Preference */}
                  <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2">
                      3rd Preference <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="preference3"
                      value={bookingData.preference3}
                      onChange={handleBookingInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                      required
                    >
                      <option value="">Select District</option>
                      {maharashtraDistricts.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                  </div>

                  {/* 4th Preference */}
                  <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2">
                      4th Preference <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="preference4"
                      value={bookingData.preference4}
                      onChange={handleBookingInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                      required
                    >
                      <option value="">Select District</option>
                      {maharashtraDistricts.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                  </div>

                  {/* 5th Preference */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      5th Preference <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="preference5"
                      value={bookingData.preference5}
                      onChange={handleBookingInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                      required
                    >
                      <option value="">Select District</option>
                      {maharashtraDistricts.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </form>
            </div>

            {/* Modal Footer - Confirm Button */}
            <div className="p-6 sm:p-8 bg-gray-50 rounded-b-2xl border-t">
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setShowBookingForm(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-4 px-6 rounded-xl text-lg font-semibold transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmAndPay}
                  className={`flex-1 ${selectedPackageType === 'basic' ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700' : 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'} text-white py-4 px-6 rounded-xl text-lg font-semibold transition-all shadow-lg hover:shadow-xl`}
                >
                  Confirm and Pay {packages[selectedPackageType].price}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
