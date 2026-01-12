const WhyChoosingUs = () => {
  const features = [
    {
      title: "Luxury facilities",
      description: "The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities."
    },
    {
      title: "Affordable Price",
      description: "You can get a workspace of the highest quality at an affordable price and still enjoy the facilities that are only here."
    },
    {
      title: "Many Choices",
      description: "We provide many unique workspace choices so that you can choose the workspace to your liking."
    }
  ]

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Left: Title */}
          <div className="lg:w-1/3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Why Choosing Us
            </h2>
          </div>

          {/* Right: Feature Cards */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                <div className="mt-auto">
                  <a href="#" className="inline-flex items-center text-orange-500 font-medium hover:text-orange-600 transition-colors group">
                    <span>More Info</span>
                    <svg className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChoosingUs
