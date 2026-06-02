import React from 'react'
import FeaturedServices from './FeaturedSection'
import CallToAction from './Cta'
import TestimonialSlider from './Testimonial'
import MetaTitle from './MetaTitle'
import Banner from './Banner'
import BlogSection from './Blog'
import WhyChooseUs from './WhyChoose'
import MagnificentDesigns from './MagnificentDesigns'
import ContactForm from './HomeContact'
import StatsCounter from './StatsCounter'

const Home = () => {
  return (
    <>
   
    <Banner />

  
    <FeaturedServices />

    <WhyChooseUs />

    <StatsCounter />

    <MagnificentDesigns />


    <TestimonialSlider />


    <BlogSection />


    <CallToAction />

  <ContactForm/>
    <MetaTitle />
      
    </>
  )
}

export default Home
