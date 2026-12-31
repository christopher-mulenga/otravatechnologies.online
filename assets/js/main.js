/**
* Template Name: EasyFolio
* Template URL: https://bootstrapmade.com/easyfolio-bootstrap-portfolio-template/
* Updated: Feb 21 2025 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }

  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    window.addEventListener('load', toggleScrollTop);
    document.addEventListener('scroll', toggleScrollTop);
  }

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Keep the main navigation consistent across the static pages.
   */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navmenuList = document.querySelector('#navmenu > ul');
  const companyProfilePath = 'assets/Otrava_Technologies_Company_Profile_document.pdf';

  if (navmenuList && currentPage !== 'portfolio.html') {
    const activeClass = (page) => currentPage === page ? ' class="active" aria-current="page"' : '';
    navmenuList.innerHTML = `
      <li><a href="index.html"${activeClass('index.html')}>Home</a></li>
      <li class="dropdown"><a href="about.html"${activeClass('about.html')}>About Us <i class="bi bi-chevron-down toggle-dropdown"></i></a><ul>
        <li><a href="about.html">About Otrava</a></li>
        <li><a href="profile.html">Founder Profile</a></li>
        <li><a href="about.html">Business Credentials</a></li>
      </ul></li>
      <li class="dropdown"><a href="services.html"${activeClass('services.html')}>Services <i class="bi bi-chevron-down toggle-dropdown"></i></a><ul>
        <li><a href="services.html">Creative Design &amp; Branding</a></li>
        <li><a href="services.html">Web Design &amp; Digital Solutions</a></li>
        <li><a href="services.html">IT Support &amp; Technical Services</a></li>
        <li><a href="services.html">Networking &amp; Security Systems</a></li>
        <li><a href="services.html">ICT Training &amp; Education</a></li>
        <li><a href="services.html">Assistive Technology &amp; Accessibility</a></li>
        <li><a href="services.html">Data &amp; Document Solutions</a></li>
        <li><a href="services.html">Business &amp; IT Consulting</a></li>
        <li><a href="services.html">Business Software &amp; Digital Systems</a></li>
      </ul></li>
      <li><a href="portfolio.html"${activeClass('portfolio.html')}>Portfolio</a></li>
      <li><a href="profile.html"${activeClass('profile.html')}>Founder Profile</a></li>
      <li><a href="clients.html"${activeClass('clients.html')}>Partners &amp; Clients</a></li>
      <li><a href="${companyProfilePath}" download>Company Profile</a></li>
      <li><a href="contact.html"${activeClass('contact.html')}>Contact Us</a></li>`;

    navmenuList.querySelectorAll('.toggle-dropdown').forEach(toggle => {
      toggle.addEventListener('click', function(event) {
        if (window.innerWidth < 1200) {
          event.preventDefault();
          event.stopPropagation();
          const parent = this.closest('li');
          parent.classList.toggle('active');
          const submenu = parent.querySelector(':scope > ul');
          if (submenu) submenu.classList.toggle('dropdown-active');
        }
      });
    });

    navmenuList.querySelectorAll('a:not(.toggle-dropdown)').forEach(link => {
      link.addEventListener('click', () => {
        if (document.body.classList.contains('mobile-nav-active')) {
          document.body.classList.remove('mobile-nav-active');
          if (mobileNavToggleBtn) {
            mobileNavToggleBtn.classList.add('bi-list');
            mobileNavToggleBtn.classList.remove('bi-x');
          }
        }
      });
    });
  }

  /**
   * Standardise footer links without pointing visitors to pages that do not exist.
   */
  const footerLinks = [
    ['index.html', 'Home'],
    ['about.html', 'About Us'],
    ['services.html', 'Services'],
    ['portfolio.html', 'Portfolio'],
    ['profile.html', 'Founder Profile'],
    ['clients.html', 'Partners & Clients'],
    [companyProfilePath, 'Company Profile'],
    ['contact.html', 'Contact Us'],
    ['privacy.html', 'Privacy Policy'],
    ['terms.html', 'Terms of Service'],
    ['disclaimer.html', 'Website Disclaimer'],
    ['sitemap.xml', 'Sitemap']
  ];
  document.querySelectorAll(currentPage !== 'portfolio.html' ? '.footer .col-lg-3 ul' : ':not(*)').forEach(footerList => {
    const existingHrefs = new Set(Array.from(footerList.querySelectorAll('a')).map(link => link.getAttribute('href')));
    footerLinks.forEach(([href, label]) => {
      if (!existingHrefs.has(href)) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = href;
        if (href === companyProfilePath) link.download = '';
        link.textContent = label;
        item.appendChild(link);
        footerList.appendChild(item);
      }
    });
  });

  document.querySelectorAll('.footer .col-lg-5 p.mt-3').forEach(tagline => {
    tagline.textContent = 'Innovate. Design. Empower with Technology.';
  });

  /**
   * Shared SEO metadata for the existing public pages.
   */
  const seoByPage = {
    'index.html': {
      title: 'Otrava Technologies | ICT & Digital Solutions in Lusaka',
      description: 'Otrava Technologies provides practical ICT, digital design, web, computer support, networking, training, accessibility, and business technology services in Lusaka, Zambia.'
    },
    'about.html': {
      title: 'About Otrava Technologies | ICT & Digital Solutions in Zambia',
      description: 'Learn about Otrava Technologies, founded by Christopher Mulenga in Lusaka on 3 January 2024 to make practical technology more useful, accessible, and appropriate.'
    },
    'services.html': {
      title: 'ICT Services in Lusaka | Otrava Technologies',
      description: 'Explore Otrava Technologies services for creative design, web development, IT support, networking, ICT training, accessibility, data, consulting, and digital systems.'
    },
    'portfolio.html': {
      title: 'Portfolio | Web, Design & ICT Projects | Otrava Technologies',
      description: 'View genuine Otrava Technologies project assets across web development, graphic design, networking, accessibility, and business technology work.'
    },
    'profile.html': {
      title: 'Christopher Mulenga | Founder of Otrava Technologies',
      description: 'Meet Christopher Mulenga, founder of Otrava Technologies and a technology professional, designer, educator, and accessibility advocate in Lusaka.'
    },
    'clients.html': {
      title: 'Partners & Clients | Otrava Technologies',
      description: 'Learn how Otrava Technologies works with organisations, communities, businesses, and educators on practical technology and digital systems projects.'
    },
    'contact.html': {
      title: 'Contact Otrava Technologies | Request a Quotation',
      description: 'Contact Otrava Technologies in Lusaka for a quotation or enquiry about ICT, web, design, support, networking, training, accessibility, and digital systems.'
    }
  };
  const seo = seoByPage[currentPage] || seoByPage['index.html'];
  const canonicalUrl = `https://otravatechnologies.online/${currentPage === 'index.html' ? '' : currentPage}`;
  document.title = seo.title;

  const upsertMeta = (selector, attributes, content) => {
    let element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement('meta');
      Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };
  upsertMeta('meta[name="description"]', { name: 'description' }, seo.description);
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, seo.title);
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, seo.description);
  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  upsertMeta('meta[property="og:type"]', { property: 'og:type' }, 'website');
  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary');
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, seo.title);
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, seo.description);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  let schema = document.getElementById('ot-seo-schema');
  if (!schema) {
    schema = document.createElement('script');
    schema.id = 'ot-seo-schema';
    schema.type = 'application/ld+json';
    document.head.appendChild(schema);
  }
  schema.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Otrava Technologies',
        url: 'https://otravatechnologies.online/',
        email: 'otrava.it@gmail.com',
        telephone: '+260 779 955 346',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lusaka',
          addressCountry: 'ZM'
        }
      },
      {
        '@type': 'WebSite',
        name: 'Otrava Technologies',
        url: 'https://otravatechnologies.online/'
      },
      {
        '@type': 'WebPage',
        name: seo.title,
        description: seo.description,
        url: canonicalUrl
      }
    ]
  });

})();

/* Shared link clarity and service-page navigation */
(function () {
  const styleId = 'ot-link-accessibility-fixes';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .internal-links .container > p:last-of-type {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px 14px;
        margin-top: 1.25rem;
      }
      .internal-links .container > p:last-of-type a {
        display: inline-flex;
        align-items: center;
        min-height: 42px;
        margin: 0;
        padding: 9px 14px;
        border: 1px solid rgba(255,255,255,.16);
        border-radius: 8px;
        background: #16161E;
        color: #FF8585;
        line-height: 1.4;
        text-decoration: none;
        transition: background .2s ease, border-color .2s ease, color .2s ease;
      }
      .internal-links .container > p:last-of-type a:hover,
      .internal-links .container > p:last-of-type a:focus-visible {
        background: #242432;
        border-color: #FF6F00;
        color: #FFFFFF;
      }
      .portfolio-card {
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      .portfolio-card > .content {
        flex: 1 1 auto;
      }
      .portfolio-card > p {
        margin: auto 25px 25px !important;
        padding-top: 16px;
      }
      .portfolio-card > p a {
        display: inline-flex;
        align-items: center;
        gap: 7px;
      }
      .service-page-back-float {
        position: fixed !important;
        left: 18px !important;
        bottom: 18px !important;
        z-index: 9998 !important;
        display: inline-flex !important;
        align-items: center;
        justify-content: center;
        gap: 9px;
        min-height: 48px;
        padding: 0 16px;
        border: 1px solid rgba(255,255,255,.18);
        border-radius: 999px;
        background: #16161E;
        color: #FFFFFF;
        box-shadow: 0 6px 18px rgba(0,0,0,.28);
        font-size: 14px;
        font-weight: 600;
        line-height: 1;
        text-decoration: none;
        transition: background .2s ease, border-color .2s ease, transform .2s ease;
      }
      .service-page-back-float:hover,
      .service-page-back-float:focus-visible {
        background: #292938;
        border-color: #FF6F00;
        color: #FFFFFF;
        transform: translateY(-2px);
      }
      .service-page-back-float:focus-visible,
      .internal-links a:focus-visible,
      .portfolio-card > p a:focus-visible {
        outline: 3px solid #FF6F00;
        outline-offset: 3px;
      }
      @media (max-width: 767.98px) {
        .service-page-back-float {
          left: 14px !important;
          bottom: 14px !important;
          min-height: 44px;
          padding: 0 13px;
          font-size: 13px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  const isServiceDetailPage = window.location.pathname.split('/').includes('service-pages');
  if (!isServiceDetailPage) return;

  if (!document.querySelector('.service-page-back-float')) {
    const backLink = document.createElement('a');
    backLink.className = 'service-page-back-float';
    backLink.href = '../services.html';
    backLink.setAttribute('aria-label', 'Back to the main Services page');
    backLink.title = 'Back to Services';

    const backIcon = document.createElement('i');
    backIcon.className = 'bi bi-arrow-left';
    backIcon.setAttribute('aria-hidden', 'true');

    const backText = document.createElement('span');
    backText.textContent = 'Back to Services';

    backLink.append(backIcon, backText);
    document.body.appendChild(backLink);
  }

  if (!document.querySelector('a.whatsapp-float')) {
    const whatsappLink = document.createElement('a');
    whatsappLink.className = 'whatsapp-float service-page-whatsapp';
    whatsappLink.href = 'https://wa.me/260779955346';
    whatsappLink.target = '_blank';
    whatsappLink.rel = 'noopener';
    whatsappLink.setAttribute('aria-label', 'Contact Otrava Technologies on WhatsApp');
    whatsappLink.title = 'Chat with Otrava Technologies on WhatsApp';

    const whatsappIcon = document.createElement('i');
    whatsappIcon.className = 'bi bi-whatsapp';
    whatsappIcon.setAttribute('aria-hidden', 'true');

    whatsappLink.appendChild(whatsappIcon);
    document.body.appendChild(whatsappLink);
  }
})();


/* Consistent related-page buttons and service navigation */
(function () {
  function applyNavigation() {
    document.querySelectorAll('.internal-links .container').forEach(function (container) {
      container.querySelectorAll('a[href]').forEach(function (link) {
        link.classList.add('related-page-button');
      });
    });
    if (window.location.pathname.split('/').includes('service-pages')) {
      var back = document.querySelector('.service-page-back-float');
      if (back) {
        var icon = back.querySelector('i');
        if (icon) icon.className = 'bi bi-arrow-right';
      }
    }
    if (document.getElementById('ot-related-navigation-style')) return;
    var style = document.createElement('style');
    style.id = 'ot-related-navigation-style';
    style.textContent = `
      .internal-links .related-page-button {
        display: inline-flex !important;
        align-items: center;
        justify-content: center;
        min-height: 44px;
        padding: 9px 14px !important;
        margin: 5px 8px 5px 0 !important;
        border: 1px solid rgba(255,255,255,.22);
        border-radius: 8px;
        background: #16161E;
        color: #FF8585;
        line-height: 1.4;
        text-decoration: none !important;
        vertical-align: middle;
      }
      .internal-links .related-page-button:hover,
      .internal-links .related-page-button:focus-visible {
        background: #242432;
        border-color: #FF6F00;
        color: #fff;
      }
      .internal-links .related-page-button:focus-visible {
        outline: 3px solid #FF6F00;
        outline-offset: 3px;
      }
      .service-page-back-float {
        left: auto !important;
        right: 18px !important;
        bottom: 84px !important;
      }
      @media (max-width: 767.98px) {
        .service-page-back-float {
          right: 14px !important;
          bottom: 76px !important;
        }
      }
    `;
    document.head.appendChild(style);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyNavigation);
  } else {
    applyNavigation();
  }
})();
