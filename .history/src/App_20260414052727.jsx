import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";

const COLORS = {
  emerald: "#022c22",
  gold: "#d4af37",
  offwhite: "#fdfbf7",
  cream: "#f5f0e8",
  darkGold: "#b8962e",
  lightEmerald: "#0a4a38",
};

const NAV_LINKS = ["Services", "Gallery", "Contact"];

const SERVICES = [
  {
    id: 1,
    title: "Decor, Hampers & Floral Designs",
    desc: "Bespoke tablescapes, handcrafted hampers, and lush floral arrangements that transform any space into a breathtaking scene.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
        <circle cx="24" cy="20" r="8" stroke="#d4af37" strokeWidth="1.8" fill="none"/>
        <path d="M16 20 C16 20 12 14 18 10 C18 10 16 16 22 18" stroke="#d4af37" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M32 20 C32 20 36 14 30 10 C30 10 32 16 26 18" stroke="#d4af37" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M24 12 C24 12 24 6 24 4" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M18 36 L30 36 L32 44 L16 44 Z" stroke="#d4af37" strokeWidth="1.5" fill="none"/>
        <path d="M20 36 L20 44 M24 36 L24 44 M28 36 L28 44" stroke="#d4af37" strokeWidth="1" opacity="0.5"/>
        <path d="M14 36 Q24 30 34 36" stroke="#d4af37" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: "Catering & Dining",
    desc: "Curated culinary journeys featuring artisan menus, elegant service, and a dining experience that lingers long after the last bite.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
        <ellipse cx="24" cy="26" rx="14" ry="4" stroke="#d4af37" strokeWidth="1.8"/>
        <path d="M10 26 L10 30 Q10 38 24 38 Q38 38 38 30 L38 26" stroke="#d4af37" strokeWidth="1.5" fill="none"/>
        <path d="M16 18 C16 18 14 12 20 10 C20 10 18 14 22 16" stroke="#d4af37" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M24 14 L24 22" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M32 18 C32 18 34 12 28 10 C28 10 30 14 26 16" stroke="#d4af37" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <line x1="8" y1="26" x2="40" y2="26" stroke="#d4af37" strokeWidth="1" opacity="0.4"/>
      </svg>
    ),
  },
  {
    id: 3,
    title: "Event Planning & Coordination",
    desc: "From concept to curtain call, we orchestrate every detail with precision — timelines, vendors, logistics, and seamless execution.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
        <rect x="8" y="12" width="32" height="28" rx="3" stroke="#d4af37" strokeWidth="1.8" fill="none"/>
        <path d="M8 20 L40 20" stroke="#d4af37" strokeWidth="1.2" opacity="0.5"/>
        <path d="M17 8 L17 16 M31 8 L31 16" stroke="#d4af37" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M14 28 L20 34 L34 24" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 4,
    title: "MC & DJ Services",
    desc: "Electrifying MCs and world-class DJs who read the room and keep the energy rising — because great events deserve unforgettable soundscapes.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
        <rect x="18" y="6" width="12" height="20" rx="6" stroke="#d4af37" strokeWidth="1.8" fill="none"/>
        <path d="M10 24 C10 24 10 36 24 36 C38 36 38 24 38 24" stroke="#d4af37" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
        <path d="M24 36 L24 42" stroke="#d4af37" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M18 42 L30 42" stroke="#d4af37" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="24" cy="16" r="2" fill="#d4af37" opacity="0.6"/>
      </svg>
    ),
  },
];

const GALLERY_IMAGES = [
  { url: "https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=600&q=80", alt: "Wedding altar minimalist", tall: true },
  { url: "https://images.unsplash.com/photo-1549488344-cbb6c34484ac?w=600&q=80", alt: "Luxury gift hamper", tall: false },
  { url: "https://images.unsplash.com/photo-1561181286-d3f19caab8c5?w=600&q=80", alt: "Floral centerpiece luxury", tall: false },
  { url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80", alt: "Elegant event decor", tall: true },
  { url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80", alt: "Wedding reception luxury", tall: false },
  { url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80", alt: "Event celebration", tall: false },
];

function useScrollReveal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return [ref, inView];
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1, ease: "easeOut" } },
};

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <svg width="28" height="32" viewBox="0 0 28 32" fill="none">
        <path d="M14 2 L26 28 H20 L14 14 L8 28 H2 Z" fill={COLORS.gold} strokeWidth="0"/>
        <path d="M6 22 H22" stroke={COLORS.gold} strokeWidth="1.5" opacity="0.5"/>
      </svg>
      <div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, letterSpacing: "0.12em", color: COLORS.emerald, lineHeight: 1 }}>AMARA</div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "8.5px", letterSpacing: "0.22em", color: COLORS.gold, lineHeight: 1.2, marginTop: "1px" }}>EVENTS</div>
      </div>
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(253,251,247,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? `0.5px solid rgba(212,175,55,0.25)` : "none",
        transition: "all 0.4s ease",
        padding: "0 5vw",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", height: "68px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Logo />
        <div style={{ display: "flex", gap: "36px", alignItems: "center" }}>
          {NAV_LINKS.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'Cormorant Garamond', serif", fontSize: "13px",
                letterSpacing: "0.2em", color: COLORS.emerald,
                textTransform: "uppercase", padding: "4px 0",
                borderBottom: "0.5px solid transparent",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => e.target.style.borderBottomColor = COLORS.gold}
              onMouseLeave={e => e.target.style.borderBottomColor = "transparent"}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            style={{
              background: COLORS.emerald, color: COLORS.offwhite,
              border: "none", cursor: "pointer", padding: "10px 22px",
              fontFamily: "'Cormorant Garamond', serif", fontSize: "12px",
              letterSpacing: "0.18em", textTransform: "uppercase",
            }}
          >
            Book Now
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

function Hero() {
  const words = ["Elevate", "Your", "Moments"];

  return (
    <section style={{
      minHeight: "100vh", background: COLORS.offwhite,
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden", padding: "0 5vw",
    }}>
      {/* Decorative background elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.04, scale: 1 }}
        transition={{ duration: 2 }}
        style={{
          position: "absolute", top: "10%", right: "5%",
          width: "520px", height: "520px", borderRadius: "50%",
          border: `1px solid ${COLORS.gold}`,
          pointerEvents: "none",
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.06, scale: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
        style={{
          position: "absolute", top: "15%", right: "8%",
          width: "360px", height: "360px", borderRadius: "50%",
          border: `1px solid ${COLORS.gold}`,
          pointerEvents: "none",
        }}
      />
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute", left: "5vw", top: "20%", bottom: "20%",
          width: "0.5px", background: `linear-gradient(to bottom, transparent, ${COLORS.gold}44, transparent)`,
          pointerEvents: "none",
          transformOrigin: "top",
        }}
      />

      <div style={{ maxWidth: "900px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ duration: 1.2, delay: 0.2 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(10px, 1.5vw, 13px)",
            color: COLORS.gold, letterSpacing: "0.3em", textTransform: "uppercase",
            marginBottom: "28px", display: "flex", alignItems: "center", justifyContent: "center", gap: "16px",
          }}
        >
          <span style={{ width: "40px", height: "0.5px", background: COLORS.gold, display: "inline-block" }} />
          Exquisite Occasions. Modern Aesthetics.
          <span style={{ width: "40px", height: "0.5px", background: COLORS.gold, display: "inline-block" }} />
        </motion.div>

        <h1 style={{ margin: 0, lineHeight: 1.05, fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
          {words.map((word, i) => (
            <motion.span
              key={word}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              style={{
                display: "inline-block",
                fontSize: "clamp(52px, 9vw, 108px)",
                color: i === 1 ? COLORS.gold : COLORS.emerald,
                marginRight: "0.25em",
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(16px, 2.2vw, 21px)",
            color: "#4a6658", marginTop: "24px", lineHeight: 1.7, letterSpacing: "0.02em",
          }}
        >
          Discover the Art of Modern Event Design — where every detail<br />tells a story and every moment becomes a memory.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          style={{ marginTop: "48px", display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}
        >
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              background: COLORS.emerald, color: COLORS.offwhite, border: "none",
              padding: "16px 40px", cursor: "pointer",
              fontFamily: "'Cormorant Garamond', serif", fontSize: "13px",
              letterSpacing: "0.2em", textTransform: "uppercase",
              transition: "all 0.3s",
            }}
            onMouseEnter={e => { e.target.style.background = COLORS.lightEmerald; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.target.style.background = COLORS.emerald; e.target.style.transform = "translateY(0)"; }}
          >
            Book a Consultation
          </button>
          <button
            onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              background: "transparent", color: COLORS.emerald,
              border: `1px solid ${COLORS.emerald}`, padding: "16px 40px", cursor: "pointer",
              fontFamily: "'Cormorant Garamond', serif", fontSize: "13px",
              letterSpacing: "0.2em", textTransform: "uppercase",
              transition: "all 0.3s",
            }}
            onMouseEnter={e => { e.target.style.background = COLORS.emerald; e.target.style.color = COLORS.offwhite; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = COLORS.emerald; }}
          >
            Explore Services
          </button>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        style={{
          position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
        }}
      >
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "0.25em", color: COLORS.gold, textTransform: "uppercase" }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          style={{ width: "0.5px", height: "36px", background: `linear-gradient(to bottom, ${COLORS.gold}, transparent)` }}
        />
      </motion.div>
    </section>
  );
}

function ServiceCard({ service, index }) {
  const [ref, inView] = useScrollReveal();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? COLORS.emerald : COLORS.offwhite,
        border: `1px solid ${hovered ? COLORS.emerald : "rgba(212,175,55,0.2)"}`,
        padding: "44px 36px",
        cursor: "default",
        transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <motion.div
        animate={{ opacity: hovered ? 0.06 : 0 }}
        style={{
          position: "absolute", top: "-40px", right: "-40px",
          width: "180px", height: "180px", borderRadius: "50%",
          background: COLORS.gold,
        }}
      />
      <div style={{
        width: "56px", height: "56px", background: hovered ? "rgba(212,175,55,0.1)" : "rgba(2,44,34,0.06)",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: "24px",
        transition: "background 0.4s",
      }}>
        <div style={{ filter: hovered ? "brightness(1.5)" : "none", transition: "filter 0.4s" }}>
          {service.icon}
        </div>
      </div>
      <h3 style={{
        fontFamily: "'Playfair Display', serif", fontWeight: 600,
        fontSize: "19px", color: hovered ? COLORS.offwhite : COLORS.emerald,
        marginBottom: "14px", lineHeight: 1.3,
        transition: "color 0.4s",
      }}>{service.title}</h3>
      <p style={{
        fontFamily: "'Cormorant Garamond', serif", fontSize: "15.5px",
        color: hovered ? "rgba(253,251,247,0.72)" : "#5a7060",
        lineHeight: 1.75, margin: 0,
        transition: "color 0.4s",
      }}>{service.desc}</p>
      <div style={{
        position: "absolute", bottom: "28px", right: "28px",
        opacity: hovered ? 1 : 0, transition: "opacity 0.4s",
      }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M4 10 H16 M10 4 L16 10 L10 16" stroke={COLORS.gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </motion.div>
  );
}

function Services() {
  const [ref, inView] = useScrollReveal();

  return (
    <section id="services" style={{ background: COLORS.cream, padding: "120px 5vw" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} style={{ textAlign: "center", marginBottom: "72px" }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", letterSpacing: "0.3em", color: COLORS.gold, textTransform: "uppercase", marginBottom: "16px" }}>
            — What We Offer —
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(36px, 5vw, 56px)", color: COLORS.emerald, margin: 0, lineHeight: 1.1 }}>
            Our Services
          </h2>
        </motion.div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1px",
          background: "rgba(212,175,55,0.15)",
          border: "1px solid rgba(212,175,55,0.15)",
        }}>
          {SERVICES.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [ref, inView] = useScrollReveal();

  return (
    <section id="gallery" style={{ background: COLORS.offwhite, padding: "120px 5vw" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} style={{ textAlign: "center", marginBottom: "72px" }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", letterSpacing: "0.3em", color: COLORS.gold, textTransform: "uppercase", marginBottom: "16px" }}>
            — Portfolio —
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(36px, 5vw, 56px)", color: COLORS.emerald, margin: 0, lineHeight: 1.1 }}>
            Curated Moments
          </h2>
        </motion.div>

        <div style={{
          columns: "3 260px", columnGap: "12px",
        }}>
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              custom={i * 0.08}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
              style={{
                breakInside: "avoid", marginBottom: "12px",
                overflow: "hidden", position: "relative",
              }}
            >
              <img
                src={img.url}
                alt={img.alt}
                style={{
                  width: "100%",
                  height: img.tall ? "380px" : "240px",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.target.style.transform = "scale(1)"}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: `linear-gradient(to top, rgba(2,44,34,0.5) 0%, transparent 50%)`,
                opacity: 0, transition: "opacity 0.4s",
                display: "flex", alignItems: "flex-end", padding: "16px",
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0}
              >
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", letterSpacing: "0.2em", color: COLORS.gold, textTransform: "uppercase" }}>{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, inView] = useScrollReveal();

  return (
    <section id="contact" style={{ background: COLORS.emerald, padding: "100px 5vw" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
        <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", letterSpacing: "0.3em", color: COLORS.gold, textTransform: "uppercase", marginBottom: "20px" }}>
            — Let's Create Together —
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(36px, 5vw, 54px)", color: COLORS.offwhite, margin: "0 0 20px", lineHeight: 1.1 }}>
            Book a Consultation
          </h2>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", color: "rgba(253,251,247,0.65)", lineHeight: 1.7, marginBottom: "52px" }}>
            Ready to elevate your next occasion? Reach out and let us craft an experience that exceeds your every expectation.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center", marginBottom: "52px" }}>
            {[
              { label: "Phone", value: "+234 708 053 6109", icon: "📞", href: "tel:+2347080536109" },
              { label: "WhatsApp", value: "+234 708 053 6109", icon: "💬", href: "https://wa.me/2347080536109" },
            ].map(item => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ scale: 1.02 }}
                style={{
                  display: "flex", alignItems: "center", gap: "14px",
                  background: "rgba(253,251,247,0.06)", border: "0.5px solid rgba(212,175,55,0.3)",
                  padding: "18px 36px", textDecoration: "none",
                  width: "100%", maxWidth: "380px", transition: "all 0.3s",
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = COLORS.gold}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(212,175,55,0.3)"}
              >
                <div style={{ width: "36px", height: "36px", background: "rgba(212,175,55,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}>
                  {item.icon}
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "0.22em", color: COLORS.gold, textTransform: "uppercase" }}>{item.label}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", color: COLORS.offwhite, marginTop: "2px" }}>{item.value}</div>
                </div>
              </motion.a>
            ))}
          </div>

          <div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", letterSpacing: "0.25em", color: "rgba(212,175,55,0.7)", textTransform: "uppercase", marginBottom: "18px" }}>Follow Our Journey</p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
              {[
                { label: "Instagram", href: "#", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
                { label: "Facebook", href: "#", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                { label: "LinkedIn", href: "#", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
              ].map(social => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    width: "44px", height: "44px", background: "rgba(253,251,247,0.06)",
                    border: "0.5px solid rgba(212,175,55,0.25)", display: "flex",
                    alignItems: "center", justifyContent: "center", textDecoration: "none",
                    transition: "border-color 0.3s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = COLORS.gold}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(212,175,55,0.25)"}
                  aria-label={social.label}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={COLORS.gold} xmlns="http://www.w3.org/2000/svg">
                    <path d={social.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#011a15", padding: "32px 5vw", borderTop: `0.5px solid rgba(212,175,55,0.1)` }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
        <Logo />
        <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
          {[
            { text: "+234 708 053 6109", href: "tel:+2347080536109" },
            { text: "WhatsApp Us", href: "https://wa.me/2347080536109" },
          ].map(link => (
            <a key={link.text} href={link.href} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "13px", color: "rgba(253,251,247,0.5)", textDecoration: "none", letterSpacing: "0.05em", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = COLORS.gold}
              onMouseLeave={e => e.target.style.color = "rgba(253,251,247,0.5)"}
            >{link.text}</a>
          ))}
        </div>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", color: "rgba(253,251,247,0.25)", letterSpacing: "0.1em", margin: 0 }}>
          © {new Date().getFullYear()} Amara Events. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default function AmaraEvents() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    document.body.style.margin = "0";
    document.body.style.padding = "0";
  }, []);

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif", background: COLORS.offwhite, overflowX: "hidden" }}>
      <Nav />
      <Hero />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}