"use client";

import React from 'react';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { CheckCircle, Mail, MessageSquare, Truck } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="largeSizeMediumTitles"
      background="none"
      cardStyle="layered-gradient"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered 
          navItems={[{name:"Home",id:"/"},{name:"Shop",id:"/shop"},{name:"Blog",id:"/blog"},{name:"About",id:"#about"},{name:"Testimonials",id:"#testimonials"},{name:"FAQ",id:"#faq"}]}
          button={{text:"Shop Now",href:"/shop"}}
          brandName="Hookah Haven" 
          className="py-4" 
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Unwind with Hookah Haven"
          description="Discover the finest selection of hookah, tobacco, and accessories. Elevate your smoking experience."
          background={{ variant: 'radial-gradient' }}
          kpis={[
            { value: '500+', label: 'Premium Products' },
            { value: '10K+', label: 'Happy Customers' },
            { value: 'Fast', label: 'Delivery' },
          ]}
          enableKpiAnimation={true}
          buttons={[{ text: "Explore Our Collection", href: "/shop" }, { text: "Learn More", href: "#about" }]} 
          buttonAnimation="slide-up"
          avatars={[{ src: "https://img.b2bpic.net/free-photo/young-man-wearing-blue-outfit-looking-happy_1298-197.jpg", alt: "User 1" }, { src: "https://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg", alt: "User 2" }, { src: "https://img.b2bpic.net/free-photo/women-shopping-buying-consumer-products-customer-day-celebration_23-2151623394.jpg", alt: "User 3" }]} 
          avatarText="Loved by thousands of enthusiasts"
          imageSrc="https://img.b2bpic.net/free-photo/pensive-tattooed-man-is-sitting-armchair-starting-smoke-hookah-there-are-nice-vapour_613910-20763.jpg"
          imageAlt="Man enjoying hookah"
          imagePosition="right"
          mediaAnimation="slide-up"
          className="h-svh lg:h-screen"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne 
          title="Featured Products" 
          description="Explore our hand-picked selection of premium hookah essentials." 
          textboxLayout="default" 
          animationType="slide-up" 
          useInvertedBackground={false} 
          gridVariant="four-items-2x2-equal-grid" 
          products={[{id:"1",name:"Classic Sultan Hookah",price:"$129.99",imageSrc:"https://img.b2bpic.net/free-vector/hand-drawn-hookah-logo-design_23-2149584342.jpg",imageAlt:"Classic Sultan Hookah"},{id:"2",name:"Mint Fusion Shisha Tobacco",price:"$14.99",imageSrc:"https://img.b2bpic.net/free-photo/man-holding-smoked-vase-with-cocktail-cups_140725-5036.jpg?_wi=1",imageAlt:"Mint Fusion Shisha Tobacco"},{id:"3",name:"Natural Coconut Charcoal",price:"$9.99",imageSrc:"https://img.b2bpic.net/free-photo/bucket-with-ice-stands-table-near-glasses_8353-11417.jpg?_wi=1",imageAlt:"Natural Coconut Charcoal"},{id:"4",name:"Modern Elegance Hookah",price:"$189.99",imageSrc:"https://img.b2bpic.net/free-photo/hookah-still-life-arrangement_23-2149213282.jpg?_wi=1",imageAlt:"Modern Elegance Hookah"},{id:"5",name:"Premium Silicone Hose",price:"$24.99",imageSrc:"https://img.b2bpic.net/free-photo/hookah-still-life-composition_23-2149213330.jpg",imageAlt:"Premium Silicone Hose"},{id:"6",name:"Ceramic Phunnel Bowl",price:"$19.99",imageSrc:"https://img.b2bpic.net/free-photo/hookah-isolated-white_93675-132617.jpg",imageAlt:"Ceramic Phunnel Bowl"}]} 
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout 
          heading={[{type:'text',content:"Bringing you the "},{type:'image',src:"https://img.b2bpic.net/free-photo/pensive-tattooed-man-is-sitting-armchair-starting-smoke-hookah-there-are-nice-vapour_613910-20763.jpg",alt:"Hookah smoke"},{type:'text',content:" best of hookah culture."}]} 
          useInvertedBackground={true} 
          buttons={[{text:"Our Story",href:"#about"},{text:"Shop Now",href:"/shop"}]} 
          buttonAnimation="slide-up" 
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyFive 
          title="Why Choose Hookah Haven?" 
          description="We're dedicated to providing exceptional quality and service for every hookah enthusiast." 
          animationType="depth-3d" 
          textboxLayout="default" 
          useInvertedBackground={false} 
          features={[{title:"Premium Quality Products",description:"Only the finest materials and ingredients sourced for your enjoyment.",icon:CheckCircle,mediaItems:[{imageSrc:"https://img.b2bpic.net/free-photo/close-up-female-engineer-hand-controling-robot-arm-welding-machine-industrial-40-modern-factory-backgroundsmart-female-engineer-inspect-quality-control-factory_609648-856.jpg",imageAlt:"Quality assurance for hookah products"},{imageSrc:"https://img.b2bpic.net/free-photo/man-holding-smoked-vase-with-cocktail-cups_140725-5036.jpg?_wi=2",imageAlt:"Premium shisha tobacco"}]},{title:"Fast & Reliable Delivery",description:"Get your hookah essentials delivered right to your door, quickly and safely.",icon:Truck,mediaItems:[{imageSrc:"https://img.b2bpic.net/free-photo/young-manual-worker-unloading-cardboard-boxes-from-delivery-van_637285-2256.jpg",imageAlt:"Fast delivery service"},{imageSrc:"https://img.b2bpic.net/free-photo/bucket-with-ice-stands-table-near-glasses_8353-11417.jpg?_wi=2",imageAlt:"Charcoal delivery"}]},{title:"Expert Customer Support",description:"Our team is here to assist you with any questions or recommendations.",icon:MessageSquare,mediaItems:[{imageSrc:"https://img.b2bpic.net/free-photo/young-beautiful-female-support-phone-operator-speaking-consulting-office_176420-957.jpg",imageAlt:"Customer support for hookah users"},{imageSrc:"https://img.b2bpic.net/free-photo/hookah-still-life-arrangement_23-2149213282.jpg?_wi=2",imageAlt:"Modern hookah"}]}]} 
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne 
          title="What Our Customers Say" 
          description="Hear from our satisfied community of hookah lovers." 
          textboxLayout="default" 
          animationType="slide-up" 
          useInvertedBackground={true} 
          gridVariant="uniform-all-items-equal" 
          testimonials={[{id:"1",name:"Ahmed Khan",role:"Hookah Enthusiast",company:"Smoke & Chill Group",rating:5,imageSrc:"https://img.b2bpic.net/free-photo/young-man-wearing-blue-outfit-looking-happy_1298-197.jpg",imageAlt:"Ahmed Khan avatar"},{id:"2",name:"Sarah Lee",role:"Event Planner",company:"Vapor Events Co.",rating:5,imageSrc:"https://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg",imageAlt:"Sarah Lee avatar"},{id:"3",name:"David Rodriguez",role:"Cafe Owner",company:"The Shisha Spot",rating:4,imageSrc:"https://img.b2bpic.net/free-photo/women-shopping-buying-consumer-products-customer-day-celebration_23-2151623394.jpg",imageAlt:"David Rodriguez avatar"},{id:"4",name:"Maria Gomez",role:"Regular Customer",company:"Private User",rating:5,imageSrc:"https://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg",imageAlt:"Maria Gomez avatar"}]} 
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText 
          sideTitle="Frequently Asked Questions" 
          sideDescription="Find answers to common questions about our products and services." 
          faqsAnimation="slide-up" 
          textPosition="left" 
          useInvertedBackground={false} 
          faqs={[{id:"1",title:"What kind of tobacco do you sell?",content:"We offer a wide variety of premium shisha tobacco, including traditional, fruit, and exotic flavors from top brands."},{id:"2",title:"How do I properly set up a hookah?",content:"Our website features a detailed guide and video tutorials to help you set up your hookah perfectly for an optimal session."},{id:"3",title:"Do you offer international shipping?",content:"Currently, we only ship within [Your Country/Region]. Please check our shipping policy for more details."},{id:"4",title:"What is the return policy for opened products?",content:"Due to hygiene reasons, we cannot accept returns on opened tobacco or charcoal products. Please refer to our full return policy."}]} 
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA 
          tag="Get in Touch" 
          tagIcon={Mail} 
          title="Ready to Elevate Your Hookah Experience?" 
          description="Whether you have questions, need recommendations, or want to place a bulk order, our team is here to help." 
          buttons={[{text:"Contact Us",href:"#contact"},{text:"Shop All Products",href:"/shop"}]} 
          background={{variant: 'sparkles-gradient'}} 
          useInvertedBackground={true} 
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard 
          logoText="Hookah Haven" 
          columns={[{title:"Shop",items:[{label:"Hookahs",href:"/shop"},{label:"Tobacco",href:"/shop"},{label:"Charcoal",href:"/shop"},{label:"Accessories",href:"/shop"}]},{title:"About Us",items:[{label:"Our Story",href:"#about"},{label:"Customer Reviews",href:"#testimonials"}]},{title:"Support",items:[{label:"FAQ",href:"#faq"},{label:"Contact",href:"#contact"},{label:"Shipping & Returns",href:"#"}]}]} 
          copyrightText="© 2024 Hookah Haven. All rights reserved." 
        />
      </div>
    </ThemeProvider>
  );
}