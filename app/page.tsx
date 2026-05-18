import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-500 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-green-500 opacity-20 blur-3xl rounded-full"></div>

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-6 relative z-10">

        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Roboast Logo"
            width={40}
            height={40}
          />
          <h1 className="text-2xl font-bold">Roboast</h1>
        </div>

        <a
          href="https://wa.me/9198XXXXXXXX"
          target="_blank"
          className="bg-green-500 hover:bg-green-600 transition px-5 py-2 rounded-xl font-semibold"
        >
          WhatsApp
        </a>

      </nav>

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 relative z-10 h-[80vh]">

        {/* LOGO */}
        <div className="mb-6 animate-pulse">
          <Image
            src="/logo.png"
            alt="Roboast Logo"
            width={120}
            height={120}
            priority
          />
        </div>

        {/* TITLE */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
          Robotics Components <br />
          <span className="text-green-400">Delivered Fast</span>
        </h1>

        {/* SUBTITLE */}
        <p className="text-gray-400 text-lg md:text-2xl max-w-2xl mb-8">
          Same-Day Arduino, Sensors, Servo Motors
          and Robotics Kits Delivery in Delhi NCR.
        </p>

        {/* BUTTONS */}
        <div className="flex gap-4 flex-wrap justify-center">
          <a
            href="https://wa.me/917838556239"
            target="_blank"
            className="bg-green-500 hover:bg-green-600 transition px-8 py-4 rounded-2xl text-lg font-semibold"
          >
            Order on WhatsApp
          </a>
          <button className="border border-white/20 hover:border-white/50 transition px-8 py-4 rounded-2xl text-lg">
            Explore Products
          </button>
        </div>

      </section>

      {/* CATEGORIES SECTION */}
      <section className="relative z-10 px-6 md:px-12 py-20">

        <h2 className="text-4xl font-bold mb-12 text-center">
          Popular Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "Arduino",
            "Sensors",
            "Servo Motors",
            "Robotics Kits",
            "IoT Modules",
            "Breadboards",
            "Drone Parts",
            "Project Kits",
          ].map((item) => (
            <div
              key={item}
              className="bg-white/5 border border-white/10 hover:border-green-400 transition rounded-3xl p-8 text-center hover:scale-105 duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
            </div>
          ))}
        </div>

      </section>

      {/* FEATURED PRODUCTS */}
      <section className="relative z-10 px-6 md:px-12 py-20">

        <h2 className="text-4xl font-bold mb-12 text-center">
          Trending Products
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Arduino UNO", price: "₹499" },
            { name: "Ultrasonic Sensor", price: "₹89" },
            { name: "Servo Motor SG90", price: "₹149" },
          ].map((product) => (
            <div
              key={product.name}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-green-400 transition"
            >
              <div className="bg-black/40 h-48 rounded-2xl mb-6"></div>
              <h3 className="text-2xl font-semibold mb-2">{product.name}</h3>
              <p className="text-green-400 text-xl mb-4">{product.price}</p>
              <button className="w-full bg-green-500 hover:bg-green-600 transition py-3 rounded-xl font-semibold">
                Order Now
              </button>
            </div>
          ))}
        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        <p>© 2026 Roboast — Fast Robotics Delivery in Delhi NCR</p>
      </footer>

    </main>
  );
}
