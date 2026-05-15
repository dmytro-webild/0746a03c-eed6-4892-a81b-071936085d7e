"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeLargeTitles"
        background="circleGradient"
        cardStyle="outline"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Our Story",
          id: "about",
        },
        {
          name: "Coffee",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Eon Coffee"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "plain",
      }}
      title="Crafting Moments, One Roast at a Time."
      description="Experience Eon Coffee—where local passion meets artisanal roasting. We source the finest beans to bring you a perfectly balanced cup, roasted locally to ensure peak freshness in every sip."
      buttons={[
        {
          text: "Explore Our Roasts",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/person-cafe-enjoying-book_23-2150064696.jpg?_wi=1"
      imageAlt="Artisanal coffee experience"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-woman-having-cup-coffee-cafe_107420-63679.jpg",
          alt: "Sarah M.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/empty-wood-chair-restaurant_1339-5949.jpg",
          alt: "John D.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/full-shot-senior-woman-talking-phone_23-2149357069.jpg",
          alt: "Emma L.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/person-cafe-enjoying-book_23-2150064702.jpg",
          alt: "Alex P.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-pleasant-looking-woman-with-afro-hair-drinks-takeaway-coffee-enjoys-rest-after-hard-working-day-has-pleasant-talk-looks-aside-with-toothy-smile-dressed-blue-clothes-isolated-pink-wall_273609-31074.jpg",
          alt: "Jamie K.",
        },
      ]}
      avatarText="Join 5,000+ coffee lovers"
      marqueeItems={[
        {
          type: "text",
          text: "Locally Roasted",
        },
        {
          type: "text",
          text: "Ethically Sourced",
        },
        {
          type: "text",
          text: "Small Batch",
        },
        {
          type: "text",
          text: "Peak Freshness",
        },
        {
          type: "text",
          text: "Artisanal Blend",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="A Legacy of Local Flavor"
      description="At Eon Coffee, we believe that coffee is more than just caffeine; it's a bridge between communities. Our small-batch roasting process is dedicated to preserving the unique characteristics of every origin, ensuring that every cup tells a story of craftsmanship and dedication."
      imageSrc="http://img.b2bpic.net/free-photo/side-view-smiley-people-antique-store_23-2149640700.jpg?_wi=1"
      imageAlt="Our roasting process"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Eon Signature Roast",
          price: "$18",
          variant: "Whole Bean",
          imageSrc: "http://img.b2bpic.net/free-photo/metallic-coffee-bag-with-coffee-beans_1232-1357.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Midnight Espresso",
          price: "$20",
          variant: "Whole Bean",
          imageSrc: "http://img.b2bpic.net/free-photo/black-close-roasted-burlap-caffeine_1172-318.jpg",
        },
        {
          id: "3",
          name: "Highland Origin",
          price: "$22",
          variant: "Ground",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-bag-with-coffee-beans-around_1232-1358.jpg",
        },
        {
          id: "4",
          name: "Sunrise Breakfast Blend",
          price: "$16",
          variant: "Whole Bean",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-coffee-beans-cloth-wooden-surface_176474-731.jpg",
        },
        {
          id: "5",
          name: "Velvet Decaf",
          price: "$19",
          variant: "Ground",
          imageSrc: "http://img.b2bpic.net/free-photo/product-branding-packaging_23-2150965857.jpg",
        },
        {
          id: "6",
          name: "Cold Brew Master",
          price: "$17",
          variant: "Coarse Ground",
          imageSrc: "http://img.b2bpic.net/free-photo/glasses-coffee-with-coffee-beans_23-2148255008.jpg",
        },
      ]}
      title="Our Signature Blends"
      description="Hand-picked, locally roasted. Find your perfect match among our curated selection of specialty coffees."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Sustainably Sourced",
          description: "Working directly with farmers to ensure fair trade and exceptional quality.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/coffee-composition-with-bag-jar_23-2147671454.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/coffee-beans-powder-wooden-spoons_114579-20014.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/person-cafe-enjoying-book_23-2150064696.jpg?_wi=2",
          imageAlt: "single origin coffee bag packaging",
        },
        {
          title: "Precision Roasting",
          description: "Small-batch techniques ensure perfect flavor profiles in every roast.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/small-roasted-linen-cafe-italian_1172-347.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/cloth-bag-with-coffee-beans_23-2148937262.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-people-antique-store_23-2149640700.jpg?_wi=2",
          imageAlt: "single origin coffee bag packaging",
        },
        {
          title: "Local Freshness",
          description: "Roasted right here in town, delivering straight to your doorstep.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/coffee-paper-cups-with-coffee-beans-dark-background-pattern-creative-background-concept-cafes_493343-30029.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-coffee-plantation-vertical-business-card_23-2149406688.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/metallic-coffee-bag-with-coffee-beans_1232-1357.jpg?_wi=2",
          imageAlt: "single origin coffee bag packaging",
        },
      ]}
      showStepNumbers={true}
      title="Why Eon Coffee?"
      description="Commitment to quality at every step of your journey."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="The best coffee I've had in a long time. The signature roast is incredibly smooth and perfectly balanced."
      rating={5}
      author="Sarah M."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-pleasant-looking-woman-with-afro-hair-drinks-takeaway-coffee-enjoys-rest-after-hard-working-day-has-pleasant-talk-looks-aside-with-toothy-smile-dressed-blue-clothes-isolated-pink-wall_273609-31074.jpg",
          alt: "Sarah M.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-beautiful-woman-with-curly-hair-isolated_273609-48173.jpg",
          alt: "Alice W.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-woman-holding-takeaway-coffee-cup_23-2147906467.jpg",
          alt: "Ben H.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-drinking-hot-coffee-outdoor_1139-312.jpg",
          alt: "Chloe R.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-cheerful-girl-walking-park_1262-20206.jpg",
          alt: "David S.",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How long does your coffee stay fresh?",
          content: "Our beans maintain optimal freshness for up to 4 weeks when stored in a cool, dry place.",
        },
        {
          id: "f2",
          title: "Do you offer subscriptions?",
          content: "Yes! Subscribe to get your favorite blend delivered every month with a 10% discount.",
        },
        {
          id: "f3",
          title: "Can I pick up locally?",
          content: "Absolutely. Select local pickup at checkout and visit us at our main roasting facility.",
        },
      ]}
      title="Coffee Questions?"
      description="Find everything you need to know about our beans and brewing."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Keep in touch"
      title="Join the Coffee Circle"
      description="Sign up for updates on new seasonal roasts, brewing tips, and local events."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Roasts",
              href: "#products",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Eon Coffee"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
