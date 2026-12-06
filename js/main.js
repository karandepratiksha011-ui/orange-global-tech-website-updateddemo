// Orange Global Tech interactions
document.addEventListener("DOMContentLoaded", () => {
  // Give every detail page its own visual identity based on its URL.
  const pagePath = window.location.pathname.toLowerCase();
  const pageSlug = pagePath.split("/").filter(Boolean).pop()?.replace(/\.html$/, "") || "home";
  document.body.dataset.page = pageSlug;
  if (pagePath.includes("/services/")) document.body.dataset.section = "service-detail";
  else if (pagePath.includes("/industries/")) document.body.dataset.section = "industry-detail";
  else if (pagePath.includes("/insights/")) document.body.dataset.section = "insight-detail";
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    document.querySelectorAll(".nav-dropdown > .nav-link").forEach(link => {
      link.addEventListener("click", event => {
        if (window.matchMedia("(max-width: 760px)").matches) {
          const parent = link.closest(".nav-dropdown");
          if (parent) {
            event.preventDefault();
            parent.classList.toggle("mobile-open");
          }
        }
      });
    });
    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        if (!link.classList.contains("dropdown-trigger") && window.matchMedia("(max-width: 760px)").matches) {
          navigation.classList.remove("open");
          menuButton.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // Subtle scroll reveal
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Industry detail pages: content changes from the industry query parameter.
  const industryRoot = document.getElementById("industry-content");
  if (industryRoot) {
    const industries = {
      healthcare: {
        name:"Healthcare", symbol:"✚", focus:"Connected patient care", kicker:"HEALTHCARE TECHNOLOGY",
        title:"Better connected care, <em>built around people.</em>", intro:"Digital healthcare experiences that help care teams coordinate work, improve access to information and make patient journeys simpler.",
        overview:"Healthcare organizations work across patients, clinicians, administrators and multiple systems. Thoughtful technology can help connect these experiences while keeping reliability, privacy and ease of use at the centre.", extra:"We focus on practical digital tools that support everyday care delivery, reduce repetitive work and help teams access the information they need. Solutions are planned around your workflows and applicable privacy and security requirements.",
        challenges:[["Disconnected systems","Patient, appointment and operational information can be spread across separate tools."],["Time-consuming workflows","Manual administration can take time away from patient-facing work."],["Patient experience","People need clear, convenient ways to access services and understand next steps."]],
        solutions:[["Patient portals & apps","Convenient appointment requests, reminders, forms and patient communication.","▣"],["Clinic & hospital management","Digital workflows for appointments, records, staff and day-to-day operations.","✚"],["Telehealth experiences","Secure virtual-care journeys and tools that help connect patients with care teams.","⌁"],["Data & system integration","Connect relevant systems and create clearer operational reporting.","⌘"]],
        outcomes:["Smoother patient journeys","Better team coordination","Less repetitive administration","More useful operational insight"], outcomeCopy:"Technology should support care teams, not add complexity. We aim for clear workflows, dependable systems and accessible experiences.", banner:"Let’s improve the <em>care experience.</em>"
      },
      education: {
        name:"Education", symbol:"⌂", focus:"Learning without boundaries", kicker:"EDUCATION TECHNOLOGY",
        title:"Create learning experiences <em>that move everyone forward.</em>", intro:"Flexible digital platforms that connect learners, educators and administrators, making learning and academic operations easier to manage.",
        overview:"Education is more than delivering lessons. Institutions need to support learners, enable educators, communicate with families and coordinate academic operations across locations and devices.", extra:"We help shape accessible learning platforms and connected administrative systems that make information easier to reach and everyday academic processes easier to manage.",
        challenges:[["Fragmented learning tools","Learning content, assignments and communication may sit across multiple platforms."],["Administrative workload","Admissions, attendance, fees and academic records can involve repetitive tasks."],["Learner engagement","Students need accessible, intuitive experiences that support different learning needs."]],
        solutions:[["Learning management systems","Organize courses, learning materials, assignments, assessments and progress.","▤"],["Student & campus portals","Bring timetables, attendance, notices, fees and student services together.","⌂"],["Virtual classroom tools","Support remote learning, collaboration and educator-to-learner communication.","▣"],["Analytics & reporting","Turn academic and operational data into useful progress insights.","◫"]],
        outcomes:["More accessible learning","Simplified academic operations","Clearer learner progress","Connected campus experiences"], outcomeCopy:"The right digital foundation can give educators more time to teach and learners a clearer path to participate and progress.", banner:"Let’s shape the <em>future of learning.</em>"
      },
      finance: {
        name:"Finance", symbol:"◫", focus:"Secure financial journeys", kicker:"FINANCIAL TECHNOLOGY",
        title:"Make financial experiences <em>clearer and smarter.</em>", intro:"Secure, connected digital solutions that help financial organizations streamline operations and create convenient customer experiences.",
        overview:"Financial services depend on trust, accuracy and dependable operations. Customers expect simple digital journeys, while teams need reliable processes, useful data and systems that can scale.", extra:"We design and develop software with security, access control, auditability and integration needs considered from the start. Regulatory obligations and risk controls should be defined with the client and relevant specialists.",
        challenges:[["Complex customer journeys","Onboarding and service requests can involve many steps and hand-offs."],["Operational efficiency","Manual reconciliation, reporting and approvals can slow teams down."],["Data visibility & control","Organizations need timely insight alongside appropriate access and traceability."]],
        solutions:[["Digital banking experiences","Customer-facing portals and applications for everyday financial services.","▣"],["Payments & workflow integration","Connect payment journeys, internal tools and business processes.","⇄"],["Finance operations platforms","Support approvals, reconciliation, reporting and process automation.","⌘"],["Data dashboards & insights","Present financial and operational information in useful dashboards.","◫"]],
        outcomes:["Simpler customer journeys","More efficient workflows","Improved data visibility","Security-minded foundations"], outcomeCopy:"We build with a focus on dependable experiences, controlled access and maintainable systems. Security and compliance requirements are addressed throughout delivery.", banner:"Build trust into every <em>digital interaction.</em>"
      },
      manufacturing: {
        name:"Manufacturing", symbol:"⚙", focus:"Smarter connected operations", kicker:"MANUFACTURING TECHNOLOGY",
        title:"Connect your operations. <em>Move production forward.</em>", intro:"Digital tools that help manufacturing teams connect information, monitor operations and make production workflows more visible.",
        overview:"Manufacturing teams coordinate people, equipment, materials, quality and supply chains. When operational information is difficult to access, it becomes harder to respond quickly and keep processes aligned.", extra:"We help connect business applications and operational data, digitize workflows and develop dashboards that give teams a clearer view of what is happening across the operation.",
        challenges:[["Siloed operational data","Production, inventory and order information may be held in separate systems."],["Manual tracking","Paper-based or repetitive processes can make updates slow and inconsistent."],["Limited visibility","Teams need timely information about production, quality and equipment status."]],
        solutions:[["Production management systems","Digitize work orders, production tracking and shop-floor workflows.","⚙"],["Inventory & supply chain tools","Improve visibility of materials, stock movements and order status.","▦"],["Quality management workflows","Record inspections, non-conformances and corrective actions.","✓"],["Operational dashboards","Bring key production and business metrics into clear reports.","◫"]],
        outcomes:["Greater process visibility","Reduced manual tracking","Connected business systems","Better-informed decisions"], outcomeCopy:"Connected information helps teams spot issues earlier, coordinate work and make more informed operational decisions.", banner:"Make every process <em>more connected.</em>"
      },
      "retail-commerce": {
        name:"Retail & Commerce", symbol:"◇", focus:"Customer-first commerce", kicker:"RETAIL & COMMERCE TECHNOLOGY",
        title:"Create shopping experiences <em>customers come back to.</em>", intro:"Connected commerce experiences that help retailers serve customers across digital channels, manage operations and make better use of business data.",
        overview:"Retailers balance customer expectations with product, inventory, order and fulfilment operations. Customers want convenient shopping journeys, while teams need accurate information across channels.", extra:"We build digital experiences and connected systems that support product discovery, transactions, order visibility and operational workflows for evolving retail businesses.",
        challenges:[["Disconnected sales channels","Customer and product information can become inconsistent across online and offline channels."],["Inventory & fulfilment complexity","Teams need clearer stock, order and delivery information."],["Customer expectations","Shoppers expect fast, intuitive and consistent experiences across devices."]],
        solutions:[["E-commerce platforms","Create responsive storefronts, product catalogues and smooth checkout journeys.","◇"],["Retail management systems","Support product, inventory, order and customer operations.","▦"],["Customer engagement tools","Build loyalty, personalization and customer communication experiences.","♡"],["Commerce analytics","Understand sales, product performance and customer behaviour through dashboards.","◫"]],
        outcomes:["Consistent shopping journeys","Clearer inventory visibility","Streamlined order workflows","Useful customer insights"], outcomeCopy:"A connected commerce foundation can help customers shop with confidence and give teams a clearer view of the business.", banner:"Let’s create better <em>commerce experiences.</em>"
      }
    };
    const params = new URLSearchParams(window.location.search);
    const key = params.get("industry") || "healthcare";
    const item = industries[key] || industries.healthcare;
    const plain = item.name + " | Orange Global Tech";
    document.title = plain;
    document.getElementById("industry-kicker").textContent = item.kicker;
    document.getElementById("industry-title").innerHTML = item.title;
    document.getElementById("industry-intro").textContent = item.intro;
    document.getElementById("industry-symbol").textContent = item.symbol;
    document.getElementById("industry-focus").textContent = item.focus;
    document.getElementById("industry-overview-title").innerHTML = `Solutions shaped around <span>${item.name.toLowerCase()}.</span>`;
    document.getElementById("industry-overview-copy").textContent = item.overview;
    document.getElementById("industry-overview-extra").textContent = item.extra;
    document.getElementById("industry-outcomes-copy").textContent = item.outcomeCopy;
    document.getElementById("industry-banner-title").innerHTML = item.banner;
    const contactUrl = `contact.html?interest=${encodeURIComponent(item.name)}`;
    document.getElementById("industry-cta").href = contactUrl;
    document.getElementById("industry-banner-cta").href = contactUrl;
    document.getElementById("industry-challenges-list").innerHTML = item.challenges.map((x,i)=>`<article class="industry-info-card"><span>0${i+1} / CHALLENGE</span><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join("");
    document.getElementById("industry-solutions-list").innerHTML = item.solutions.map(x=>`<article class="industry-solution-card"><span class="industry-solution-icon">${x[2]}</span><div><h3>${x[0]}</h3><p>${x[1]}</p></div></article>`).join("");
    document.getElementById("industry-outcomes-list").innerHTML = item.outcomes.map((x,i)=>`<div class="industry-outcome"><span>↗</span><b>${x}</b></div>`).join("");
  }

  // Contact form: client-side validation and mail app hand-off.
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const interest = params.get("interest");
    const interestSelect = document.getElementById("interest");
    if (interest && interestSelect) {
      const matching = Array.from(interestSelect.options).find(option =>
        option.text.toLowerCase().includes(interest.toLowerCase())
      );
      if (matching) interestSelect.value = matching.value;
    }
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const message = document.getElementById("formMessage");
      if (!contactForm.reportValidity()) return;
      const data = new FormData(contactForm);
      const subject = encodeURIComponent("Project enquiry from " + data.get("name"));
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nCompany: ${data.get("company") || "Not provided"}\nInterested in: ${data.get("interest") || "Not specified"}\n\nProject details:\n${data.get("message")}`
      );
      message.textContent = "Your email app will open with the enquiry details. Send the email there to complete the demo submission.";
      message.className = "form-note success";
      window.location.href = `mailto:hello@orangeglobaltech.com?subject=${subject}&body=${body}`;
    });
  }
});
