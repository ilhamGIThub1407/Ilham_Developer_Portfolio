const portfolioConfig = {
  email: "YOUR_EMAIL@example.com",
  socials: {
    github: "https://github.com/YOUR-USERNAME",
    linkedin: "" 
  },
  projects: {
    pineapple: {
      demo: "https://pineaaple2.netlify.app",
      github: "https://github.com/ilhamGIThub1407/pineapple_laravel.git"  
    },
    vault: {
      demo: "",
      github: "https://github.com/ilhamGIThub1407/Vault_By_Corleone.git"
    },
    voc: {
      demo: "https://voc-global.netlify.app",
      github: "https://github.com/ilhamGIThub1407/VOC_Global.git"
    },
    rihla: {
      demo: "https://rihlakorea.netlify.app",
      github: "https://github.com/ilhamGIThub1407/Rihla_Korea.git"
    }
  }
};

function isRealUrl(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url) &&
    !url.includes("YOUR-") && !url.includes("example.com");
}

document.querySelectorAll("[data-project-links]").forEach((container) => {
  const projectKey = container.dataset.projectLinks;
  const project = portfolioConfig.projects[projectKey] || {};
  const links = [
    ["Live demo", project.demo],
    ["GitHub source", project.github]
  ];
  links.forEach(([label, url]) => {
    if (isRealUrl(url)) {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${label} ↗`;
      container.appendChild(link);
    }
  });
  if (!container.children.length) {
    const pending = document.createElement("span");
    pending.className = "link-pending";
    pending.textContent = "Add project URLs in assets/js/main.js";
    container.appendChild(pending);
  }
});

const emailLink = document.getElementById("emailLink");
if (emailLink && portfolioConfig.email && !portfolioConfig.email.includes("YOUR_")) {
  emailLink.href = `mailto:${portfolioConfig.email}`;
}

const socialLinks = document.getElementById("socialLinks");
if (socialLinks) {
  Object.entries(portfolioConfig.socials).forEach(([label, url]) => {
    if (isRealUrl(url)) {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${label.toUpperCase()} ↗`;
      socialLinks.appendChild(link);
    }
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealElements = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  document.documentElement.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}
