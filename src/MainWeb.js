import "./MainWeb.css";
import { useNavigate } from "react-router-dom";
import { IoMdSearch, IoMdStar } from "react-icons/io";
import { MdLanguage } from "react-icons/md";
import { CiHome, CiStar, CiUser, CiLocationOn, CiMail } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { FaRobot } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { MdOutlineSupportAgent, MdOutlineMovie } from "react-icons/md";
import { IoEarthSharp, IoCallOutline } from "react-icons/io5";
import { AiOutlineSound } from "react-icons/ai";
import { useEffect, useState } from "react";

export default function MainWeb() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem("language");
    return savedLanguage || "ar";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  function goTo(path) {
    navigate(path);
  }

  function toggleLanguage() {
    setLanguage((currentLanguage) => (currentLanguage === "ar" ? "en" : "ar"));
  }

  function handleKeyNavigation(event, path) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      goTo(path);
    }
  }

  const sectionPages = {
    services: "/page/services",
    gallery: "/page/gallery",
    boutique: "/page/boutique",
    magazine: "/page/magazine",
    appointments: "/page/appointments",
    membership: "/page/membership",
    assistant: "/page/assistant",
    download: "/page/download",
    support: "/page/support",
    team: "/page/team",
    reviews: "/page/reviews",
    privacy: "/page/privacy",
    terms: "/page/terms",
    faq: "/page/faq",
    locations: "/page/locations",
    nails: "/page/service-nails",
    skin: "/page/service-skin",
    hair: "/page/service-hair",
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="profile-section">
            <div className="profile-avatar">
              <span className="material-symbols-outlined">
                <CiUser />
              </span>
            </div>
            <div className="profile-info">
              <p className="profile-name">
                {language === "en" ? "Guest" : "ضيف"}
              </p>
              <p className="profile-badge">
                {language === "en" ? "Premium Member" : "عضو متميز"}
              </p>
            </div>
          </div>
          <button onClick={() => goTo("/")} className="btn-login">
            {language === "en" ? "Login" : "تسجيل الدخول"}
          </button>
          <button onClick={() => goTo("/Newuser")} className="btn-signup">
            {language === "en" ? "Sign Up" : "سجل الآن"}
          </button>
        </div>

        <ul className="sidebar-nav">
          <li
            className="nav-item"
            onClick={() => goTo("/MainWeb")}
            onKeyDown={(event) => handleKeyNavigation(event, "/MainWeb")}
            role="button"
            tabIndex={0}
          >
            <span className="material-symbols-outlined">
              <CiHome />
            </span>
            <span className="nav-text">
              {language === "en" ? "Home" : "الرئيسية"}
            </span>
          </li>
          <li
            className="nav-item"
            onClick={() => goTo(sectionPages.appointments)}
            onKeyDown={(event) =>
              handleKeyNavigation(event, sectionPages.appointments)
            }
            role="button"
            tabIndex={0}
          >
            <span className="material-symbols-outlined">
              <SlCalender />
            </span>
            <span className="nav-text">
              {language === "en" ? "Appointments" : "المواعيد"}
            </span>
          </li>
          <li
            className="nav-item"
            onClick={() => goTo(sectionPages.membership)}
            onKeyDown={(event) =>
              handleKeyNavigation(event, sectionPages.membership)
            }
            role="button"
            tabIndex={0}
          >
            <span className="material-symbols-outlined">
              <CiStar />
            </span>
            <span className="nav-text">
              {language === "en" ? "Membership" : "العضوية"}
            </span>
          </li>
          <li
            className="nav-item"
            onClick={() => goTo(sectionPages.assistant)}
            onKeyDown={(event) =>
              handleKeyNavigation(event, sectionPages.assistant)
            }
            role="button"
            tabIndex={0}
          >
            <span className="material-symbols-outlined">
              <FaRobot />
            </span>
            <span className="nav-text">
              {language === "en" ? "AI Assistant" : "المساعد الذكي"}
            </span>
          </li>
        </ul>

        <div className="sidebar-bottom">
          <span
            className="bottom-link"
            onClick={() => goTo(sectionPages.download)}
            onKeyDown={(event) =>
              handleKeyNavigation(event, sectionPages.download)
            }
            role="button"
            tabIndex={0}
          >
            <span className="material-symbols-outlined">
              <FaDownload />
            </span>
            <span className="bottom-text">
              {language === "en" ? "Download App" : "تحميل التطبيق"}
            </span>
          </span>
          <span
            className="bottom-link"
            onClick={() => goTo(sectionPages.support)}
            onKeyDown={(event) =>
              handleKeyNavigation(event, sectionPages.support)
            }
            role="button"
            tabIndex={0}
          >
            <span className="material-symbols-outlined">
              <MdOutlineSupportAgent />
            </span>
            <span className="bottom-text">
              {language === "en" ? "Help & Support" : "المساعدة والدعم"}
            </span>
          </span>
        </div>
      </aside>

      <main className="main-content">
        <div className="announcement-bar">
          {language === "en"
            ? "On the occasion of May: 50% off all nail services for a limited time"
            : "بمناسبة شهر مايو: تخفيض 50% على جميع خدمات الأظافر لفترة محدودة"}
        </div>

        <header className="header">
          <div className="header-container">
            <div className="brand-logo">LUMINA</div>
            <ul className="header-nav">
              <li
                className="nav-link active"
                onClick={() => goTo(sectionPages.services)}
                role="button"
                tabIndex={0}
              >
                {language === "en" ? "Services" : "الخدمات"}
              </li>
              <li
                className="nav-link"
                onClick={() => goTo(sectionPages.gallery)}
                role="button"
                tabIndex={0}
              >
                {language === "en" ? "Gallery" : "المعرض"}
              </li>
              <li
                className="nav-link"
                onClick={() => goTo(sectionPages.boutique)}
                role="button"
                tabIndex={0}
              >
                {language === "en" ? "Boutique" : "البوتيك"}
              </li>
              <li
                className="nav-link"
                onClick={() => goTo(sectionPages.magazine)}
                role="button"
                tabIndex={0}
              >
                {language === "en" ? "Magazine" : "المجلة"}
              </li>
            </ul>
            <div className="header-actions">
              <button onClick={toggleLanguage} className="language-btn">
                <span className="material-symbols-outlined">
                  <MdLanguage />
                </span>
                {language === "ar" ? "English" : "العربية"}
              </button>
              <span
                className="search-icon material-symbols-outlined"
                onClick={() => goTo(sectionPages.gallery)}
                role="button"
                tabIndex={0}
              >
                <IoMdSearch />
              </span>
            </div>
          </div>
        </header>

        <section className="hero-section">
          <div className="hero-background">
            <img
              className="hero-image"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5C8n18hLjXmFlYrCOwHrvUqtFA6fr_JS9s8u0bHLRsEIOfvOl1DsudVYdRz64hUEYTFJTQa0QXG6ZOgyPX-tE_RmR3RPS66cTCsUBqDecnyoYnbQvMy3B4FNmZHzg67UQEH1nf0c3su9KM3rwZgImZts6fCTp3k0frfuEiB--7JYu_2SCzlp-2skKrmtZecGA_Vdvw3ZSworz5fEk85zXSZpHTXWqcY_KsEjN72oGl5FEVJ6YdChCwBxLzK93yPQRXemkUw5TZXY"
              alt="Salon interior"
            />
            <div className="hero-overlay"></div>
          </div>
          <div className="hero-content">
            <h4 className="hero-title">
              {language === "en"
                ? "Where Luxury Meets Serenity"
                : "حيث تلتقي الفخامة بالهدوء"}
            </h4>
            <p className="hero-description">
              {language === "en"
                ? "Discover a world of premium care and beauty in our digital and physical sanctuary."
                : "اكتشفي عالماً من العناية الفائقة والجمال في ملاذنا الرقمي والواقعي."}
            </p>
            <button
              onClick={() => goTo(sectionPages.appointments)}
              className="hero-button"
            >
              {language === "en" ? "Book Now" : "احجزي موعدك الآن"}
            </button>
          </div>
        </section>

        <section className="services-section">
          <div className="section-header">
            <h2 className="section-title">
              {language === "en" ? "Our Selected Services" : "خدماتنا المختارة"}
            </h2>
            <div className="section-divider"></div>
          </div>
          <div className="services-grid">
            <div
              className="service-card"
              onClick={() => goTo(sectionPages.nails)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) =>
                handleKeyNavigation(event, sectionPages.nails)
              }
            >
              <div className="service-image-wrapper">
                <img
                  className="service-image"
                  src="https://arwnews.com/wp-content/uploads/2019/05/301502-%D8%AA%D8%B1%D8%B7%D9%8A%D8%A8-%D8%A7%D9%84%D8%A3%D8%B8%D8%A7%D9%81%D8%B1.png"
                  alt="Nail care"
                />
                <div className="service-label">
                  <span>
                    {language === "en" ? "Nail Care" : "رعاية الأظافر"}
                  </span>
                </div>
              </div>
              <h3 className="service-title">
                {language === "en" ? "Luxury Nail Art" : "فن الأظافر الفاخر"}
              </h3>
              <p className="service-description">
                {language === "en"
                  ? "Specialized sessions for nail care using the finest global products."
                  : "جلسات متخصصة للعناية وتجميل الأظافر باستخدام أرقى المنتجات العالمية."}
              </p>
            </div>

            <div
              className="service-card"
              onClick={() => goTo(sectionPages.skin)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) =>
                handleKeyNavigation(event, sectionPages.skin)
              }
            >
              <div className="service-image-wrapper">
                <img
                  className="service-image"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXRr8e1Hjr2i8fe0fE2pH7huPZqdrl64nUobJkAG9SkDvfr2FknE_-YzyeEndIZ1ySnX1DnZhXE2BRgHF3MlG30DtqB9jn0LJauKnmsEsnGlkmqRR9t-fZhOx3HWL1_VPme34nq9ZR7ZZnR8O062h-wil-RajrHyXtQaoxuSKYuPD-LMQayClgHlrO30U3HZzIWmlSJggBkFLYEn7DuNrenEoA4h9xEgYhhVD_eaY1axr7wsG6JXAeKGjiwbfbBUsMfdCOQVrTRDY"
                  alt="Facial treatment"
                />
                <div className="service-label">
                  <span>
                    {language === "en" ? "Skincare" : "العناية بالبشرة"}
                  </span>
                </div>
              </div>
              <h3 className="service-title">
                {language === "en"
                  ? "Golden Skin Radiance"
                  : "نضارة البشرة الذهبية"}
              </h3>
              <p className="service-description">
                {language === "en"
                  ? "Personalized treatment programs to restore your skin's vitality and natural glow."
                  : "برامج علاجية مخصصة تعيد لبشرتك حيويتها وإشراقها الطبيعي."}
              </p>
            </div>

            <div
              className="service-card"
              onClick={() => goTo(sectionPages.hair)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) =>
                handleKeyNavigation(event, sectionPages.hair)
              }
            >
              <div className="service-image-wrapper">
                <img
                  className="service-image"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxSxKhiua2mBuoSMNX28SvCseha7-gEFxNRutmCPPKqb2Vd2a5JKlRFcNi8Ltn9OduqMatbp0X9dSHxg35vdXXShtWYxdLDeZ2P91Us6OGLK4P5NGBG6-N-yxth7bncgB001JqyVnnZiCUoaj-XHVq23U5OzmUoITar5-8GlO1a40uCwe2fGwggaClHmZoydv7cqL9v6hZbNk0nas6uYUbEp8lkovkdaG3f3hr9QX_jRfyYtGZqL5zCe-o2d-5tI9rXI44U9O726Y"
                  alt="Hair styling"
                />
                <div className="service-label">
                  <span>
                    {language === "en" ? "Hair Styling" : "تصفيف الشعر"}
                  </span>
                </div>
              </div>
              <h3 className="service-title">
                {language === "en"
                  ? "Modern Hair Designs"
                  : "تصاميم الشعر العصرية"}
              </h3>
              <p className="service-description">
                {language === "en"
                  ? "Artistic creations inspired by the latest global fashion trends to highlight your beauty."
                  : "إبداعات فنية تحاكي أحدث صيحات الموضة العالمية لتبرز جمالك."}
              </p>
            </div>
          </div>
        </section>

        <section className="experts-section">
          <div className="experts-container">
            <div className="experts-header">
              <div className="experts-headline">
                <h2 className="experts-title">
                  {language === "en"
                    ? "Elite Beauty Experts"
                    : "نخبة خبيرات الجمال"}
                </h2>
                <p className="experts-subtitle">
                  {language === "en"
                    ? "Our team consists of dedicated international experts to provide an unforgettable beauty experience, focusing on the finest details."
                    : "فريقنا مكون من خبيرات دوليات مكرسات لتقديم تجربة جمالية لا تُنسى، مع التركيز على أدق التفاصيل."}
                </p>
              </div>
              <h3
                className="experts-link"
                onClick={() => goTo(sectionPages.team)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) =>
                  handleKeyNavigation(event, sectionPages.team)
                }
              >
                {language === "en"
                  ? "Meet the Full Team"
                  : "قابلي الفريق بالكامل"}
              </h3>
            </div>

            <div className="experts-list">
              <div className="expert-item">
                <div className="expert-info">
                  <h4 className="expert-name">
                    {language === "en" ? "Laila Ahmed" : "ليلى أحمد"}
                  </h4>
                  <p className="expert-role">
                    {language === "en"
                      ? "Senior Skin Specialist"
                      : "كبيرة أخصائيي البشرة"}
                  </p>
                </div>
                <img
                  className="expert-image"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxYqG5IUKf02iJtDlhd1f4gpSQtWLZuuJbfo96aS3oDQhdxXQN6w2n_pbxSEIUjvQ6aM9QHYvYwyCc7_TlfjEjA_kAXG1USUBmoSi4FdDrWFBkyHPyQRNbBpKTIZ95BtsiYCWPANjPVfKXE9kaOeac3MhKhx3PQ3ynwpAB1KHShmQqSsj54RVWjrqyq-tVYI78Zzd9HO3ZXhqlFBmJFTpm_94Ep4d36MfaGvRwJH0bJHP-C8F9M8APADS7LHaMD_P8lSrMqPE_-D8"
                  alt="ليلى أحمد"
                />
              </div>
              <div className="expert-item">
                <div className="expert-info">
                  <h4 className="expert-name">
                    {language === "en" ? "Sara Mahmoud" : "سارة محمود"}
                  </h4>
                  <p className="expert-role">
                    {language === "en"
                      ? "Hair Styling Artist"
                      : "فنانة تصفيف الشعر"}
                  </p>
                </div>
                <img
                  className="expert-image"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnCaEHnWGOP-YjdzEomon4BShxGRo1Di65JIGnYuCPM67IOh179luqLeVECykmdtVL02tU1E0cYA4xkaUP7GmcCSAzTbQgp6TRcp2IHrz7JKAj5iTCeIfzY_zSZyxRGGI5s5rYzCHLFje-FYJpHZIhV3SLoPHGulNzRhSbOWpufCHKsvG-A_JJF9V1W2FPko4Gm24Ie55_ikWugaQUT6lx6amrhWEqH31jPMDMLcA_EJPB3Fl2rXlB1dHCGOVvhu2WFymTdXpA6wo"
                  alt="سارة محمود"
                />
              </div>
              <div className="expert-item">
                <div className="expert-info">
                  <h4 className="expert-name">
                    {language === "en" ? "Noura Ali" : "نورة علي"}
                  </h4>
                  <p className="expert-role">
                    {language === "en"
                      ? "Nail Care Expert"
                      : "خبيرة تجميل الأظافر"}
                  </p>
                </div>
                <img
                  className="expert-image"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAu7QYJCMXcvjOxPfyqlRjN3L4KdmQPQ4coqH8DKgnLx_C9cCxvrT7DNP4K59nzYA6tnJcsF5N03_gzu0-on2CH2X4REgJSGhoKfi_oepnPJWbEC4UQ-VUort2PfZkWBA6_VdOUAAdjoqhN4V9w0_nk4yAOfN3kEUOIVOY3NeaLwcczPKAvE99jWIadWau6kBi2tlDJTzDRH4q6TFR50kx4KCi5Wd_wIvzqkXGjAUQzYEgvfMvEGVR3x4YTiSN34hFlSHLe1CdnblM"
                  alt="نورة علي"
                />
              </div>
              <div className="expert-item">
                <div className="expert-info">
                  <h4 className="expert-name">
                    {language === "en" ? "Yasmin Hassan" : "ياسمين حسن"}
                  </h4>
                  <p className="expert-role">
                    {language === "en"
                      ? "Holistic Beauty Consultant"
                      : "مستشارة الجمال الشامل"}
                  </p>
                </div>
                <img
                  className="expert-image"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH0ZvydjuuuuO4VZCQgVaMWpOczLudT48qhwiAHNCVq6Ub-54NaNaCrAORAn8M0jK0FjZfIKb0f08SisdcXbseb_Oa_rZIYiMAN6qEngVrz8-7AKxM7KpujdkBHpOp4rcsK3V0UIApuYBHXzNMWczDqXzqFIjo3pFIQGztoHkDeK_8SgGDw44O6HxT5CWe1u3lLi5xiG-fKhUbmPrN-pJxXbUS8jRnQEizqQpdCFO4Qcy9MI2ZxK7JY1QmzVHkQ-N_vg7Ren1XJf4"
                  alt="ياسمين حسن"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials-section">
          <div className="testimonials-container">
            <div className="testimonials-header">
              <h2 className="testimonials-title">
                {language === "en"
                  ? "What Our Clients Say"
                  : "ماذا تقول عميلاتنا"}
              </h2>
            </div>
            <div className="testimonials-scroll">
              <div className="testimonial-card">
                <div className="stars-container">
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                </div>
                <p className="testimonial-text">
                  {language === "en"
                    ? '"An exceptional experience in every sense of the word. The tranquility and professionalism at Lumina Salon make it my favorite place for relaxation and beauty."'
                    : '"تجربة استثنائية بكل معنى الكلمة. الهدوء والاحترافية في صالون لومينا تجعله المكان المفضل لي للاسترخاء والجمال."'}
                </p>
                <div className="client-info">
                  <div className="client-avatar"></div>
                  <div>
                    <h5 className="client-name">
                      {language === "en" ? "Mariam Al-Saeed" : "مريم السعيد"}
                    </h5>
                    <p className="client-meta">
                      {language === "en" ? "Regular Client" : "عميلة دائمة"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="stars-container">
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                </div>
                <p className="testimonial-text">
                  {language === "en"
                    ? '"The best nail service I have ever received. Attention to detail is amazing and the staff is very friendly."'
                    : '"أفضل خدمة أظافر حصلت عليها على الإطلاق. الاهتمام بالتفاصيل مذهل وفريق العمل ودود للغاية."'}
                </p>
                <div className="client-info">
                  <div className="client-avatar"></div>
                  <div>
                    <h5 className="client-name">
                      {language === "en" ? "Hind Al-Qahtani" : "هند القحطاني"}
                    </h5>
                    <p className="client-meta">
                      {language === "en"
                        ? "Client since 2023"
                        : "عميلة منذ ٢٠٢٣"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="stars-container">
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                  <span className="material-symbols-outlined-star-filled">
                    <IoMdStar />
                  </span>
                </div>
                <p className="testimonial-text">
                  {language === "en"
                    ? '"Lumina is not just a salon, it is a complete therapeutic experience. I highly recommend their skincare services."'
                    : '"لومينا ليس مجرد صالون، إنه تجربة علاجية متكاملة. أنصح بشدة بخدمات العناية بالبشرة لديهم."'}
                </p>
                <div className="client-info">
                  <div className="client-avatar"></div>
                  <div>
                    <h5 className="client-name">
                      {language === "en" ? "Reem Al-Fayez" : "ريم الفايز"}
                    </h5>
                    <p className="client-meta">
                      {language === "en" ? "Businesswoman" : "سيدة أعمال"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="footer-container">
            <div className="footer-brand-col">
              <div className="footer-brand">LUMINA</div>
              <p className="footer-description">
                {language === "en"
                  ? "Lumina Beauty Salon is your ideal destination for a luxury and beauty experience in an environment specially designed for your comfort."
                  : "صالون لومينا للتجميل هو وجهتكم المثالية لتجربة الرفاهية والجمال في بيئة مصممة خصيصاً لراحتكم."}
              </p>
            </div>
            <div className="footer-col">
              <h6 className="footer-heading">
                {language === "en" ? "Contact Information" : "معلومات التواصل"}
              </h6>
              <ul className="contact-list">
                <li className="contact-item">
                  <span className="material-symbols-outlined">
                    <CiLocationOn />
                  </span>
                  {language === "en"
                    ? "Tahlia Street, Riyadh, Saudi Arabia"
                    : "شارع التحلية، الرياض، المملكة العربية السعودية"}
                </li>
                <li className="contact-item">
                  <span className="material-symbols-outlined">
                    <IoCallOutline />
                  </span>
                  +966 11 000 0000
                </li>
                <li className="contact-item">
                  <span className="material-symbols-outlined">
                    <CiMail />
                  </span>
                  hello@lumina.sa
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h6 className="footer-heading">
                {language === "en" ? "Help Links" : "روابط المساعدة"}
              </h6>
              <ul className="help-links">
                <li
                  className="help-link"
                  onClick={() => goTo(sectionPages.privacy)}
                  role="button"
                  tabIndex={0}
                >
                  {language === "en" ? "Privacy Policy" : "سياسة الخصوصية"}
                </li>
                <li
                  className="help-link"
                  onClick={() => goTo(sectionPages.terms)}
                  role="button"
                  tabIndex={0}
                >
                  {language === "en" ? "Terms of Service" : "شروط الخدمة"}
                </li>
                <li
                  className="help-link"
                  onClick={() => goTo(sectionPages.faq)}
                  role="button"
                  tabIndex={0}
                >
                  {language === "en" ? "FAQ" : "الأسئلة الشائعة"}
                </li>
                <li
                  className="help-link"
                  onClick={() => goTo(sectionPages.locations)}
                  role="button"
                  tabIndex={0}
                >
                  {language === "en" ? "Our Locations" : "مواقعنا العالمية"}
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h6 className="footer-heading">
                {language === "en" ? "Your Opinion Matters" : "رأيك يهمنا"}
              </h6>
              <button
                className="rate-button"
                onClick={() => goTo(sectionPages.reviews)}
              >
                {language === "en" ? "Rate the Salon" : "تقييم الصالون"}
              </button>
              <div className="social-icons">
                <span
                  className="material-symbols-outlined social-icon"
                  onClick={() => goTo(sectionPages.locations)}
                  role="button"
                  tabIndex={0}
                >
                  <IoEarthSharp />
                </span>
                <span
                  className="material-symbols-outlined social-icon"
                  onClick={() => goTo(sectionPages.assistant)}
                  role="button"
                  tabIndex={0}
                >
                  <AiOutlineSound />
                </span>
                <span
                  className="material-symbols-outlined social-icon"
                  onClick={() => goTo(sectionPages.magazine)}
                  role="button"
                  tabIndex={0}
                >
                  <MdOutlineMovie />
                </span>
              </div>
            </div>
          </div>
          <div className="footer-copyright">
            <p>© 2024 LUMINA BEAUTY SALON. ALL RIGHTS RESERVED.</p>
          </div>
        </footer>
      </main>

      <button className="fab-button">
        <span className="material-symbols-outlined">calendar_add_on</span>
      </button>
    </div>
  );
}
