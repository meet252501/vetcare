import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import {
  PawPrint, Bell, UserRound, Menu, ArrowUpRight, CirclePlay,
  Stethoscope, Siren, Sparkles, MessagesSquare, CalendarDays, Cookie,
  Smartphone, ShieldCheck, CalendarPlus, ArrowRight, X, Mail,
  LockKeyhole, BadgeCheck, HeartPulse, Star, MessageCircle, Heart,
  Instagram, Facebook, Youtube, CalendarCheck, Pill, MessageCircleHeart,
  Bone, Fish, Cat, CalendarHeart, ArrowDownRight, Video
} from 'lucide-react';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

import { SignInModal } from '../components/SignInModal';
import { useAuth } from '../contexts/AuthContext';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [showSignIn, setShowSignIn] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);
  const showSignInRef = useRef(showSignIn);
  showSignInRef.current = showSignIn;

  // All CTA buttons: if not logged in, open sign-in modal; if logged in, go to booking
  const handleCTA = useCallback(() => {
    if (isAuthenticated) {
      navigate('/app');
    } else {
      setShowSignIn(true);
    }
  }, [isAuthenticated, navigate]);

  /* ── GSAP + Lenis Animation Engine ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      /* ── Lenis smooth scroll ── */
      if (!prefersReducedMotion) {
        const lenis = new Lenis({
          duration: 1.15,
          smoothWheel: true,
          wheelMultiplier: 0.9,
        });
        lenisRef.current = lenis;

        function raf(time: number) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      }

      /* ── Scroll progress bar ── */
      gsap.to('.page-progress span', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          start: 'top top',
          end: 'max',
          scrub: 0.2,
        },
      });

      if (!prefersReducedMotion) {
        /* ── Hero entrance timeline ── */
        const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTimeline
          .from('.hero-copy .eyebrow', { y: 25, opacity: 0, duration: 0.7 })
          .from('.hero-copy h1', { y: 70, opacity: 0, duration: 1 }, '-=.35')
          .from('.hero-copy p, .hero-actions, .hero-meta', { y: 30, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=.55')
          .from('.pet-portrait', { scale: 0.83, rotation: 8, opacity: 0, duration: 1.2 }, '-=1')
          .from('.float-card', { scale: 0.7, y: 25, opacity: 0, duration: 0.7, stagger: 0.15 }, '-=.65');

        /* ── Hero parallax ── */
        gsap.to('.pet-portrait', {
          yPercent: 9,
          rotation: -1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });

        /* ── Floating paw parallax ── */
        gsap.to('.paw-one', {
          y: 160,
          rotation: 70,
          scrollTrigger: { trigger: '.hero', scrub: 1 },
        });

        /* ── Reveal text on scroll ── */
        gsap.utils.toArray<HTMLElement>('.reveal-text').forEach((element) => {
          gsap.from(element, {
            y: 55,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 84%',
            },
          });
        });

        /* ── Reveal cards with alternating rotation ── */
        gsap.utils.toArray<HTMLElement>('.reveal-card').forEach((element, index) => {
          gsap.from(element, {
            y: 55,
            opacity: 0,
            rotation: index % 2 ? 1.5 : -1.5,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
            },
          });
        });

        /* ── Team photo parallax ── */
        gsap.utils.toArray<HTMLElement>('.team-photo img').forEach((image) => {
          gsap.to(image, {
            yPercent: -9,
            ease: 'none',
            scrollTrigger: {
              trigger: image.closest('.team-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });

        /* ── Horizontal scroll reviews ── */
        const reviewTrack = document.querySelector('.review-track');
        if (reviewTrack) {
          gsap.to('.review-track', {
            x: () => -(reviewTrack.scrollWidth - window.innerWidth + 40),
            ease: 'none',
            scrollTrigger: {
              trigger: '.reviews',
              start: 'top top',
              end: () => '+=' + (reviewTrack.scrollWidth * 0.6), // Faster scrolling
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        }

        /* ── CTA dog reveal ── */
        gsap.from('.cta-dog', {
          x: 100,
          y: 90,
          rotation: 8,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cta-card',
            start: 'top 75%',
          },
        });
      }

      /* ── Journey step scroll triggers ── */
      const steps = document.querySelectorAll('.journey-step');
      const journeyImages = document.querySelectorAll('.journey-visual img');

      steps.forEach((step, index) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 52%',
          end: 'bottom 52%',
          onToggle: (self) => {
            if (self.isActive) {
              steps.forEach((item) => item.classList.remove('active'));
              journeyImages.forEach((image) => image.classList.remove('active'));
              step.classList.add('active');
              if (journeyImages[index]) journeyImages[index].classList.add('active');
              setActiveStep(index);
            }
          },
        });
      });

      /* ── Stats counter ── */
      const counters = document.querySelectorAll('.counter');
      counters.forEach((counter) => {
        const targetValue = parseFloat((counter as HTMLElement).dataset.value || "0");
        const state = { value: 0 };

        ScrollTrigger.create({
          trigger: counter,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(state, {
              value: targetValue,
              duration: 2.5,
              ease: 'power3.out',
              onUpdate: () => {
                counter.textContent = Math.round(state.value).toString();
              },
            });
          },
        });
      });

      /* ── Header auto-hide on scroll ── */
      let lastScroll = 0;
      const header = document.querySelector('.site-header') as HTMLElement;

      const onScroll = () => {
        const current = window.scrollY;
        if (header) {
          if (current > lastScroll && current > 300 && !showSignInRef.current) {
            header.style.transform = 'translateY(-120%)';
          } else {
            header.style.transform = 'translateY(0)';
          }
        }
        lastScroll = current;
      };
      window.addEventListener('scroll', onScroll, { passive: true });

      return () => {
        window.removeEventListener('scroll', onScroll);
      };
    }, wrapperRef);

    return () => {
      ctx.revert();
      if (lenisRef.current) lenisRef.current.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []); // Run once on mount — no re-init on state change

  /* ── Escape key handler ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowSignIn(false);
        setNotifOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="landing-page-wrapper" ref={wrapperRef}>
      {/* Scroll progress */}
      <div className="page-progress" aria-hidden="true"><span /></div>
      <div className="noise" aria-hidden="true" />

      {/* ── Header ── */}
      <header className="site-header">
        <nav className="nav-wrap">
          <Link className="brand" to="/" aria-label="Vet Care home">
            <span className="brand-mark"><PawPrint size={18} strokeWidth={1.8} /></span>
            <span>Vet Care</span>
          </Link>

          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#journey">How it works</a>
            <a href="#team">Our vets</a>
            <a href="#plans">Care plans</a>
          </div>

          <div className="nav-actions">
            <button className="icon-button" onClick={() => { setNotifOpen(!notifOpen); setMobileMenuOpen(false); }} aria-label="Notifications" aria-expanded={notifOpen}>
              <Bell size={20} strokeWidth={1.8} />
              <span className="notification-badge">1</span>
            </button>
            <button className="btn btn-primary nav-login" onClick={() => setShowSignIn(true)}>
              <UserRound size={16} strokeWidth={1.8} />
              Log in
            </button>
            <button className="icon-button menu-button" onClick={() => { setMobileMenuOpen(!mobileMenuOpen); setNotifOpen(false); }} aria-label="Menu" aria-expanded={mobileMenuOpen}>
              <Menu size={20} strokeWidth={1.8} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
        <a href="#journey" onClick={() => setMobileMenuOpen(false)}>How it works</a>
        <a href="#team" onClick={() => setMobileMenuOpen(false)}>Our vets</a>
        <a href="#plans" onClick={() => setMobileMenuOpen(false)}>Care plans</a>
        <button className="btn btn-primary" onClick={() => { setMobileMenuOpen(false); setShowSignIn(true); }} style={{ width: '100%', marginTop: 14 }}>Log in to your pet portal</button>
      </div>

      {/* Notification Panel */}
      <aside className={`notification-panel ${notifOpen ? 'active' : ''}`} aria-label="Notifications">
        <div className="panel-head">
          <h3>Pet updates 🐾</h3>
          <button className="text-button" onClick={() => setNotifOpen(false)}>Mark all read</button>
        </div>
        <div className="notice">
          <span className="notice-icon" style={{ background: 'var(--mint-light)' }}><PawPrint size={16} strokeWidth={1.8} color="var(--mint-dark)" /></span>
          <div>
            <strong>Welcome to VetCare!</strong>
            <p>Log in or sign up to manage your pet's health, book appointments, and view their medical history.</p>
            <time>Just now</time>
          </div>
        </div>
      </aside>

      <main>
        {/* ── Hero ── */}
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow hero-eyebrow">Human care for animal family</div>
              <h1 className="reveal-text">
                Better days<br />
                for every <span className="accent-script">paw.</span>
              </h1>
              <p className="hero-description">
                Thoughtful veterinary care without the stress. Book trusted clinicians, manage pet health, and get support whenever your companion needs it.
              </p>
              <div className="hero-actions">
                <button className="animal-btn coral appointment-trigger" onClick={handleCTA}>
                  <CalendarHeart size={20} strokeWidth={1.8} /> Book a visit
                </button>
                <a href="#services" className="animal-btn outline">
                  Explore our care <ArrowDownRight size={20} strokeWidth={1.8} />
                </a>
              </div>
              <div className="trust-row">
                <div className="avatar-stack" aria-label="Happy pet parents">
                  <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=100&q=80" alt="Veterinarian" />
                  <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=100&q=80" alt="Veterinarian" />
                  <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=100&q=80" alt="Veterinarian" />
                </div>
                <div className="trust-copy">
                  <strong><span className="stars">★★★★★</span> 4.9 average</strong>
                  <span>Loved by 12,000+ pet parents</span>
                </div>
              </div>
            </div>

            <div className="hero-visual" aria-label="Happy dog receiving professional care">
              <div className="pet-portrait">
                <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=950&q=88" alt="Happy golden retriever" />
              </div>
              <div className="floating-card card-vet float-element">
                <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80" alt="Dr. Maya" />
                <div>
                  <strong>Dr. Maya is ready</strong>
                  <small>Video consultation · Now</small>
                </div>
              </div>
              <div className="floating-card card-health float-element">
                <div className="bubble-icon"><ShieldCheck size={18} /></div>
                <div>
                  <strong>Health plan active</strong>
                  <small>All vaccinations up to date</small>
                </div>
              </div>
              <div className="orbit-badge float-element">
                <div>
                  <PawPrint size={18} /><br />
                  Fear-free<br />care
                </div>
              </div>
              <PawPrint className="shape shape-paw" size={52} strokeWidth={1} />
              <Bone className="shape shape-bone" size={110} strokeWidth={1} />
            </div>
          </div>

          <div className="scroll-cue">
            <span className="mouse" />
            Scroll for happier tails
          </div>
        </section>

        {/* ── Marquee ── */}
        <div className="trust-marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map(i => (
              <div className="marquee-item" key={i}>
                <span>Fear-free visits</span><span className="marquee-paw">✦</span>
                <span>Same-day appointments</span><span className="marquee-paw">✦</span>
                <span>24/7 vet chat</span><span className="marquee-paw">✦</span>
                <span>Transparent pricing</span><span className="marquee-paw">✦</span>
                <span>Cats, dogs & tiny friends</span><span className="marquee-paw">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Services ── */}
        <section className="section services" id="services">
          <div className="container">
            <div className="section-heading reveal">
              <span className="eyebrow">Care built around them</span>
              <h2>Everything your best friend needs, under one <span className="accent-script">woof.</span></h2>
              <p className="subcopy">From everyday wellness to urgent support, our connected care team keeps every visit calm, clear and personal.</p>
            </div>

            <div className="bento-grid">
              <article className="service-card large reveal-card">
                <div>
                  <div className="service-icon"><Stethoscope size={22} strokeWidth={1.8} /></div>
                  <span className="service-number">01</span>
                </div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <h3>Everyday wellness</h3>
                  <p>Complete checkups, tailored vaccine plans, nutrition guidance and preventative care for a long, joyful life.</p>
                  <button onClick={handleCTA} className="card-link">Plan a checkup <ArrowRight size={16} strokeWidth={1.8} /></button>
                </div>
                <img className="dog-cutout" src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80" alt="" />
              </article>

              <article className="service-card reveal-card">
                <div className="service-icon" style={{ background: 'var(--yellow)' }}><Siren size={22} strokeWidth={1.8} /></div>
                <span className="service-number">02</span>
                <div>
                  <h3>Urgent care</h3>
                  <p>Fast, compassionate help for the moments that cannot wait.</p>
                  <button onClick={handleCTA} className="card-link">Get help <ArrowRight size={16} strokeWidth={1.8} /></button>
                </div>
              </article>

              <article className="service-card coral-card reveal-card">
                <div className="service-icon" style={{ background: 'var(--coral)' }}><Video size={22} strokeWidth={1.8} /></div>
                <span className="service-number">03</span>
                <div>
                  <h3>Video vet</h3>
                  <p>Professional guidance from home, often available in minutes.</p>
                  <button onClick={handleCTA} className="card-link">Talk to a vet <ArrowRight size={16} strokeWidth={1.8} /></button>
                </div>
              </article>

              <article className="service-card wide reveal-card">
                <div className="service-icon"><Sparkles size={22} strokeWidth={1.8} /></div>
                <span className="service-number">04</span>
                <div>
                  <h3>Dental & surgery</h3>
                  <p>Modern diagnostics, gentle dentistry and advanced surgical care with thoughtful recovery support.</p>
                  <button onClick={handleCTA} className="card-link">View treatments <ArrowRight size={16} strokeWidth={1.8} /></button>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ── Journey ── */}
        <section className="section journey" id="journey">
          <div className="container">
            <div className="journey-intro">
              <span className="eyebrow"><span className="eyebrow-dot" /> A better vet experience</span>
              <h2 className="section-title reveal-text">Less stress. More tail wags. <em>Care made simple.</em></h2>
            </div>
            <div className="journey-grid">
              <div className="journey-visual">
                <img className="active" data-image="0" src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=85" alt="Dog looking happy" />
                <img data-image="1" src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=85" alt="Veterinarian caring for a dog" />
                <img data-image="2" src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=900&q=85" alt="Relaxed cat" />
                <img data-image="3" src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=900&q=85" alt="Virtual vet consultation" />
                <div className="visual-tag"><ShieldCheck size={16} strokeWidth={1.8} /><span>Fear Free® certified</span></div>
              </div>
              <div className="journey-steps">
                {[
                  { num: '01', label: 'TELL US ABOUT YOUR BESTIE', title: 'Book in less than two minutes.', desc: 'Choose your clinic, share what is going on, and find a time that fits. No hold music. No complicated forms.', icon: CalendarDays, detail: 'Live appointment availability' },
                  { num: '02', label: 'WALK IN, TAILS UP', title: 'A calm visit built around them.', desc: 'Our spaces use soothing colors, species-specific rooms, cozy blankets, and plenty of positive reinforcement.', icon: Cookie, detail: 'Favorite treats encouraged' },
                  { num: '03', label: 'STAY CONNECTED', title: 'Their whole health story in your pocket.', desc: 'Review records, chat with your care team, refill medication, and keep every appointment in one beautifully simple place.', icon: Smartphone, detail: 'Everything in one pet portal' },
                  { num: '04', label: 'SUPPORT BEYOND THE CLINIC', title: 'Virtual care when you need it.', desc: 'Not sure if it is an emergency? Connect with our veterinary team via video or chat from the comfort of your home.', icon: Video, detail: '24/7 Telehealth Consults' },
                ].map((step, i) => (
                  <article key={i} className={`journey-step ${i === 0 ? 'active' : ''}`} data-step={i}>
                    <span className="step-number">{step.num} · {step.label}</span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                    <span className="step-detail"><step.icon size={14} strokeWidth={1.8} /> {step.detail}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="section stats-section">
          <div className="container">
            <div className="stats-grid">
              {[
                { val: '98', suffix: '%', label: 'of pets leave with happier tails', Icon: PawPrint },
                { val: '12', suffix: 'k+', label: 'pet families cared for', Icon: Heart },
                { val: '24', suffix: '/7', label: 'access to veterinary guidance', Icon: MessageCircle },
                { val: '4.9', suffix: '', label: 'average parent rating', Icon: Star },
              ].map((s, i) => (
                <article key={i} className="stat reveal-card">
                  <div className="stat-value"><span className="counter" data-value={s.val}>0</span>{s.suffix}</div>
                  <div className="stat-label">{s.label}</div>
                  <s.Icon className="stat-paw" size={20} strokeWidth={1.8} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Team ── */}
        <section className="section team" id="team">
          <div className="container">
            <div className="section-head-row">
              <div>
                <span className="eyebrow"><span className="eyebrow-dot" /> Meet your care team</span>
                <h2 className="section-title reveal-text">Brilliant minds. Very warm hearts.</h2>
              </div>
              <p className="section-copy">Highly skilled veterinarians who remember your pet's name—and exactly where they like their scratches.</p>
            </div>
            <div className="team-grid">
              {[
                { name: 'Dr. Maya Chen', spec: 'Wellness & internal medicine · 12 years', badge: 'Dog whisperer 🐶', rating: '★ 4.98 · 1,280 visits', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85' },
                { name: 'Dr. Noah Williams', spec: 'Feline medicine & dentistry · 9 years', badge: 'Cat approved 🐱', rating: '★ 4.96 · 980 visits', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=85' },
                { name: 'Dr. Amara Brooks', spec: 'Urgent care & exotic pets · 10 years', badge: 'Exotics expert 🐰', rating: '★ 4.99 · 1,105 visits', img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=85' },
              ].map((doc, i) => (
                <article key={i} className="team-card reveal-card">
                  <div className="team-photo">
                    <img src={doc.img} alt={doc.name} />
                    <span className="team-badge">{doc.badge}</span>
                  </div>
                  <div className="team-info">
                    <h3>{doc.name}</h3>
                    <p>{doc.spec}</p>
                    <div className="team-meta">
                      <span className="team-rating">{doc.rating}</span>
                      <button className="icon-button appointment-trigger" onClick={handleCTA} aria-label={`Book with ${doc.name}`}><CalendarPlus size={16} strokeWidth={1.8} /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Plans ── */}
        <section className="section plans" id="plans">
          <div className="container">
            <div className="section-head-row">
              <div>
                <span className="eyebrow"><span className="eyebrow-dot" /> Wellness plans</span>
                <h2 className="section-title reveal-text">Big care. Small monthly bite.</h2>
              </div>
            </div>
            <div className="plans-grid">
              {[
                { animal: '🐾', name: 'Essentials', desc: 'The preventative basics for healthy adult pets.', price: 29, features: ['Annual wellness exam', 'Core vaccinations', '24/7 virtual vet chat', '10% off diagnostics'], featured: false },
                { animal: '🐕', name: 'Complete Care', desc: 'Proactive care and everyday support, all year long.', price: 49, features: ['Everything in Essentials', 'Unlimited wellness exams', 'Annual bloodwork panel', '20% off dental cleanings'], featured: true },
                { animal: '🐈', name: 'Golden Years', desc: 'Extra attention for wise whiskers and silver snoots.', price: 69, features: ['Everything in Complete', 'Biannual senior screening', 'Mobility consultation', 'Priority appointments'], featured: false },
              ].map((plan, i) => (
                <article key={i} className={`plan-card ${plan.featured ? 'featured' : ''} reveal-card`}>
                  {plan.featured && <span className="popular-tag">Most pup-ular</span>}
                  <div className="plan-animal">{plan.animal}</div>
                  <h3>{plan.name}</h3>
                  <p>{plan.desc}</p>
                  <div className="price"><sup>$</sup><span className="price-number" data-month={plan.price} data-year={Math.round(plan.price * 12 * 0.85)}>{plan.price}</span><span className="price-period"> / month</span></div>
                  <ul className="plan-list">
                    {plan.features.map((f, j) => <li key={j}><span className="check">✓</span> {f}</li>)}
                  </ul>
                  <button className={`btn ${plan.featured ? '' : 'btn-ghost'} appointment-trigger`} onClick={() => navigate('/pricing')}>Choose {plan.name}</button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Reviews (horizontal scroll) ── */}
        <section className="section reviews">
          <div className="container">
            <span className="eyebrow"><span className="eyebrow-dot" /> Notes from the pack</span>
            <h2 className="section-title reveal-text">Their humans have spoken.</h2>
          </div>
          <div className="review-track">
            {[
              { quote: '"Milo usually trembles at the vet. Here, he walked in, accepted three treats, and tried to follow Dr. Maya home."', name: 'Sofia & Milo', type: 'Golden retriever parent', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
              { quote: '"The app, transparent pricing, kind people—everything feels considered. Even my suspicious cat approves."', name: 'James & Fig', type: 'Rescue cat parent', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
              { quote: '"I messaged a vet at midnight and had an answer in minutes. That reassurance was absolutely priceless."', name: 'Priya & Pepper', type: 'Mini dachshund parent', img: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=100&q=80' },
              { quote: '"No rushed appointment and no mystery bill. Just calm, thoughtful care from people who truly love animals."', name: 'Elena & Bean', type: 'Rabbit parent', img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&q=80' },
            ].map((r, i) => (
              <article key={i} className="review-card">
                <div className="review-stars">★★★★★</div>
                <blockquote>{r.quote}</blockquote>
                <div className="review-user">
                  <img src={r.img} alt="" />
                  <div><strong>{r.name}</strong><span>{r.type}</span></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-card">
              <div className="cta-ring" />
              <div className="cta-content">
                <span className="eyebrow"><span className="eyebrow-dot" /> Their best life starts here</span>
                <h2>Ready for happier vet visits?</h2>
                <p>Book their first appointment today. New patients receive a complimentary welcome kit—and, naturally, premium treats.</p>
                <button className="btn btn-primary appointment-trigger" onClick={handleCTA}>Find an appointment <PawPrint size={16} strokeWidth={1.8} /></button>
              </div>
              <img className="cta-dog" src="https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=900&q=85" alt="A cheerful dog ready for a vet visit" />
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <Link className="brand" to="/">
                <span className="brand-mark"><PawPrint size={18} strokeWidth={1.8} /></span>
                <span>Vet Care</span>
              </Link>
              <p>Modern veterinary medicine with a softer touch, for every paw, claw, feather, and fin.</p>
              <div className="socials">
                <a href="#" aria-label="Instagram"><Instagram size={18} strokeWidth={1.8} /></a>
                <a href="#" aria-label="Facebook"><Facebook size={18} strokeWidth={1.8} /></a>
                <a href="#" aria-label="YouTube"><Youtube size={18} strokeWidth={1.8} /></a>
              </div>
            </div>
            <div>
              <h4>Explore</h4>
              <ul className="footer-links">
                <li><a href="#services">Services</a></li>
                <li><a href="#team">Our veterinarians</a></li>
                <li><a href="#plans">Wellness plans</a></li>
                <li><Link to="/doctors">Locations</Link></li>
                <li><Link to="/intake">Pet resources</Link></li>
              </ul>
            </div>
            <div>
              <h4>Need help?</h4>
              <ul className="footer-links">
                <li><Link to="/consult">Contact us</Link></li>
                <li><Link to="/consult">Emergency guide</Link></li>
                <li><Link to="/intake">FAQs</Link></li>
                <li><button className="text-button" onClick={() => setShowSignIn(true)} style={{ color: 'inherit' }}>Pet portal</button></li>
                <li><a href="tel:+18007387227">1-800-PET-CARE</a></li>
              </ul>
            </div>
            <div className="footer-newsletter">
              <h4>Good news for good pets</h4>
              <p style={{ color: 'rgba(255,255,255,.55)', fontSize: 14, marginBottom: 15 }}>Monthly health tips, stories, and occasional animal memes.</p>
              <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
                <input type="email" required placeholder="Your email address" aria-label="Email" />
                <button type="submit" aria-label="Subscribe"><ArrowRight size={16} strokeWidth={1.8} /></button>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2025 Vet Care. Made with care for animals everywhere.</span>
            <span>Privacy · Terms · Accessibility</span>
          </div>
        </div>
      </footer>


      {/* Render the SignInModal Component */}
      <SignInModal open={showSignIn} onClose={() => setShowSignIn(false)} />

      {/* Toast */}
      <div className="toast" id="toast">
        <BadgeCheck size={18} strokeWidth={1.8} />
        <span id="toastText">Done!</span>
      </div>
    </div>
  );
};

export default Home;
