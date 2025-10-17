import React from 'react'
import product8 from '../assets/product8.png'
import product9 from '../assets/product9.png'
import product10 from '../assets/product10.png'
import product11 from '../assets/product11.png'
import product12 from '../assets/product12.png'
import product13 from '../assets/product13.png'

const categories = [
  { img: product8, alt: "Men's Perfumes", title: "Men's Collection", description: "The Essence of Refinement." },
  { img: product9, alt: "Women's Perfumes", title: "Women's Collection", description: "A Journey Through Nature’s Essence." },
  { img: product10, alt: "Men's Perfumes", title: "Luxury Edition", description: "Beauty in Every Note." },
  { img: product11, alt: "UniSex's Perfumes", title: "Unisex Edition", description: "Born from Nature’s Touch." },
  { img: product12, alt: "Arabic Oud", title: "Arabic Oud", description: "Crafted for Timeless Beauty." },
  { img: product13, alt: "Gifts Sets", title: "Gift Package", description: "Elevate Every Moment." },
]

const Categories = () => {
  return (
    <section id='categories' className='py-16 scroll-mt-20 bg-white'>
      <div className='container mx-auto px-4'>
        {/* Header */}
        <div className='text-center mb-12'>
          <h2 className='text-3xl font-bold text-amber-950 mb-3'>
            Explore Our Fragrance Collections
          </h2>
          <p className='text-lg text-gray-800 max-w-2xl mx-auto'>
            Discover scents that captivate your senses. From floral and fruity to woody and oriental, our curated collections offer the perfect fragrance for every mood and occasion..
          </p>
        </div>

        {/* Categories Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-6'>
          {categories.map((category, index) => (
            <div
              key={index}
              className='relative group overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300'
            >
              {/* Image */}
              <img
                src={category.img}
                alt={category.alt}
                className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
              />

              {/* Overlay */}
              <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent'>
                <div className='absolute bottom-0 left-0 p-6'>
                  <h3 className='text-xl font-semibold text-white'>{category.title}</h3>
                  <p className='text-gray-200 mt-1'>{category.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories