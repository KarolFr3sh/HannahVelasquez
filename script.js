/* =========================================================
                        PRELOADER + PAGE TRANSITION
========================================================= */
document.body.classList.add("page-transition");

window.addEventListener("load", () => {
  setTimeout(() => {
    document.body.classList.add("show");
  }, 30);
});

document.querySelectorAll("a[href]").forEach(a => {
  if (a.href.includes(window.location.hostname)) {
    a.addEventListener("click", e => {
      if (a.target !== "_blank") {
        e.preventDefault();
        document.body.classList.remove("show");
        setTimeout(() => {
          window.location = a.href;
        }, 300);
      }
    });
  }
});

window.addEventListener("load", () => {
    setTimeout(() => {
        const preloader = document.getElementById("preloader");
        if (preloader) {
            preloader.style.opacity = "0";
            setTimeout(() => {
                if (preloader && preloader.parentNode) preloader.parentNode.removeChild(preloader);
            }, 600);
        }
    }, 300);
});

/* =========================================================
                        MOBILE MENU
========================================================= */
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.querySelector(".sidebar");
const closeBtn = document.querySelector(".closeBtn");

function openSidebar() {
    sidebar?.classList.add("open");
    document.body.style.overflow = "hidden";
}
function closeSidebar() {
    sidebar?.classList.remove("open");
    document.body.style.overflow = "";
}

menuBtn?.addEventListener("click", openSidebar);
closeBtn?.addEventListener("click", closeSidebar);

window.addEventListener("click", (e) => {
    if (!sidebar) return;
    if (sidebar.classList.contains("open") && !sidebar.contains(e.target) && e.target !== menuBtn) {
        closeSidebar();
    }
});

/* =========================================================
                        THEME TOGGLE
========================================================= */
const themeBtn = document.getElementById("themeToggle");
const themeBtnMobile = document.getElementById("themeToggleMobile");
const fabThemeBtn = document.getElementById("fab-theme");

function applyThemeFromStorage() {
    const saved = localStorage.getItem("theme");
    if (saved === "light") document.body.classList.add("light");
}
applyThemeFromStorage();

function toggleTheme() {
    document.body.classList.toggle("light");
    const now = document.body.classList.contains("light") ? "light" : "dark";
    localStorage.setItem("theme", now);
}

themeBtn?.addEventListener("click", toggleTheme);
themeBtnMobile?.addEventListener("click", toggleTheme);
fabThemeBtn?.addEventListener("click", toggleTheme);

/* =========================================================
                        BACK TO TOP
========================================================= */
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", () => {
    if (!toTop) return;
    toTop.style.display = window.scrollY > 600 ? "block" : "none";
});
toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================================================
                READ PROGRESS BAR
========================================================= */
const progressBar = document.getElementById("readProgress");

window.addEventListener("scroll", () => {
    if (!progressBar) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPos = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    progressBar.style.width = scrollPos + "%";
});

/* =========================================================
                REVEAL ON SCROLL
========================================================= */
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const trigger = window.innerHeight * 0.85;
    revealElements.forEach((el) => {
        if (el.getBoundingClientRect().top < trigger) el.classList.add("active");
    });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* =========================================================
                PARALLAX
========================================================= */
const parallaxEls = document.querySelectorAll(".parallax");

function parallaxHandler() {
    let offsetBase = window.scrollY * 0.4;
    parallaxEls.forEach(el => el.style.backgroundPositionY = offsetBase + "px");
}
window.addEventListener("scroll", parallaxHandler);

/* =========================================================
                LIGHTBOX
========================================================= */
const lightboxOverlay = document.getElementById("lightboxOverlay");

document.addEventListener("click", (e) => {
    const target = e.target;

    if (target && target.tagName === "IMG" && target.closest(".card")) {
        if (!lightboxOverlay) return;

        lightboxOverlay.style.display = "flex";
        lightboxOverlay.innerHTML = "";

        const img = document.createElement("img");
        img.src = target.src;
        img.className = "lightbox-img";

        lightboxOverlay.appendChild(img);
    }
});

lightboxOverlay?.addEventListener("click", () => {
    lightboxOverlay.style.display = "none";
    lightboxOverlay.innerHTML = "";
});

/* =========================================================
                        FAB MENU
========================================================= */
const fab = document.getElementById("fab");
const fabMain = document.getElementById("fab-main");

fabMain?.addEventListener("click", () => {
    fab.classList.toggle("open");
});

// botones dentro del FAB
const fabPDF = document.getElementById("fab-pdf");
const fabReading = document.getElementById("fab-reading");
const fabFocus = document.getElementById("fab-focus");

// Reading mode
fabReading?.addEventListener("click", () => {
    document.body.classList.toggle("reading-mode");
});

// Focus mode
fabFocus?.addEventListener("click", () => {
    document.body.classList.toggle("focus-mode");
});

// PDF
fabPDF?.addEventListener("click", () => {
    generatePDF();
});

/* =========================================================
                        PDF GENERATOR
========================================================= */
async function generatePDF() {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "px", format: "a4" });

    const sections = document.querySelectorAll("section.card");
    let first = true;

    for (let sec of sections) {
        sec.scrollIntoView();
        await new Promise(r => setTimeout(r, 350));

        const canvas = await html2canvas(sec, { scale: 2, backgroundColor: "#ffffff" });
        const img = canvas.toDataURL("image/jpeg");

        const width = pdf.internal.pageSize.getWidth() - 40;
        const ratio = canvas.height / canvas.width;
        const height = width * ratio;

        if (!first) pdf.addPage();
        pdf.addImage(img, "JPEG", 20, 20, width, height);
        first = false;
    }

    pdf.save("Portfolio_2025.pdf");
}

/* =========================================================
        PARTICLE SYSTEM CORE
========================================================= */
let PARTICLE_MODE = "default";
function setParticleMode(mode) {
    PARTICLE_MODE = mode;
    init();
}

const canvas = document.getElementById("particles");
const ctx = canvas ? canvas.getContext("2d") : null;

let particles = [];
const numParticles = 85;
let hue = 0;
let scrollHue = 0;

const mouse = { x: null, y: null, radius: 120 };

function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
window.addEventListener("scroll", () => {
    scrollHue = (window.scrollY / window.innerHeight) * 360;
});
window.addEventListener("mousemove", e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});
window.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
});
window.addEventListener("click", e => {
    for (let i = 0; i < 15; i++) particles.push(new Particle(e.clientX, e.clientY, true));
});

/* =========================================================
                TEXT PARTICLES
========================================================= */
let textPoints = [];

function generateTextParticles(text = "PORTFOLIO") {
    if (!canvas) return;

    const tempCanvas = document.createElement("canvas");
    const tctx = tempCanvas.getContext("2d");

    tempCanvas.width = 900;
    tempCanvas.height = 300;

    tctx.fillStyle = "white";
    tctx.font = "bold 120px Poppins, sans-serif";
    tctx.fillText(text, 50, 180);

    const imgData = tctx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
    textPoints = [];

    for (let y = 0; y < imgData.height; y += 6)
        for (let x = 0; x < imgData.width; x += 6)
            if (imgData.data[(y * imgData.width + x) * 4 + 3] > 150)
                textPoints.push({
                    x: x + (canvas.width - tempCanvas.width) / 2,
                    y: y + 200
                });
}

/* =========================================================
                    PARTICLE CLASS
========================================================= */
class Particle {
    constructor(x, y, explode = false) {
        this.x = x ?? Math.random() * canvas.width;
        this.y = y ?? Math.random() * canvas.height;

        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 1.4;
        this.speedY = (Math.random() - 0.5) * 1.4;

        if (explode) {
            this.speedX *= 5;
            this.speedY *= 5;
            this.size = Math.random() * 3 + 2;
        }

        this.angle = Math.random() * Math.PI * 2;
        this.opacity = 1;
    }

    update() {
        this.angle += 0.002;
        this.x += Math.cos(this.angle) * 0.3 + this.speedX;
        this.y += Math.sin(this.angle) * 0.3 + this.speedY;

        if (PARTICLE_MODE === "text" && textPoints.length)
            if (typeof this.index === "number") {
                let target = textPoints[this.index % textPoints.length];
                this.x += (target.x - this.x) * 0.06;
                this.y += (target.y - this.y) * 0.06;
            }

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        if (mouse.x && mouse.y) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.radius) {
                this.x -= dx / 25;
                this.y -= dy / 25;
            }
        }

        this.opacity -= 0.003;
        if (this.opacity <= 0) this.opacity = Math.random() * 0.5 + 0.5;
    }

    draw() {
        if (!ctx) return;

        const base = document.body.classList.contains("light") ? 0 : 255;
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);

        grad.addColorStop(0, `hsla(${hue + scrollHue}, 90%, 60%, ${this.opacity})`);
        grad.addColorStop(1, `rgba(${base}, ${base}, ${base}, ${this.opacity * 0.5})`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2.8, 0, Math.PI * 2);
        ctx.fill();
    }
}

/* =========================================================
                CONNECT PARTICLES
========================================================= */
function connectParticles() {
    if (!ctx) return;
    let max = 160;

    for (let a = 0; a < particles.length; a++)
        for (let b = a + 1; b < particles.length; b++) {
            let dx = particles[a].x - particles[b].x;
            let dy = particles[a].y - particles[b].y;
            let dist = dx * dx + dy * dy;

            if (dist < max * max) {
                ctx.strokeStyle = `hsla(${hue + scrollHue}, 80%, 70%, 0.25)`;
                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
            }
        }
}

/* =========================================================
                INIT + ANIMATION
========================================================= */
function init() {
    if (!canvas) return;
    particles = [];

    if (PARTICLE_MODE === "text") generateTextParticles("PORTFOLIO");

    for (let i = 0; i < numParticles; i++) {
        let p = new Particle();
        p.index = i;
        particles.push(p);
    }
}

function animate() {
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hue += 0.2;

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    connectParticles();
    requestAnimationFrame(animate);
}

init();
animate();

/* =========================================================
                IMAGE TILT EFFECT
========================================================= */
document.querySelectorAll(".img").forEach(img => {
  img.classList.add("tilt");

  img.addEventListener("mousemove", e => {
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;
    img.style.transform = `rotateY(${x/30}deg) rotateX(${-y/30}deg) scale(1.03)`;
  });

  img.addEventListener("mouseleave", () => {
    img.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  });
});

/* =========================================================
                SMART FOOTER
========================================================= */
let lastScroll = 0;
const footer = document.querySelector(".footer");

window.addEventListener("scroll", () => {
  const current = window.scrollY;
  if (current > lastScroll) footer.classList.add("hidden");
  else footer.classList.remove("hidden");
  lastScroll = current;
});
