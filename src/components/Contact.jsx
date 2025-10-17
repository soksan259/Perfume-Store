import React from 'react'
import {
  FaPhone,
  FaMapMarkedAlt,
  FaInstagram,
  FaEnvelope,
  FaFacebookF,
} from 'react-icons/fa'
import { FaTelegram } from 'react-icons/fa6'

const Contact = () => {
  return (
    <section
      id='contact'
      className='min-h-screen scroll-mt-20 bg-pink-950 py-12 px-4 sm:px-6 lg:px-8'
    >
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='text-center mb-16'>
          <h1 className='text-4xl font-serif font-bold text-white mb-4'>
            Contact Us
          </h1>
          <p className='text-lg text-gray-200 max-w-2xl mx-auto'>
            Get in touch with us for any questions, feedback, or perfume
            recommendations — we’d love to hear from you!
          </p>
        </div>

        {/* Grid Layout */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
          {/* Contact Form */}
          <div className='bg-white p-8 rounded-lg shadow-xl border border-gray-100'>
            <h2 className='text-2xl font-serif font-semibold text-gray-900 mb-6'>
              Send Us a Message
            </h2>

            <form className='space-y-6'>
              <div>
                <label className='block text-sm text-gray-800 mb-1'>
                  Your Name
                </label>
                <input
                  type='text'
                  className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-600 focus:border-transparent'
                  placeholder='Your name'
                />
              </div>

              <div>
                <label className='block text-sm text-gray-800 mb-1'>
                  Your Email
                </label>
                <input
                  type='email'
                  className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-600 focus:border-transparent'
                  placeholder='your@email.com'
                />
              </div>

              <div>
                <label className='block text-sm text-gray-800 mb-1'>
                  Your Message
                </label>
                <textarea
                  rows='5'
                  className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-600 focus:border-transparent'
                  placeholder='Tell us about your fragrance need ...'
                />
              </div>

              <button
                type='submit'
                className='w-full bg-pink-700 hover:bg-pink-800 text-white py-3 px-6 rounded-lg transition duration-300 font-medium shadow-md'
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className='bg-white p-8 rounded-lg shadow-xl border border-gray-100'>
            <h2 className='text-2xl font-serif font-semibold text-gray-900 mb-6'>
              Contact Information
            </h2>

            <div className='space-y-6'>
              {/* Phone */}
              <div className='flex items-start'>
                <div className='bg-pink-200 p-3 rounded-full mr-4'>
                  <FaPhone className='text-pink-900 text-lg' />
                </div>
                <div>
                  <h3 className='text-lg font-medium text-gray-900'>Phone</h3>
                  <p className='text-gray-800'>+855 69 506 208</p>
                </div>
              </div>

              {/* Email */}
              <div className='flex items-start'>
                <div className='bg-pink-200 p-3 rounded-full mr-4'>
                  <FaEnvelope className='text-pink-900 text-lg' />
                </div>
                <div>
                  <h3 className='text-lg font-medium text-gray-900'>Email</h3>
                  <p className='text-gray-800'>contact@perfume.com</p>
                  <p className='text-gray-600 text-sm'>support@perfume.com</p>
                </div>
              </div>

              {/* Address */}
              <div className='flex items-start'>
                <div className='bg-pink-200 p-3 rounded-full mr-4'>
                  <FaMapMarkedAlt className='text-pink-900 text-lg' />
                </div>
                <div>
                  <h3 className='text-lg font-medium text-gray-900'>
                    Our Boutique
                  </h3>
                  <p className='text-gray-800'>
                    Choam Chav Village, PorSenChey Destrict, Cambodia.
                  </p>
                  <p className='text-gray-600 text-sm'>Phnom Penh, Cambodia</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className='mt-10'>
              <h3 className='text-lg font-medium text-gray-900 mb-4'>
                Follow Us
              </h3>
              <div className='flex space-x-4'>
                <a
                  href='https://www.instagram.com/luhi251106?igsh=Ymt3Y2I3NzEzMjQz&utm_source=qr'
                  className='bg-pink-200 hover:bg-gray-200 p-3 rounded-full transition duration-300'
                >
                  <FaInstagram className='text-pink-950' />
                </a>
                <a
                  href='https://www.facebook.com/su.sii.915336?mibextid=wwXIfr&mibextid=wwXIfr'
                  className='bg-pink-200 hover:bg-gray-200 p-3 rounded-full transition duration-300'
                >
                  <FaFacebookF className='text-pink-950' />
                </a>
                <a
                  href='https://t.me/Lushi2511'
                  className='bg-pink-200 hover:bg-gray-200 p-3 rounded-full transition duration-300'
                >
                  <FaTelegram className='text-pink-950' />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
