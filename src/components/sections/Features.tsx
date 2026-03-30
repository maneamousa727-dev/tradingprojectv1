export function Features() {
  const features = [
    {
      title: "Modern Stack",
      description: "Built with Next.js 16, React 19, TypeScript, and Tailwind CSS for the best developer experience.",
      icon: "⚡"
    },
    {
      title: "Type Safe",
      description: "Full TypeScript support with strict mode enabled for reliable, maintainable code.",
      icon: "🛡️"
    },
    {
      title: "Performance",
      description: "Optimized for speed with server components, streaming, and automatic code splitting.",
      icon: "🚀"
    },
    {
      title: "Scalable",
      description: "Clean architecture patterns that scale with your application as it grows.",
      icon: "📈"
    }
  ];

  return (
    <section id="features" className="py-20 bg-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Why Choose This Template?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Everything you need to build modern web applications, ready out of the box.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-neutral-700 p-6 rounded-lg hover:bg-neutral-600 transition-colors">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}