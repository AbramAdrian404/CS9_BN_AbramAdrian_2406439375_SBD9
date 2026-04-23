"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")
  const sliderRef = useRef<HTMLDivElement>(null)

  //data testi
  const testimonials = [
    {
      text: "Very elegant and comfortable furniture, just what I needed for my new home.",
      name: "Andi Pratama",
      image: "/andi-pratama.jpg",
    },
    {
      text: "I love the minimalistic concept. My home looks more modern and neat.",
      name: "Siti Rahma",
      image: "/siti-rahma.jpg",
    },
    {
      text: "Very good quality and service. Highly recommended!",
      name: "Budi Santoso",
      image: "/budi-santoso.jpg",
    },
  ]

  //list informa jkt
  const storeList = [
    { name: "Informa Kota Kasablanka", area: "South Jakarta", address: "2nd Floor, Unit L2-07", phone: "0815-1100-2000" },
    { name: "Informa Central Park", area: "West Jakarta", address: "2nd Floor Unit 202", phone: "0815-1100-2000" },
    { name: "Informa Kelapa Gading", area: "North Jakarta", address: "2nd Floor", phone: "0815-1100-2000" },
    { name: "Informa Cibubur Junction", area: "East Jakarta", address: "Lower Ground Floor", phone: "0815-1100-2000" },
    { name: "Informa Grand Indonesia", area: "Central Jakarta", address: "5th Floor", phone: "0815-1100-2000" },
  ]

  //fading
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up")

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show")
      })
    }, { threshold: 0.2 })

    elements.forEach((el) => observer.observe(el))
  }, [])

  //scroll navbar
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY

      const roomEl = document.getElementById("room")
      const storeEl = document.getElementById("stores")
      const contactEl = document.getElementById("contact")

      if (!roomEl) return

      const roomTop = roomEl.offsetTop - 100
      const storeTop = storeEl ? storeEl.offsetTop - 100 : Infinity
      const contactTop = contactEl ? contactEl.offsetTop - 100 : Infinity

      if (y >= contactTop) {
        setActiveSection("contact")
        return
      }

      if (y >= storeTop) {
        setActiveSection("stores")
        return
      }

      if (y >= roomTop) {
        setActiveSection("room")
        return
      }

      setActiveSection("home")
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  //slider buat testi
  const slide = (dir: "left" | "right") => {
    if (!sliderRef.current) return

    const container = sliderRef.current
    const width = container.clientWidth

    container.scrollBy({
      left: dir === "left" ? -width : width,
      behavior: "smooth",
    })
  }

  //scroll
  const scrollTo = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main className="bg-white text-gray-900">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-10 py-5 bg-white/70 backdrop-blur border-b z-50">
        <Image src="/logo.png" alt="Informa" width={120} height={40} />

        <div className="hidden md:flex gap-8 text-sm font-medium">

          <button
            onClick={() => scrollTo("home")}
            className={`transition ${
              activeSection === "home"
                ? "text-blue-600 font-semibold"
                : "hover:text-blue-600"
            }`}
          >
            Home
          </button>

          <button
            onClick={() => scrollTo("room")}
            className={`transition ${
              activeSection === "room"
                ? "text-blue-600 font-semibold"
                : "hover:text-blue-600"
            }`}
          >
            Rooms
          </button>

          <button
            onClick={() => scrollTo("stores")}
            className={`transition ${
              activeSection === "stores" || activeSection === "contact"
                ? "text-blue-600 font-semibold"
                : "hover:text-blue-600"
            }`}
          >
            Informations & Contacts
          </button>

        </div>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">
          Shop Now
        </button>
      </nav>

      {/* HERO */}
      <section id="home" className="h-screen relative flex items-center justify-center text-center text-white">
        <img src="/ruang-tamu.jpg" className="absolute w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 max-w-2xl fade-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Elevate Your Living Space
          </h1>
          <p className="mb-6 text-lg">
            Modern furniture designed for comfort and style
          </p>
          <button className="bg-blue-600 px-8 py-3 rounded-full hover:bg-blue-700 transition">
            Explore Collection
          </button>
        </div>
      </section>

      {/* ROOM */}
      <section id="room" className="py-24 bg-gray-50 scroll-mt-24">
        <h2 className="text-3xl font-bold text-center mb-16 fade-up">
          Room Inspiration
        </h2>

        <div className="grid md:grid-cols-4 gap-8 px-10 max-w-6xl mx-auto">
          {[
            { title: "Living Room", image: "/ruang-tamu.jpg" },
            { title: "Bedroom", image: "/ruang-tidur.jpg" },
            { title: "Dining Area", image: "/ruang-makan.jpg" },
            { title: "Workspace", image: "/ruang-keluarga.jpg" },
          ].map((roomItem, index) => (
            <div key={index} className="group cursor-pointer fade-up">
              <img src={roomItem.image} className="rounded-xl h-64 w-full object-cover mb-4 group-hover:scale-105 transition" />
              <h3 className="font-semibold text-lg">{roomItem.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24 px-10 max-w-6xl mx-auto relative">
        <h2 className="text-4xl font-bold mb-16 fade-up">
          What They Say About Informa?
        </h2>

        <div className="absolute right-10 top-24 flex gap-2">
          <button onClick={() => slide("left")} className="px-4 py-2 border rounded-full">←</button>
          <button onClick={() => slide("right")} className="px-4 py-2 border rounded-full">→</button>
        </div>

        <div ref={sliderRef} className="flex gap-10 overflow-x-auto scroll-smooth no-scrollbar">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="min-w-[100%] grid md:grid-cols-2 gap-12 items-center fade-up">
              <div>
                <h3 className="text-3xl font-semibold mb-6">“{testimonial.text}”</h3>
                <p className="text-gray-500 text-lg">{testimonial.name}</p>
              </div>
              <img src={testimonial.image} className="rounded-2xl shadow-lg w-full h-[400px] object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* STORES */}
      <section id="stores" className="py-24 px-10 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 fade-up">
          Our Stores in Jakarta
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {storeList.map((store, index) => (
            <div key={index} className="border rounded-2xl p-6 hover:shadow-lg transition fade-up">
              <h3 className="font-semibold text-lg mb-2">{store.name}</h3>
              <p className="text-sm text-gray-500">{store.area}</p>
              <p className="text-sm text-gray-400 mt-1">{store.address}</p>
              <p className="text-sm text-gray-400 mt-2">📞 {store.phone}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 text-center bg-blue-600 text-white fade-up">
        <h2 className="text-4xl font-bold mb-6">
          Transform Your Home Today!
        </h2>

        <p className="mb-6 text-white/80">
          Contact us: 081234567890
        </p>

        <button className="bg-white text-blue-600 px-8 py-4 rounded-full hover:scale-105 transition">
          Visit informabram.com
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-10 text-sm">
        <p>© 2026 informabram.com</p>
      </footer>

    </main>
  )
}