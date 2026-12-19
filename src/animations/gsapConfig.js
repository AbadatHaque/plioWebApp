import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.config({
  ignoreMobileResize: true,
});

export const GSAP_EASE = {
  editorial: "power4.out",
  smooth: "power3.out",
  expo: "expo.out",
  inOut: "power3.inOut",
};

export { gsap, ScrollTrigger };
