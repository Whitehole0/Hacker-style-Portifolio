// Main Application Script
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all components after loading
  initLoadingScreen();
  initThemeToggle();
  initNavigation();
  initTypingEffect();
  initSkillBars();
  initProjectModals();
  initContactForm();
  initTerminalInput();
  initUptimeCounter();
  initKonamiCode();
});

// Loading Screen
function initLoadingScreen() {
  const loadingScreen = document.getElementById("loading-screen");

  // Simulate system boot
  setTimeout(() => {
    loadingScreen.style.opacity = "0";
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 1000);
  }, 3500);
}

// Theme Toggle
function initThemeToggle() {
  const themeToggle = document.getElementById("theme-toggle");
  const icon = themeToggle.querySelector("i");

  // Check for saved theme preference or use preferred color scheme
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme) {
    document.body.className = savedTheme;
  } else if (prefersDark) {
    document.body.className = "dark-mode";
  } else {
    document.body.className = "light-mode";
  }

  // Update icon based on current theme
  updateThemeIcon();

  // Toggle theme on button click
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    document.body.classList.toggle("light-mode");

    // Save preference to localStorage
    const currentTheme = document.body.classList.contains("dark-mode")
      ? "dark-mode"
      : "light-mode";
    localStorage.setItem("theme", currentTheme);

    updateThemeIcon();
  });

  function updateThemeIcon() {
    if (document.body.classList.contains("dark-mode")) {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
    } else {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
    }
  }
}

// Navigation
function initNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".terminal-section");

  // Smooth scrolling for anchor links
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove active class from all links and sections
      navLinks.forEach((navLink) => navLink.classList.remove("active"));
      sections.forEach((section) => section.classList.remove("active"));

      // Add active class to clicked link
      this.classList.add("active");

      // Show corresponding section
      const targetId = this.getAttribute("href").substring(1);
      document.getElementById(targetId).classList.add("active");

      // Scroll to section
      document.getElementById(targetId).scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  // Highlight current section on scroll
  window.addEventListener("scroll", function () {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });
}

// Typing Effect
function initTypingEffect() {
  const typedTextSpan = document.querySelector(".typed-text");
  const cursorSpan = document.querySelector(".cursor");

  const textArray = [
    "full-stack developer",
    "cybersecurity enthusiast",
    "open-source contributor",
    "problem solver",
  ];
  const typingDelay = 100;
  const erasingDelay = 50;
  const newTextDelay = 2000;
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      if (!cursorSpan.classList.contains("typing")) {
        cursorSpan.classList.add("typing");
      }
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingDelay);
    } else {
      cursorSpan.classList.remove("typing");
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      if (!cursorSpan.classList.contains("typing")) {
        cursorSpan.classList.add("typing");
      }
      typedTextSpan.textContent = textArray[textArrayIndex].substring(
        0,
        charIndex - 1
      );
      charIndex--;
      setTimeout(erase, erasingDelay);
    } else {
      cursorSpan.classList.remove("typing");
      textArrayIndex++;
      if (textArrayIndex >= textArray.length) {
        textArrayIndex = 0;
      }
      setTimeout(type, typingDelay + 500);
    }
  }

  // Start animation
  if (textArray.length) {
    setTimeout(type, newTextDelay + 250);
  }
}

// Skill Bars Animation
function initSkillBars() {
  const skillBars = document.querySelectorAll(".skill-level");

  skillBars.forEach((bar) => {
    const level = bar.getAttribute("data-level");
    bar.style.width = "0";

    // Animate skill bars when they come into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            bar.style.width = `${level}%`;
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(bar);
  });
}

// Project Modals
function initProjectModals() {
  const projectCards = document.querySelectorAll(".project-card");
  const modal = document.getElementById("project-modal");
  const closeModal = document.querySelector(".close-modal");

  // Project data
  const projects = {
    1: {
      title: "SecureChat",
      description:
        "A secure end-to-end encrypted messaging platform that ensures your conversations remain private. Built with military-grade encryption algorithms and secure WebSocket connections.",
      technologies: ["Node.js", "React", "WebSockets", "AES-256", "JWT"],
      features: [
        "Real-time encrypted messaging",
        "Self-destructing messages",
        "No message history stored on servers",
        "Secure file sharing",
        "Multi-device synchronization",
      ],
      image: "https://source.unsplash.com/random/800x600/?encrypted,chat",
    },
    2: {
      title: "CodeVault",
      description:
        "An encrypted code snippet manager that allows developers to securely store and organize their code snippets with tags and search functionality.",
      technologies: ["Python", "Django", "PostgreSQL", "AES-256", "React"],
      features: [
        "Client-side encryption",
        "Syntax highlighting for 100+ languages",
        "Team collaboration features",
        "CLI interface available",
        "Browser extension for quick access",
      ],
      image: "https://source.unsplash.com/random/800x600/?code,security",
    },
    3: {
      title: "NetScan",
      description:
        "A network vulnerability scanner that helps identify security weaknesses in your network infrastructure with detailed reports and remediation suggestions.",
      technologies: ["Go", "Nmap", "PostgreSQL", "React", "Docker"],
      features: [
        "Automated network scanning",
        "Vulnerability database with 10,000+ signatures",
        "Custom scan profiles",
        "Scheduled scans",
        "Detailed PDF reports",
      ],
      image: "https://source.unsplash.com/random/800x600/?network,security",
    },
    4: {
      title: "TermiLearn",
      description:
        "An interactive terminal-based learning platform that teaches programming concepts through hands-on exercises in a simulated Linux environment.",
      technologies: ["JavaScript", "Node.js", "Express", "MongoDB", "Docker"],
      features: [
        "30+ programming courses",
        "Interactive coding challenges",
        "Progress tracking",
        "Offline mode available",
        "Custom learning paths",
      ],
      image: "https://source.unsplash.com/random/800x600/?terminal,code",
    },
  };

  // Open modal when project card is clicked
  projectCards.forEach((card) => {
    card.addEventListener("click", function () {
      const projectId = this.getAttribute("data-project");
      const project = projects[projectId];

      // Set modal content
      document.getElementById("modal-title").textContent = project.title;
      document.getElementById("modal-description").textContent =
        project.description;

      const technologiesList = document.getElementById("modal-technologies");
      technologiesList.innerHTML = "";
      project.technologies.forEach((tech) => {
        const li = document.createElement("li");
        li.textContent = tech;
        technologiesList.appendChild(li);
      });

      const featuresList = document.getElementById("modal-features");
      featuresList.innerHTML = "";
      project.features.forEach((feature) => {
        const li = document.createElement("li");
        li.textContent = feature;
        featuresList.appendChild(li);
      });

      const modalImage = document.querySelector(".modal-image");
      modalImage.style.backgroundImage = `url(${project.image})`;

      // Show modal
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  // Close modal
  closeModal.addEventListener("click", function () {
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  });

  // Close modal when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });
}

// Contact Form Validation
function initContactForm() {
  const contactForm = document.querySelector(".contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  // Validate name
  nameInput.addEventListener("input", function () {
    const nameValue = this.value.trim();
    const validationMsg = this.nextElementSibling;

    if (nameValue === "") {
      validationMsg.textContent = "> Name is required";
      validationMsg.style.color = "var(--error-color)";
    } else if (nameValue.length < 2) {
      validationMsg.textContent = "> Name must be at least 2 characters";
      validationMsg.style.color = "var(--error-color)";
    } else {
      validationMsg.textContent = "> Valid name";
      validationMsg.style.color = "var(--success-color)";
    }
  });

  // Validate email
  emailInput.addEventListener("input", function () {
    const emailValue = this.value.trim();
    const validationMsg = this.nextElementSibling;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
      validationMsg.textContent = "> Email is required";
      validationMsg.style.color = "var(--error-color)";
    } else if (!emailRegex.test(emailValue)) {
      validationMsg.textContent = "> Please enter a valid email";
      validationMsg.style.color = "var(--error-color)";
    } else {
      validationMsg.textContent = "> Valid email";
      validationMsg.style.color = "var(--success-color)";
    }
  });

  // Validate message
  messageInput.addEventListener("input", function () {
    const messageValue = this.value.trim();
    const validationMsg = this.nextElementSibling;

    if (messageValue === "") {
      validationMsg.textContent = "> Message is required";
      validationMsg.style.color = "var(--error-color)";
    } else if (messageValue.length < 10) {
      validationMsg.textContent = "> Message must be at least 10 characters";
      validationMsg.style.color = "var(--error-color)";
    } else {
      validationMsg.textContent = "> Valid message";
      validationMsg.style.color = "var(--success-color)";
    }
  });

  // Form submission
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validate all fields before submission
    const nameValid = nameInput.value.trim().length >= 2;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      emailInput.value.trim()
    );
    const messageValid = messageInput.value.trim().length >= 10;

    if (nameValid && emailValid && messageValid) {
      // Simulate form submission
      const submitBtn = document.querySelector(".submit-btn");
      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = "Sent!";
        setTimeout(() => {
          submitBtn.textContent = "Send --secure";
          submitBtn.disabled = false;
          contactForm.reset();

          // Clear validation messages
          document.querySelectorAll(".validation-message").forEach((msg) => {
            msg.textContent = "";
          });

          // Show success message in terminal simulator
          const terminalOutput = document.querySelector(".terminal-output");
          const successMsg = document.createElement("p");
          successMsg.textContent =
            "> Message sent successfully! I'll get back to you soon.";
          successMsg.style.color = "var(--success-color)";
          terminalOutput.appendChild(successMsg);
          terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }, 1500);
      }, 1000);
    } else {
      // Highlight invalid fields
      if (!nameValid) {
        nameInput.nextElementSibling.textContent =
          "> Please enter a valid name";
        nameInput.nextElementSibling.style.color = "var(--error-color)";
      }
      if (!emailValid) {
        emailInput.nextElementSibling.textContent =
          "> Please enter a valid email";
        emailInput.nextElementSibling.style.color = "var(--error-color)";
      }
      if (!messageValid) {
        messageInput.nextElementSibling.textContent =
          "> Please enter a valid message";
        messageInput.nextElementSibling.style.color = "var(--error-color)";
      }
    }
  });
}

// Terminal Input Simulator
function initTerminalInput() {
  const terminalInput = document.getElementById("terminal-command");
  const terminalOutput = document.querySelector(".terminal-output");

  terminalInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      const command = this.value.trim();
      this.value = "";

      if (command) {
        // Add user command to output
        const commandLine = document.createElement("p");
        commandLine.innerHTML = `<span class="prompt">></span> ${command}`;
        terminalOutput.appendChild(commandLine);

        // Process command
        processCommand(command.toLowerCase());

        // Scroll to bottom
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }
    }
  });

  function processCommand(command) {
    const responseLine = document.createElement("p");

    switch (command) {
      case "help":
        responseLine.innerHTML = `> Available commands:<br>
                > <span class="command">help</span> - Show this help message<br>
                > <span class="command">about</span> - Learn more about me<br>
                > <span class="command">skills</span> - View my technical skills<br>
                > <span class="command">projects</span> - See my projects<br>
                > <span class="command">contact</span> - Get in touch<br>
                > <span class="command">clear</span> - Clear the terminal`;
        break;
      case "about":
        responseLine.innerHTML =
          '> I\'m a full-stack developer with 7+ years of experience specializing in web security and performance. Type <span class="command">skills</span> to see my technical abilities or <span class="command">projects</span> to view my work.';
        break;
      case "skills":
        responseLine.innerHTML =
          '> My skills include:<br>> Frontend: HTML/CSS, JavaScript, React<br>> Backend: Node.js, Python, SQL<br>> Other: Cybersecurity, Linux, Docker<br>> For details, visit the <span class="command">skills</span> section above.';
        break;
      case "projects":
        responseLine.innerHTML =
          '> My projects include SecureChat, CodeVault, NetScan, and TermiLearn.<br>> Click on any project in the <span class="command">projects</span> section above for details.';
        break;
      case "contact":
        responseLine.innerHTML =
          "> You can contact me via:<br>> Email: dev@hax.io<br>> GitHub: github.com/devhax<br>> Or use the contact form above.";
        break;
      case "clear":
        terminalOutput.innerHTML = "";
        return;
      case "sudo rm -rf /":
        responseLine.innerHTML =
          '> <span style="color:var(--error-color)">WARNING: That command is dangerous! Nice try though.</span>';
        break;
      case "matrix":
        responseLine.innerHTML =
          '> <span style="color:var(--accent-secondary)">There is no spoon...</span>';
        break;
      case "hello":
      case "hi":
        responseLine.innerHTML = "> Hello there! How can I help you today?";
        break;
      default:
        responseLine.innerHTML = `> Command not found: ${command}<br>> Type <span class="command">help</span> for available commands.`;
    }

    terminalOutput.appendChild(responseLine);
  }
}

// Uptime Counter
function initUptimeCounter() {
  const uptimeElement = document.getElementById("uptime");
  let seconds = 0;

  setInterval(() => {
    seconds++;

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    uptimeElement.textContent = `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }, 1000);
}

// Konami Code Easter Egg
function initKonamiCode() {
  const konamiCode = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];
  let konamiIndex = 0;

  document.addEventListener("keydown", function (e) {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++;

      if (konamiIndex === konamiCode.length) {
        activateKonamiMode();
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });

  function activateKonamiMode() {
    document.body.classList.add("konami-mode");

    // Change all accent colors to rainbow
    document.documentElement.style.setProperty("--accent", "#ff0000");
    document.documentElement.style.setProperty("--accent-secondary", "#ff9900");
    document.documentElement.style.setProperty("--accent-tertiary", "#ffff00");

    // Add floating hacker emojis
    const emojis = ["👨‍💻", "💻", "🔐", "🖥️", "⌨️", "🖱️", "🔒", "📟", "📡"];
    for (let i = 0; i < 20; i++) {
      const emoji = document.createElement("div");
      emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      emoji.classList.add("floating-emoji");
      emoji.style.left = `${Math.random() * 100}vw`;
      emoji.style.top = `${Math.random() * 100}vh`;
      emoji.style.fontSize = `${Math.random() * 2 + 1}rem`;
      emoji.style.animationDuration = `${Math.random() * 10 + 5}s`;
      document.body.appendChild(emoji);
    }

    // Play sound (optional - would need an audio file)
    // const audio = new Audio('sound.mp3');
    // audio.play();

    // Show alert
    const terminalOutput = document.querySelector(".terminal-output");
    const easterEggMsg = document.createElement("p");
    easterEggMsg.innerHTML =
      '> <span style="color:#ff00ff">SECRET MODE ACTIVATED!</span> You found the Konami code easter egg!';
    terminalOutput.appendChild(easterEggMsg);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;

    // Reset after 10 seconds
    setTimeout(() => {
      document.body.classList.remove("konami-mode");
      document
        .querySelectorAll(".floating-emoji")
        .forEach((emoji) => emoji.remove());

      // Reset colors
      if (document.body.classList.contains("dark-mode")) {
        document.documentElement.style.setProperty("--accent", "#00ff41");
        document.documentElement.style.setProperty(
          "--accent-secondary",
          "#ff00ff"
        );
        document.documentElement.style.setProperty(
          "--accent-tertiary",
          "#00ffff"
        );
      } else {
        document.documentElement.style.setProperty("--accent", "#333");
        document.documentElement.style.setProperty(
          "--accent-secondary",
          "#666"
        );
        document.documentElement.style.setProperty("--accent-tertiary", "#999");
      }
    }, 10000);
  }
}
