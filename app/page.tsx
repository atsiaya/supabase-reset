import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900 dark:bg-black dark:text-white font-sans">
      
      {/* NAVBAR */}
      <header className="w-full border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-xl font-semibold">Safepal</h1>
          <nav className="hidden md:flex gap-6 text-sm text-zinc-600 dark:text-zinc-400">
            <a href="#">Products</a>
            <a href="#">Solutions</a>
            <a href="#">Pricing</a>
            <a href="#">Contact</a>
          </nav>
          <button className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-full text-sm">
            Get Started
          </button>
        </div>
      </header>

      {/* HERO */}
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Build, Scale & Secure Modern Financial Systems
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              Safepal helps fintechs and enterprises build reliable, secure, and scalable
              software solutions—from APIs to full platforms.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-black text-white dark:bg-white dark:text-black px-6 py-3 rounded-full text-sm font-medium">
                Get Started
              </button>
              <button className="border border-zinc-300 dark:border-zinc-700 px-6 py-3 rounded-full text-sm">
                View Demo
              </button>
            </div>
          </div>

          <div className="relative w-full h-80">
            <Image
              src="/next.svg"
              alt="Safepal Illustration"
              fill
              className="object-contain opacity-80"
            />
          </div>
        </section>

        {/* FEATURES */}
        <section className="bg-zinc-50 dark:bg-zinc-900 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-semibold text-center mb-12">
              What Safepal Offers
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Secure APIs",
                  desc: "Robust and scalable APIs built with security-first architecture.",
                },
                {
                  title: "Cloud Infrastructure",
                  desc: "Deploy globally with high availability and performance.",
                },
                {
                  title: "Fintech Solutions",
                  desc: "Custom payment systems, wallets, and integrations.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800"
                >
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Ready to build something powerful?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-6">
            Let Safepal help you launch faster and scale smarter.
          </p>
          <button className="bg-black text-white dark:bg-white dark:text-black px-6 py-3 rounded-full text-sm font-medium">
            Start Your Project
          </button>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} Safepal. All rights reserved.
      </footer>
    </div>
  );
}