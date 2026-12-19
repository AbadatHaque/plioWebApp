import { useEffect } from "react";

const BASE_URL = "https://abadat.dev";

const ROUTE_SEO = {
  home: {
    title: "Abadat Haque | Frontend Engineer — React, TypeScript & Product SaaS",
    description:
      "Portfolio of Sk Abadat Haque, a Frontend Engineer building scalable product-based AI SaaS platforms at Sembark Travel Software with React 18, TypeScript, Next.js, and Nx monorepos.",
    path: "/",
  },
  about: {
    title: "About Abadat Haque | Frontend Engineer & Product SaaS Experience",
    description:
      "Learn about Sk Abadat Haque's career across Sembark Travel Software, Coreventum, and Mass Software Solutions, plus MCA at Uttaranchal University and MERN Stack certification from NamasteDev.",
    path: "/about",
  },
  projects: {
    title: "Projects | Abadat Haque — React, Next.js & TypeScript Builds",
    description:
      "Explore shipped frontend and fullstack projects by Abadat Haque including Money Trackify PWA, Ecommerce Shop, Folder Structure System, and interactive web applications.",
    path: "/projects",
  },
  lab: {
    title: "Interactive Engineering Lab | Abadat Haque",
    description:
      "Test live simulations of Abadat Haque's production work: 7.2K-field active-tab DOM optimizer, real-time SSE AI travel itinerary streamer, and client-side JD Role Fit Analyzer.",
    path: "/lab",
  },
  skills: {
    title: "Skills & Tech Stack | Abadat Haque — Frontend Engineer",
    description:
      "Production frontend and full-stack skills: React.js, TypeScript, Next.js, Nx Monorepo, Tailwind CSS, Redux Toolkit, Vitest, Webpack, WebSocket, Server-Sent Events, and Firebase FCM.",
    path: "/skills",
  },
  services: {
    title: "Freelance Frontend Services | Abadat Haque",
    description:
      "High-performance landing pages, full website builds, e-commerce stores, portfolio websites, and website redesign & Core Web Vitals optimization services.",
    path: "/services",
  },
  blog: {
    title: "Blog | Abadat Haque — React, Motion & Modern Web Notes",
    description:
      "Upcoming articles by Sk Abadat Haque on React architecture, frontend performance, design systems, and modern web engineering.",
    path: "/blog",
  },
  contact: {
    title: "Contact Abadat Haque | Hire a React & TypeScript Frontend Engineer",
    description:
      "Get in touch with Sk Abadat Haque for senior frontend engineering roles, product-based SaaS opportunities, or freelance web development projects.",
    path: "/contact",
  },
};

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Dynamically synchronizes document title, canonical URL, Open Graph,
 * and Twitter Card metadata on SPA route transitions.
 */
export function usePageSeo(routeKey) {
  useEffect(() => {
    const seo = ROUTE_SEO[routeKey] || ROUTE_SEO.home;
    const url = `${BASE_URL}${seo.path}`;

    document.title = seo.title;
    upsertMeta('meta[name="title"]', { name: "title", content: seo.title });
    upsertMeta('meta[name="description"]', { name: "description", content: seo.description });
    upsertLink("canonical", url);

    upsertMeta('meta[property="og:title"]', { property: "og:title", content: seo.title });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: seo.description });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: url });

    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: seo.title });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: seo.description });
    upsertMeta('meta[name="twitter:url"]', { name: "twitter:url", content: url });
  }, [routeKey]);
}
