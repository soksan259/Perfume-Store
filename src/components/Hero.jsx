import React from 'react' 
import hero from '../assets/hero.png'

const Hero = () => {
  return (
   <section id='home' className='bg-amber-50 scroll-mt-20 py-16'>
    <div className='max-w-7xl mx-auto-px-4 sm:px-8 flex flex-col-reverse lg:flex-row items-center gap-10'>
     <div className='text-center lg:text-left max-w-xl'> 
        <h1 className='text-4xl sm:text-5xl font-bold text-amber-950 leading-tight mb-4'> 
            Discover The Best Deals on Top Products
        </h1>
        <p className='text-grap-700 text-base sm:text-lg mb-6'>
            Experience luxury and elegance with our curated collection of premium fragrances. From timeless classics to modern masterpieces, each perfume tells a unique story and captures unforgettable moments. Whether you’re searching for a signature scent or the perfect gift, our expertly selected range offers exceptional quality at unbeatable prices. Discover aromatic journeys that speak to your personality and leave lasting impressions wherever you go.
        </p>
        <div className='flex justify-center lg:justify-start gap-4'>
        <a href="/products"
        className='px-6 py-3 bg-pink-900 text-white text-sm font-semibold rounded-lg
        shadow hover:bg-pink-600 transition'>
            Shop Now
        </a>
        <a href="/offers"
       className='px-6 py-3 border border-pink-500 text-pink-600 text-sm font-semibold
       rounded-lg hover:bg-pink-200 transition'>
        View Offer
         </a>
        </div>
       </div>
       <div className='w-full lg:w-1/2 flex justify-center'>
         <img 
         src={hero}
         alt="Hero Image" 
         className='w-3/4 lg:w-full max-w-md mx-auto rounded-xl shadow-lg'/>
         
       </div>
    </div>
   </section>
  )
} 

export default Hero