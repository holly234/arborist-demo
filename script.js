gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion) {
  gsap.set(".reveal", { y: 36, opacity: 0 });

  gsap.to(".hero .reveal", {
    y: 0,
    opacity: 1,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.1,
  });

  document.querySelectorAll("section:not(.hero)").forEach((section) => {
    const items = section.querySelectorAll(".reveal");
    if (!items.length) return;

    gsap.to(items, {
      y: 0,
      opacity: 1,
      duration: 0.85,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: {
        trigger: section,
        start: "top 72%",
      },
    });
  });

  const marqueeTrack = document.querySelector(".marquee-track");
  if (marqueeTrack) {
    marqueeTrack.innerHTML += marqueeTrack.innerHTML;

    gsap.to(".marquee-track", {
      xPercent: -50,
      ease: "none",
      duration: 18,
      repeat: -1,
    });
  }

  gsap.utils.toArray(".work-item img, .method-image img, .machine-card img, .rail-card img").forEach((image) => {
    gsap.fromTo(
      image,
      { scale: 1.12 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: image,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });

  gsap.utils.toArray("[data-count]").forEach((counter) => {
    const target = Number(counter.dataset.count);
    const state = { value: 0 };

    gsap.to(state, {
      value: target,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: counter,
        start: "top 85%",
      },
      onUpdate: () => {
        counter.textContent = Math.round(state.value).toLocaleString();
      },
    });
  });
}

const header = document.querySelector("[data-header]");
let lastScroll = window.scrollY;

window.addEventListener("scroll", () => {
  const current = window.scrollY;
  header.classList.toggle("is-hidden", current > lastScroll && current > 180);
  lastScroll = current;
});

document.querySelectorAll(".work-item").forEach((item) => {
  item.addEventListener("pointermove", (event) => {
    const bounds = item.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 10;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 10;
    item.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });

  item.addEventListener("pointerleave", () => {
    item.style.transform = "translate3d(0, 0, 0)";
  });
});
