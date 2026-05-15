"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <main className="min-h-screen bg-[#071426] font-[var(--font-inter)] text-white">
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#071426]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-4">
            <Image
              src="/Era_Astra_logo.png"
              alt="Era Astra Logo"
              width={55}
              height={55}
              style={{ width: "auto", height: "auto" }}
            />

            <div className="font-[var(--font-cormorant)] text-2xl font-medium tracking-[0.35em] md:text-3xl">
              ERA ASTRA
            </div>
          </div>

          <div className="hidden items-center gap-8 text-sm font-medium tracking-wide md:flex">
            <a href="#" className="transition hover:text-red-500">Ana Sayfa</a>
            <a href="#about" className="transition hover:text-red-500">Hakkımızda</a>
            <a href="#contact" className="transition hover:text-red-500">İletişim</a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="flex flex-col gap-1 md:hidden">
            <span className="h-[2px] w-6 bg-white"></span>
            <span className="h-[2px] w-6 bg-white"></span>
            <span className="h-[2px] w-6 bg-white"></span>
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#071426] px-6 py-6 md:hidden">
            <div className="flex flex-col gap-6 text-sm font-medium tracking-wide">
              <a href="#">Ana Sayfa</a>
              <a href="#about">Hakkımızda</a>
              <a href="#contact">İletişim</a>
            </div>
          </div>
        )}
      </nav>

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-32">
        <Image
          src="/arkaplan2.jpg"
          alt="Luxury Background"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#071426]/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#071426]" />

        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ duration: 1, ease: "easeOut" }}
          variants={fadeUp}
          className="relative z-10 max-w-5xl text-center"
        >
          <p className="mb-6 text-lg font-semibold uppercase tracking-[0.55em] text-red-600 md:text-2xl">
            ERA ASTRA REAL ESTATE
          </p>

          <h1 className="mb-6 font-[var(--font-cormorant)] text-4xl font-semibold leading-[0.95] tracking-wide md:text-6xl">
            Güvenli Yatırım,
            <br />
            Değerli Gelecek
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-gray-200 md:text-xl">
            Türkiye ve yurt dışında premium gayrimenkul yatırım fırsatlarını keşfedin.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
            <a href="#about" className="rounded-full bg-red-700 px-8 py-4 text-sm font-semibold tracking-wide transition hover:scale-105 hover:bg-red-800">
              Hakkımızda
            </a>

            <a href="#contact" className="rounded-full border border-white/30 px-8 py-4 text-sm font-semibold tracking-wide transition hover:scale-105 hover:bg-white hover:text-black">
              İletişime Geç
            </a>
          </div>
        </motion.div>
      </section>

      <motion.section
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        variants={fadeUp}
        className="bg-[#071426] px-6 py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 uppercase tracking-[0.4em] text-red-600">ABOUT ERA ASTRA</p>

            <h2 className="mb-6 font-[var(--font-cormorant)] text-4xl font-semibold leading-tight md:text-6xl">
              Sadece gayrimenkul değil, doğru yatırım stratejisi sunuyoruz.
            </h2>

            <p className="mb-6 text-lg leading-8 text-gray-300">
              Era Astra Gayrimenkul; Türkiye ve yurt dışındaki seçili projeleri,
              yatırım potansiyeli, lokasyon değeri ve yaşam kalitesi açısından
              analiz ederek müşterilerine güvenilir danışmanlık sunar.
            </p>

            <p className="text-lg leading-8 text-gray-400">
              Amacımız; alıcılar, yatırımcılar ve uluslararası müşteriler için
              şeffaf, profesyonel ve sonuç odaklı bir gayrimenkul deneyimi oluşturmaktır.
            </p>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <div className="grid gap-6">
              {[
                "Güvenilir Danışmanlık",
                "Yatırım Odaklı Yaklaşım",
                "Uluslararası Perspektif",
              ].map((title) => (
                <div key={title} className="rounded-3xl bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10">
                  <h3 className="mb-2 font-[var(--font-cormorant)] text-3xl font-semibold">
                    {title}
                  </h3>
                  <p className="text-gray-400">
                    Süreci şeffaf, profesyonel ve yatırım odaklı şekilde yönetiriz.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        variants={fadeUp}
        className="bg-white px-6 py-24 text-[#071426]"
      >
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 uppercase tracking-[0.4em] text-red-700">CONTACT</p>

            <h2 className="mb-6 font-[var(--font-cormorant)] text-4xl font-semibold leading-tight md:text-6xl">
              Doğru yatırım kararını birlikte planlayalım.
            </h2>

            <p className="mb-8 text-lg leading-8 text-gray-600">
              Size en uygun gayrimenkul fırsatlarını değerlendirmek ve detaylı bilgi almak için bizimle iletişime geçebilirsiniz.
            </p>

            <div className="space-y-4 text-gray-700">
              <p><strong>Telefon:</strong> +90 216 322 25 00</p>
              <p><strong>E-posta:</strong> astra@era.com.tr</p>
              <p><strong>Lokasyon:</strong> İstanbul / Türkiye</p>
            </div>
          </div>

          <form className="rounded-[32px] border border-gray-200 bg-gray-50 p-8 shadow-xl">
            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold">Ad Soyad</label>
              <input type="text" placeholder="Adınızı yazın" className="w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none transition focus:border-red-700" />
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold">Telefon</label>
              <input type="tel" placeholder="+90..." className="w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none transition focus:border-red-700" />
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold">İlgilendiğiniz Konu</label>
              <select className="w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none transition focus:border-red-700">
                <option>Gayrimenkul yatırımı</option>
                <option>Yurt dışı yatırım</option>
                <option>Satılık / kiralık portföy</option>
                <option>Genel bilgi</option>
              </select>
            </div>

            <button type="submit" className="w-full rounded-full bg-red-700 px-8 py-4 text-sm font-semibold text-white transition hover:bg-red-800">
              Formu Gönder
            </button>
          </form>
        </div>
      </motion.section>

      <footer className="border-t border-white/10 bg-[#050F1E] px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <Image src="/Era_Astra_logo.png" alt="Era Astra Logo" width={45} height={45} style={{ width: "auto", height: "auto" }} />
              <div className="font-[var(--font-cormorant)] text-2xl tracking-[0.25em]">ERA ASTRA</div>
            </div>
            <p className="leading-7 text-gray-400">
              Premium gayrimenkul ve yatırım fırsatlarını profesyonel danışmanlık anlayışıyla sunuyoruz.
            </p>
          </div>

          <div>
            <h3 className="mb-6 font-[var(--font-cormorant)] text-2xl">Menü</h3>
            <div className="space-y-4 text-gray-400">
              <p>Ana Sayfa</p>
              <p>Hakkımızda</p>
              <p>İletişim</p>
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-[var(--font-cormorant)] text-2xl">İletişim</h3>
            <div className="space-y-4 text-gray-400">
              <p>+90 216 322 25 00</p>
              <p>astra@era.com.tr</p>
              <p>İstanbul / Türkiye</p>
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-[var(--font-cormorant)] text-2xl">Sosyal Medya</h3>
            <div className="space-y-4 text-gray-400">
              <p>Instagram</p>
              <p>LinkedIn</p>
              <p>WhatsApp</p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl border-t border-white/10 pt-8 text-sm text-gray-500">
          © 2026 Era Astra Real Estate. All rights reserved.
        </div>
      </footer>

      <a href="https://wa.me/905366846342" target="_blank" className="fixed bottom-6 right-6 z-50 rounded-full bg-green-500 px-5 py-4 text-sm font-bold text-white shadow-2xl transition hover:scale-105">
        WhatsApp
      </a>
    </main>
  );
}