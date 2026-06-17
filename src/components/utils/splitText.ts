import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Custom SplitText replacement (no gsap-trial needed)
function splitIntoChars(el: HTMLElement): HTMLElement[] {
  const text = el.textContent || "";
  el.textContent = "";
  return text.split("").map((char) => {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char;
    span.style.display = "inline-block";
    el.appendChild(span);
    return span;
  });
}

function splitIntoWords(el: HTMLElement): HTMLElement[] {
  const text = el.textContent || "";
  el.textContent = "";
  return text.split(" ").map((word, i, arr) => {
    const span = document.createElement("span");
    span.textContent = i < arr.length - 1 ? word + " " : word;
    span.style.display = "inline-block";
    el.appendChild(span);
    return span;
  });
}

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  _splitSpans?: HTMLElement[];
  _originalText?: string;
}

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (window.innerWidth < 900) return;

  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");
    if (para.anim) {
      para.anim.progress(1).kill();
    }
    if (para._originalText === undefined) {
      para._originalText = para.textContent || "";
    } else {
      para.textContent = para._originalText;
    }
    const words = splitIntoWords(para);
    para.anim = gsap.fromTo(
      words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.02,
      }
    );
  });

  titles.forEach((title: ParaElement) => {
    if (title.anim) {
      title.anim.progress(1).kill();
    }
    if (title._originalText === undefined) {
      title._originalText = title.textContent || "";
    } else {
      title.textContent = title._originalText;
    }
    const chars = splitIntoChars(title);
    title.anim = gsap.fromTo(
      chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });
}
