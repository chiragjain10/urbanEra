import React, { useEffect, useRef, useState } from 'react'

// Reusable animated counter item
const CounterItem = ({ label, to, suffix = '+', duration = 1500, compact = true }) => {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !started.current) {
            started.current = true
            const start = performance.now()
            const from = 0
            const target = to

            const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
            if (reduceMotion) {
              setValue(target)
              return
            }

            const step = now => {
              const progress = Math.min((now - start) / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic
              const current = Math.floor(from + (target - from) * eased)
              setValue(current)
              if (progress < 1) requestAnimationFrame(step)
            }
            requestAnimationFrame(step)
          }
        })
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [to, duration])

  const formatted = compact
    ? new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value)
    : value.toLocaleString()

  return (
    <div ref={ref} className="flex flex-col items-start md:items-center gap-1">
      <div className="text-3xl sm:text-4xl font-extrabold tracking-tight ">
        {formatted}<span>{suffix}</span>
      </div>
      <div className=" text-sm sm:text-base">{label}</div>
    </div>
  )
}

// Main counter strip section
const StatsCounter = () => {
  return (
    <section
      className="w-full bg-background text-text"
     
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-[2px] p-6 sm:p-8 shadow-premium">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="md:w-1/3 ">
              <h3 className="text-2xl font-semibold">The numbers speak for themselves</h3>
              <p className="mt-1 text-text text-sm">Our consistent delivery and trust from clients over the years.</p>
            </div>

            <div className="md:hidden h-px w-full text-text" />

            <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-10">
              <div className="md:pl-0">
                <CounterItem label="Project Completed" to={700} compact suffix="+" />
              </div>
              <div className=" text-text md:pl-8 md:border-l md:border-white/20">
                <CounterItem label="Happy Clients" to={400} compact suffix="+" />
              </div>
              <div className=" text-text md:pl-8 md:border-l md:border-white/20">
                <CounterItem label="Commercial Projects" to={100} compact suffix="+" />
              </div>
              <div className=" text-text md:pl-8 md:border-l md:border-white/20">
                <CounterItem label="Followers" to={2000} compact suffix="+" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StatsCounter
