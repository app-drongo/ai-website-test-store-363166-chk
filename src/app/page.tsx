import Hero from '@/components/sections/home/Hero'
import Products from '@/components/sections/home/Products'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="products">
        <Products />
      </section>
    </>
  )
}