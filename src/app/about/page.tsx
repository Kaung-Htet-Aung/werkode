import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex gap-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
              Home
            </Link>
            <Link href="/about" className="text-blue-600 hover:text-blue-700 font-medium">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-8">About Our Company</h1>

        <section className="mb-16 bg-blue-50 p-8 rounded-xl border border-blue-100">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-700 text-lg leading-relaxed max-w-3xl">
            Founded with a passion for excellence, our company has been delivering
            innovative solutions to businesses worldwide. We believe in creating
            meaningful digital experiences that drive growth and success.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Mission & Vision</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl">
              <h3 className="text-xl font-bold mb-3">Mission</h3>
              <p className="text-blue-100">
                To empower businesses through cutting-edge technology and exceptional service.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl">
              <h3 className="text-xl font-bold mb-3">Vision</h3>
              <p className="text-blue-100">
                To be the leading partner for digital transformation and innovation.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Innovation", desc: "Constantly pushing boundaries and exploring new possibilities" },
              { title: "Integrity", desc: "Honest and transparent dealings with all stakeholders" },
              { title: "Excellence", desc: "Delivering quality in everything we do" },
            ].map(value => (
              <div key={value.title} className="p-6 border-2 border-blue-200 rounded-lg hover:border-blue-600 hover:shadow-lg transition">
                <h3 className="text-lg font-bold text-blue-600 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
