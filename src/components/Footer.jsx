import React from 'react'
import { FaEnvelope, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import { SiApplepay, SiMastercard, SiPaypal, SiVisa } from 'react-icons/si'

const Footer = () => {
  const sections = [
    {
      title: 'Quick Links',
      links: ['Home', 'Shop', 'New Arrivals', 'New Sellers', 'Gift Sets'],
    },
    {
      title: 'Customer Service',
      links: ['Contact Us', 'FAQs', 'Shipping Policy', 'Returns & Exchanges', 'Privacy Policy'],
    },
  ]

  const socialIcons = [FaFacebook, FaTwitter, FaInstagram]
  const paymentIcons = [SiVisa, SiMastercard, SiApplepay, SiPaypal]

  return (
    <footer className="bg-gray-950 text-gray-300 pt-12 pb-6">
      <div className="container mx-auto px-4">
        {/* === Top Section === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Scent Haven</h3>
            <p className="mb-4">
              Discover luxurious fragrances that capture your unique essence. Designed for every moment.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((Icon, i) => (
                <a
                  href="#"
                  key={i}
                  className="text-gray-400 hover:text-white transition"
                  aria-label="Social Link"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Sections */}
          {sections.map(({ title, links }, i) => (
            <div key={i}>
              <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link, j) => (
                  <li key={j}>
                    <a href="#" className="hover:text-white transition">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
            <p className="mb-4">Stay updated with our latest offers and fragrance collections.</p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2 w-full rounded-l focus:outline-none text-gray-900"
                required
              />
              <button
                type="submit"
                className="bg-pink-700 hover:bg-pink-600 text-white px-4 py-2 rounded-r transition"
              >
                Subscribe
              </button>
            </form>
            <div className="mt-4 flex items-center space-x-2">
              <FaEnvelope className="text-pink-600" />
              <span>support@scenthaven.com</span>
            </div>
          </div>
        </div>

        {/* === Bottom Section === */}
        <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Scent Haven. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {paymentIcons.map((Icon, i) => (
              <Icon key={i} className="h-6 w-8" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
