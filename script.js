gsap.registerPlugin(ScrollTrigger, Draggable);

// 1. SMOOTH SCROLL (LENIS)
const lenis = new Lenis({ duration: 1.15, smoothWheel: true, infinite: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

document.querySelectorAll('a[href^="#"], #backTop').forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    lenis.scrollTo(el.getAttribute("href") || 0);
  });
});

// 2. MAGNETIC BUTTONS & CUSTOM POINTER
const dot = document.getElementById("cursorDot");
const ring = document.getElementById("cursorRing");
const dotX = gsap.quickTo(dot, "left", { duration: 0.08 }), dotY = gsap.quickTo(dot, "top", { duration: 0.08 });
const ringX = gsap.quickTo(ring, "left", { duration: 0.3 }), ringY = gsap.quickTo(ring, "top", { duration: 0.3 });

window.addEventListener("mousemove", (e) => {
  dotX(e.clientX); dotY(e.clientY);
  ringX(e.clientX); ringY(e.clientY);
});

document.querySelectorAll(".magnetic").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - r.left - r.width / 2) * 0.35,
      y: (e.clientY - r.top - r.height / 2) * 0.35,
      duration: 0.3, ease: "power2.out"
    });
  });
  el.addEventListener("mouseleave", () => {
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
  });
});

// 3. HERO ENTRANCE + DRAGGABLE STICKER + SCROLL PARALLAX
gsap.timeline()
  .from(".reveal-up", { y: 40, opacity: 0, duration: 0.85, stagger: 0.15, ease: "power4.out" })
  .from(".reveal-pop", { scale: 0, rotation: -35, duration: 0.75, ease: "back.out(1.8)" }, "-=0.5")
  .from("#heroCutout", { yPercent: 100, duration: 0.9, ease: "power4.out" }, "-=0.6");

// Make the Pink Guarantee Sticker Draggable & Clickable!
Draggable.create("#guaranteeSticker", {
  type: "x,y",
  bounds: ".hero",
  inertia: true,
  onPress() {
    gsap.to(this.target, { scale: 1.1, rotation: -4, duration: 0.2 });
  },
  onRelease() {
    gsap.to(this.target, { scale: 1, rotation: -11, duration: 0.35, ease: "back.out(1.6)" });
  },
  onClick() {
    gsap.to(this.target, { rotation: "+=360", duration: 0.7, ease: "back.out(1.5)" });
    document.getElementById("stickerSub").textContent = "CODE: HOTEL7000 ✓";
  }
});

// Scroll-Scrubbed Giant 7000 Zoom & Hero Parallax
gsap.to("#heroCutout", {
  scale: 1.35,
  yPercent: -35,
  ease: "none",
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
});

gsap.to("#heroBg", {
  yPercent: 20,
  ease: "none",
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
});

// 4. CONTINUOUS PILL MARQUEE + SCROLL TEXT & IMAGE REVEALS
gsap.to("#pillMarquee", { xPercent: -50, ease: "none", duration: 18, repeat: -1 });

document.querySelectorAll(".bounce-title").forEach((title) => {
  gsap.from(title, {
    y: 60, opacity: 0, rotation: 3, duration: 0.85, ease: "back.out(1.6)",
    scrollTrigger: { trigger: title, start: "top 85%" }
  });
});

document.querySelectorAll(".reveal-scroll").forEach((p) => {
  gsap.from(p, {
    y: 30, opacity: 0, duration: 0.75, ease: "power3.out",
    scrollTrigger: { trigger: p, start: "top 88%" }
  });
});

document.querySelectorAll(".parallax-img").forEach((img) => {
  gsap.to(img, {
    yPercent: 14, ease: "none",
    scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true }
  });
});

// 5. ADAPTIVE HEADER COLOR SWITCHER
const header = document.getElementById("topHeader");
const bookBtn = document.getElementById("headerBookBtn");

[".welcome-section", ".meet-section"].forEach((sec) => {
  ScrollTrigger.create({
    trigger: sec, start: "top 60px", end: "bottom 60px",
    onEnter: () => header.classList.add("dark-mode"),
    onLeave: () => header.classList.remove("dark-mode"),
    onEnterBack: () => header.classList.add("dark-mode"),
    onLeaveBack: () => header.classList.remove("dark-mode")
  });
});

document.querySelectorAll("[data-book-color]").forEach((sec) => {
  ScrollTrigger.create({
    trigger: sec, start: "top 60px", end: "bottom 60px",
    onEnter: () => (bookBtn.style.backgroundColor = sec.dataset.bookColor),
    onEnterBack: () => (bookBtn.style.backgroundColor = sec.dataset.bookColor)
  });
});

// 6. 3D TILT + SWIPE INTERACTIVE ROOM CAROUSEL
const roomsData = [
  {
    name: "URBAN QUAD",
    cap: "1 – 4 people • $185 / night",
    price: "185",
    img: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=85",
    desc: "Spacious loft design with custom bunk mezzanine, king bed below, bold local art murals, and smart climate controls."
  },
  {
    name: "CITY DOUBLE",
    cap: "1 – 2 people • $140 / night",
    price: "140",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",
    desc: "Cozy corner sanctuary featuring panoramic city windows, rain shower, espresso bar, and acoustic soundproofing."
  },
  {
    name: "ROOFTOP SUITE",
    cap: "2 – 4 people • $260 / night",
    price: "260",
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85",
    desc: "Top-floor panoramic suite with private sunset terrace, lounge seating, vinyl record player, and complimentary minibar."
  }
];

let currentRoomIdx = 0;
const roomCard = document.getElementById("roomCardFrame");

function updateRoomCard(dir) {
  currentRoomIdx = (currentRoomIdx + dir + roomsData.length) % roomsData.length;
  const r = roomsData[currentRoomIdx];

  gsap.fromTo("#roomImg", { scale: 1.15, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.55, ease: "power2.out" });
  gsap.fromTo("#roomName", { x: dir * 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.5)" });

  document.getElementById("roomImg").src = r.img;
  document.getElementById("roomName").textContent = r.name;
  document.getElementById("roomCap").textContent = r.cap;
}

document.getElementById("prevRoom").addEventListener("click", () => updateRoomCard(-1));
document.getElementById("nextRoom").addEventListener("click", () => updateRoomCard(1));

// 3D Perspective Tilt + Swipe Gesture on Room Card
let swipeStartX = 0;
roomCard.addEventListener("pointerdown", (e) => (swipeStartX = e.clientX));
roomCard.addEventListener("pointerup", (e) => {
  const diff = e.clientX - swipeStartX;
  if (Math.abs(diff) > 45) updateRoomCard(diff < 0 ? 1 : -1);
});

roomCard.addEventListener("mousemove", (e) => {
  const rect = roomCard.getBoundingClientRect();
  const normX = (e.clientX - rect.left) / rect.width - 0.5;
  const normY = (e.clientY - rect.top) / rect.height - 0.5;
  gsap.to(roomCard, { rotateY: normX * 12, rotateX: -normY * 12, duration: 0.4, ease: "power2.out" });
});
roomCard.addEventListener("mouseleave", () => {
  gsap.to(roomCard, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
});

// 7. INTERACTIVE INK STAMP PUNCH CARD
document.getElementById("stampCard").addEventListener("click", () => {
  gsap.fromTo("#inkStamp",
    { scale: 2.8, opacity: 0, rotation: 25 },
    { scale: 1, opacity: 1, rotation: 12, duration: 0.45, ease: "back.out(2)" }
  );
});

// 8. FULLSCREEN MENU, MODAL & LIVE BOOKING DRAWER
let menuOpen = false;
const menuBtn = document.getElementById("menuToggle");
const toggleMenu = () => {
  menuOpen = !menuOpen;
  menuBtn.classList.toggle("open", menuOpen);
  gsap.to("#fsOverlay", { y: menuOpen ? "0%" : "-100%", duration: 0.65, ease: "expo.inOut" });
  if (menuOpen) {
    gsap.fromTo(".fs-link", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, delay: 0.2 });
  }
};
menuBtn.addEventListener("click", toggleMenu);
document.querySelectorAll(".fs-link").forEach((l) => l.addEventListener("click", () => menuOpen && toggleMenu()));

document.getElementById("langToggle").addEventListener("click", (e) => {
  e.target.textContent = e.target.textContent === "EN" ? "DE" : "EN";
});

document.getElementById("inspectRoomBtn").addEventListener("click", () => {
  const r = roomsData[currentRoomIdx];
  document.getElementById("mTitle").textContent = r.name;
  document.getElementById("mCap").textContent = r.cap;
  document.getElementById("mPrice").textContent = `$${r.price} / night`;
  document.getElementById("mDesc").textContent = r.desc;
  document.getElementById("mImg").src = r.img;
  document.getElementById("roomSelect").value = r.price;
  calcTotal();
  lenis.stop();
  gsap.to("#modalBg", { opacity: 1, pointerEvents: "auto", duration: 0.3 });
});

document.getElementById("closeModal").addEventListener("click", () => {
  gsap.to("#modalBg", { opacity: 0, pointerEvents: "none", duration: 0.25 });
  lenis.start();
});

const roomSelect = document.getElementById("roomSelect");
const nightsInput = document.getElementById("nightsInput");
const calcTotal = () => {
  document.getElementById("totalAmount").textContent = `$${Number(roomSelect.value) * Math.max(1, Number(nightsInput.value))}`;
};
roomSelect.addEventListener("change", calcTotal);
nightsInput.addEventListener("input", calcTotal);

document.querySelectorAll(".open-drawer").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    gsap.to("#modalBg", { opacity: 0, pointerEvents: "none", duration: 0.2 });
    lenis.stop();
    gsap.to("#drawerBg", { opacity: 1, pointerEvents: "auto", duration: 0.3 });
    gsap.to("#drawer", { x: "0%", duration: 0.55, ease: "expo.out" });
  });
});

const closeDrawer = () => {
  gsap.to("#drawerBg", { opacity: 0, pointerEvents: "none", duration: 0.3 });
  gsap.to("#drawer", { x: "100%", duration: 0.45 });
  lenis.start();
};
document.getElementById("closeDrawer").addEventListener("click", closeDrawer);
document.getElementById("drawerBg").addEventListener("click", closeDrawer);

document.getElementById("bookForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("toast").style.display = "block";
});
