// app/page.tsx
import Header from "./components/header";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Navbar />

      {/* Home Section */}
      <section
        id="home"
        className="relative h-[90vh] flex items-center justify-center text-center"
      >
        <Image
          src="/art.jfif"
          alt="AI Background"
          fill
          className="object-cover -z-10"
        />
        <div className="bg/60 p-8 rounded text-white max-w-x40">
          <h1 className="text-4xl font-bold mb-4">AI is the Future </h1>
          <p className="text-lg">
            Learn Artificial Intelligence, Automation, and Web Development with
            modern tools like Next.js & n8n. Build your future with tech.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="flex flex-col md:flex-row items-center gap-8 px-6 py-16"
      >
        <div className="w-full md:w-1/2">
          <Image
            src="/about.jfif"
            alt="About AI"
            width={500}
            height={350}
            className="rounded-lg"
          />
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold mb-4">About Our AI Platform</h2>
          <p className="text-gray-600">
            We provide AI-powered learning content, automation tutorials, and
            developer resources to help you grow in modern tech. Our mission is
            to empower developers with practical AI solutions.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gray-100 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <p className="mb-2">📧 info@aiwebsite.com</p>
        <p>📞 +92 300 1234567</p>
      </section>
{/* Courses Section */}
<section id="course-ai" className="px-6 py-16">
  <div className="max-w-5xl mx-auto border-l-4 border-blue-500 pl-6">
    <h2 className="text-3xl font-bold mb-2">AI Basics</h2>
    <p className="text-gray-600">
      Learn fundamentals of Artificial Intelligence with practical examples and real-world use cases.
    </p>
  </div>
</section>

<section id="course-next" className="px-6 py-16 bg-gray-50">
  <div className="max-w-5xl mx-auto border-l-4 border-green-500 pl-6">
    <h2 className="text-3xl font-bold mb-2">Next.js Development</h2>
    <p className="text-gray-600">
      Build modern web apps using Next.js 15, TypeScript & Tailwind CSS with best practices.
    </p>
  </div>
</section>

<section id="course-auto" className="px-6 py-16">
  <div className="max-w-5xl mx-auto border-l-4 border-purple-500 pl-6">
    <h2 className="text-3xl font-bold mb-2">Automation (n8n)</h2>
    <p className="text-gray-600">
      Automate workflows, forms, and APIs to save time and scale your systems.
    </p>
  </div>
</section>
{/* Developers Section */}
<section id="dev1" className="px-6 py-16 bg-gray-100">
  <div className="max-w-5xl mx-auto border-r-4 border-blue-500 pr-6 text-right">
    <h2 className="text-3xl font-bold mb-2">Maryam Rasheed</h2>
    <p className="text-gray-600">
      Full Stack Developer & AI Enthusiast with 5+ years of experience.
    </p>
  </div>
</section>

<section id="dev2" className="px-6 py-16">
  <div className="max-w-5xl mx-auto border-r-4 border-green-500 pr-6 text-right">
    <h2 className="text-3xl font-bold mb-2">Sania Shafqat</h2>
    <p className="text-gray-600">
      UI/UX Specialist & Next.js Developer focused on clean and scalable design systems.
    </p>
  </div>
</section>

<section id="dev3" className="px-6 py-16 bg-gray-100">
  <div className="max-w-5xl mx-auto border-r-4 border-purple-500 pr-6 text-right">
    <h2 className="text-3xl font-bold mb-2">Umar Farooq</h2>
    <p className="text-gray-600">
      Automation Expert (n8n) & Backend Engineer building smart workflows.
    </p>
  </div>
</section>

      <Footer />
    </main>
  );
}                                