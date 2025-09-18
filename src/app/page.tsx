"use client";

export default function Home() {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex flex-col justify-center items-center text-white text-center"
        style={{ backgroundImage: "url('/music.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="bg-black bg-opacity-50 absolute inset-0"></div>
        <div className="relative z-10">
          <h1 className="text-6xl font-bold mb-4">Welcome to Sheeza Music Hub</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Stream unlimited songs, discover trending artists, and enjoy music without boundaries.
          </p>
          <button className="mt-8 px-8 py-3 bg-green-500 rounded-lg font-semibold hover:bg-green-400">
            Start Listening
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-100 text-center">
        <h2 className="text-4xl font-bold mb-6 text-green-600">About Sheeza Music Hub</h2>
        <p className="max-w-4xl mx-auto text-lg leading-relaxed">
          <b>Sheeza Music Hub</b> is a global music streaming platform founded by <b>Sheeza Fatima</b>.  
          Our mission is to bring people closer through music. From classical to pop, jazz to rock,  
          we provide an ever-growing library of tracks for everyone.
        </p>
      </section>

      {/* Featured Artists */}
      <section id="artists" className="py-20 px-6 text-center bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <h2 className="text-4xl font-bold mb-12">Featured Artists</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="p-6 bg-white text-black rounded-lg shadow-lg">🎤 Arijit Singh</div>
          <div className="p-6 bg-white text-black rounded-lg shadow-lg">🎸 Atif Aslam</div>
          <div className="p-6 bg-white text-black rounded-lg shadow-lg">🥁 Shreya Ghoshal</div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section id="plans" className="py-20 px-6 bg-gray-50 text-center">
        <h2 className="text-4xl font-bold mb-12 text-green-600">Choose Your Plan</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4">Free</h3>
            <p>Access limited tracks with ads.</p>
            <p className="text-2xl font-bold mt-4">0$/month</p>
          </div>
          <div className="p-8 bg-green-500 text-white rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4">Premium</h3>
            <p>Unlimited music, no ads, offline mode.</p>
            <p className="text-2xl font-bold mt-4">9.99$/month</p>
          </div>
          <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4">Family</h3>
            <p>6 accounts, unlimited music, offline mode.</p>
            <p className="text-2xl font-bold mt-4">14.99$/month</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-900 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
        <p className="max-w-xl mx-auto mb-6">
          Have questions or feedback? Get in touch with us today!
        </p>
        <form className="max-w-xl mx-auto">
          <input type="text" placeholder="Your Name" className="w-full p-3 rounded mb-4 text-black" />
          <input type="email" placeholder="Your Email" className="w-full p-3 rounded mb-4 text-black" />
          <textarea placeholder="Your Message" rows={4} className="w-full p-3 rounded mb-4 text-black"></textarea>
          <button className="w-full bg-green-500 py-3 font-semibold rounded hover:bg-green-400">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-6 text-center">
        <p>© 2025 Sheeza Music Hub. Designed & Developed by Sheeza Fatima.</p>
      </footer>
    </div>
  );
}
