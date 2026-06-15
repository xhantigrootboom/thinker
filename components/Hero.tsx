"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">

      {/* Fixed Next.js Image component with alt tag and layout properties */}
      <Image
        src="/hero.jpg"
        alt="Hero background"
        className="absolute inset-0 w-full h-full object-cover"
        fill
        priority
      />

      <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />

      <div className="relative z-10 h-full flex items-end p-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <p className="font-mono text-sm uppercase">
            AUTUMN 2026
          </p>

          <h1 className="font-serif text-8xl leading-[1.05]">
            PERFECT CUT
          </h1>

          <p className="font-mono text-sm mt-4">
            TIMELESS CRAFT N°01
          </p>

          <button className="mt-8 bg-white text-black rounded-full px-6 py-3">
            Read Issue
          </button>

        </motion.div>

      </div>

    </section>
  )
}