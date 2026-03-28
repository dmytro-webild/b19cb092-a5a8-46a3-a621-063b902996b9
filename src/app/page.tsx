"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Gauge, Leaf, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="large"
        background="blurBottom"
        cardStyle="gradient-radial"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Our Lab",
          id: "about",
        },
        {
          name: "Botanicals",
          id: "products",
        },
        {
          name: "Research",
          id: "features",
        },
        {
          name: "Experience",
          id: "testimonials",
        },
      ]}
      brandName="PAMKI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Botanical Precision. Natural Purity."
      description="PAMKI is a research-driven lab dedicated to extracting the life force of Tunisian plants through advanced cold-pressing technology. Experience the synergy of nature and science."
      testimonials={[
        {
          name: "Sarah L.",
          handle: "@sarah.wellness",
          testimonial: "The purity of these oils is unmatched. My skin feels truly healed for the first time.",
          rating: 5,
        },
        {
          name: "Yassine B.",
          handle: "@yassine.nature",
          testimonial: "A scientific approach to botanical luxury that delivers real results. Incredible craftsmanship.",
          rating: 5,
        },
        {
          name: "Elena M.",
          handle: "@elena.botanicals",
          testimonial: "The neroli extract is divine. A staple in my daily ritual now.",
          rating: 5,
        },
        {
          name: "Karim D.",
          handle: "@karim.skincare",
          testimonial: "Finally, local quality that rivals international luxury brands.",
          rating: 5,
        },
        {
          name: "Sophia R.",
          handle: "@sophia.natural",
          testimonial: "The cold-pressing difference is clear. Highly recommended.",
          rating: 5,
        },
      ]}
      buttons={[
        {
          text: "Discover Our Oils",
          href: "#products",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ba20kwxdVxoN9uL8M6OXzRyNOR/a-high-end-luxury-macro-photograph-of-or-1774712675278-c09953ec.png"
      imageAlt="Luxury organic botanical oils"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Crafted in the Lab. Perfected by Nature."
      description="We don't just sell oil. We conduct research. Every bottle from PAMKI is the result of rigorous cold-press analysis, ensuring the molecular integrity of every active botanical compound remains untouched. From our Tunisian fields to your skincare ritual."
      buttons={[
        {
          text: "Our Research Process",
          href: "#features",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ba20kwxdVxoN9uL8M6OXzRyNOR/a-modern-minimalist-botanical-laboratory-1774712675449-89a6a337.png"
      imageAlt="Inside the PAMKI botanical research lab"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Nourishing Neroli Extract",
          price: "85.00 DT",
          variant: "50ml",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ba20kwxdVxoN9uL8M6OXzRyNOR/luxury-product-shot-of-a-premium-oil-bot-1774712672485-64b08a83.png",
        },
        {
          id: "p2",
          name: "Revitalizing Prickly Pear",
          price: "120.00 DT",
          variant: "30ml",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ba20kwxdVxoN9uL8M6OXzRyNOR/luxury-product-shot-of-a-premium-serum-b-1774712672723-c41c507f.png",
        },
        {
          id: "p3",
          name: "Pure Olive Elixir",
          price: "65.00 DT",
          variant: "100ml",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ba20kwxdVxoN9uL8M6OXzRyNOR/luxury-product-shot-of-a-premium-treatme-1774712674687-25288711.png",
        },
      ]}
      title="Signature Extracts"
      description="Our collection of premium cold-pressed botanical oils, curated for transformative skincare."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Star,
          title: "Molecular Research",
          description: "Deep analysis of botanical active compounds to ensure maximum potency.",
        },
        {
          icon: Gauge,
          title: "Cold-Press Extraction",
          description: "Zero heat applied during the pressing process to preserve essential fatty acids.",
        },
        {
          icon: Leaf,
          title: "Organic Sourcing",
          description: "Sourced from local, pesticide-free Tunisian orchards and fields.",
        },
      ]}
      title="Scientific Standards"
      description="Our proprietary 4-step process ensures premium quality, efficacy, and safety."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "test1",
          title: "Pure Quality",
          quote: "I have never seen such a high-end botanical approach in Tunisia. PAMKI is the gold standard.",
          name: "Amira K.",
          role: "Beauty Consultant",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ba20kwxdVxoN9uL8M6OXzRyNOR/elegant-portrait-of-a-satisfied-customer-1774712673163-6f02f813.png?_wi=1",
        },
        {
          id: "test2",
          title: "Life Changing",
          quote: "The prickly pear oil is incredible. My skin texture has visibly improved in two weeks.",
          name: "Selim M.",
          role: "Verified Customer",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ba20kwxdVxoN9uL8M6OXzRyNOR/elegant-portrait-of-a-woman-in-her-30s-n-1774712676598-e284523c.png",
        },
        {
          id: "test3",
          title: "Scientific Beauty",
          quote: "Finally, a brand that treats skincare like science. You can feel the purity in every drop.",
          name: "Leila H.",
          role: "Dermatologist",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ba20kwxdVxoN9uL8M6OXzRyNOR/close-up-portrait-of-a-woman-with-radian-1774712674708-9e25ad2f.png",
        },
        {
          id: "test4",
          title: "Authentic Luxury",
          quote: "The packaging, the scent, the results—everything is perfect. PAMKI is true craftsmanship.",
          name: "Omar F.",
          role: "Entrepreneur",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ba20kwxdVxoN9uL8M6OXzRyNOR/portrait-of-a-man-with-healthy-skin-brig-1774712672969-d3e475d9.png",
        },
        {
          id: "test5",
          title: "Radiant Results",
          quote: "My skin glows like never before. A truly transformative experience.",
          name: "Nadia S.",
          role: "Wellness Influencer",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ba20kwxdVxoN9uL8M6OXzRyNOR/elegant-portrait-of-a-satisfied-customer-1774712673163-6f02f813.png?_wi=2",
        },
      ]}
      title="The PAMKI Experience"
      description="Trusted by skincare enthusiasts who value quality over compromise."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "Our Lab",
              href: "#about",
            },
            {
              label: "Our Science",
              href: "#features",
            },
            {
              label: "Sustainability",
              href: "#",
            },
          ],
        },
        {
          title: "Shop",
          items: [
            {
              label: "All Oils",
              href: "#products",
            },
            {
              label: "Best Sellers",
              href: "#products",
            },
            {
              label: "Gift Sets",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact Us",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#",
            },
            {
              label: "Shipping Info",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 PAMKI Botanical Labs. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
