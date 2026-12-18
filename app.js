'use strict';

// All personal history and contribution claims are taken from Swapnil_CV.pdf.
const projects = {
  twowheelr: {
    title: 'CentR · 2WheelR',
    role: 'Software Engineer / Business Solutions Engineer · Oct 2025 – Present',
    summary: 'I work directly with the CEO, ground teams, and stakeholders to understand operational problems and deliver features from requirements to release.',
    highlights: [
      'Built the unit economics module to track purchase, refurbishment, RTO, and insurance costs alongside revenue, gross profit, and contribution margin for each bike.',
      'Built refurbishment workflows end to end: job cards, audio recording, AWS image uploads, and compressed video recording. This work helped improve gross profit by 30%.',
      'Developed an ETL migration system for unlabelled legacy vehicle and KYC documents, with structured record mapping, duplicate checks, and batch completion tracking.',
      'Built subscription validation, organization-level feature access, and usage limits using NestJS, PostgreSQL, TypeORM, Redis, API guards, and middleware.',
      'Designed a tool-calling LLM agent for inventory, sales, and vehicle transfers, replacing workflows that previously took 7–8 clicks.',
      'Co-developed the auction module and React Native dealer app, synchronizing live bids and auction states. Contributed bid validation, organization-specific rules, winner reassignment, payment, and notification flows.',
      'Integrated RTO registration data and built Playwright checks for core business workflows in Bitbucket CI/CD.'
    ]
  },
  perception: {
    title: 'Media intelligence · Perception and Quant',
    role: 'Full Stack Developer · Jan 2024 – Aug 2025',
    summary: 'I built high-volume newspaper processing, distributed data collection, and AI-assisted news workflows, alongside production infrastructure and deployment automation.',
    highlights: [
      'Built an end-to-end application that automatically cropped news articles, uploaded them, and extracted text using OCR. It processed 20,000–25,000 newspaper pages daily and reduced manual effort by 80%.',
      'Built a distributed scraper with Python and WebSockets to collect data from 1,000 newspaper publications, structure it as JSON, and send it to Elasticsearch.',
      'Rebuilt the tagging pipeline with Elasticsearch Percolator queries to match articles against 100,000 company-specific keywords, improving tagging speed by 80%.',
      'Built an AI-assisted news mailing system for Amazon India using FAISS, embeddings, and k-means clustering to group related articles.',
      'Co-developed an Oracle-to-MongoDB migration and moved application infrastructure from AWS to VPS instances, reducing hosting costs by $350.',
      'Co-managed 14 Linux servers with firewalld, iptables, and WireGuard, and automated frontend and backend deployments using Bitbucket Pipelines.'
    ]
  },
  bluetick: {
    title: 'BluetickPDF & InterviewGPT',
    role: 'Full Stack Developer · Bluetick Consultants · Oct 2023 – Jan 2024',
    summary: 'I developed and launched React frontends for BluetickPDF and InterviewGPT, with a focus on responsive AI product experiences.',
    highlights: [
      'Developed frontend experiences for AI products including BluetickPDF and InterviewGPT using React.',
      'Made BluetickPDF fully responsive across mobile and tablet devices.',
      'Contributed to the successful launch of BluetickPDF and InterviewGPT.',
      'Collaborated on Python side projects and delivered customized automation scripts for client requirements.',
      'Worked with React, Redux, Python, Flask, MySQL, and AWS EC2.'
    ],
    links: [{ label: 'Bluetick website ↗', href: 'https://www.bluetickconsultants.com/' }]
  },
  unico: {
    title: 'Business applications · Unico Global',
    role: 'Full Stack Developer Intern · May 2022 – Oct 2022',
    summary: 'I helped build and deploy CRM and business applications, and developed incident reporting and alerting features for Android.',
    highlights: [
      'Built CRM features and business applications with React, Next.js, Node.js, MySQL, and MongoDB.',
      'Deployed applications on DigitalOcean and AWS EC2, including domain and CDN setup.',
      'Developed incident reporting and alerting features for the Hawkins Android app, including an escalation matrix, and published the app to Google Play.'
    ]
  }
};

const themeButton = document.querySelector('.theme-toggle');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === 'dark';
  themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#111a22' : '#f6f5f0';
}
let savedTheme;
try { savedTheme = localStorage.getItem('swapnil-theme'); } catch { /* Storage may be disabled. */ }
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('swapnil-theme', theme); } catch { /* Theme still works without storage. */ }
});
document.querySelector('#year').textContent = new Date().getFullYear();

const filterButtons = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.project-card')];
for (const button of filterButtons) {
  button.addEventListener('click', () => {
    for (const item of filterButtons) item.setAttribute('aria-pressed', String(item === button));
    let count = 0;
    for (const card of cards) {
      card.hidden = button.dataset.filter !== 'all' && !card.dataset.categories.split(' ').includes(button.dataset.filter);
      if (!card.hidden) count++;
    }
    document.querySelector('#filter-status').textContent = `${count} projects shown.`;
  });
}

const sectionLinks = [...document.querySelectorAll('[data-section-link]')];
const sections = [...document.querySelectorAll('main > section')];
let scrollPending = false;
function updateSection() {
  const marker = Math.max(120, window.innerHeight * .3);
  let current = 'overview';
  for (const section of sections) if (section.getBoundingClientRect().top <= marker) current = section.id;
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = 'contact';
  for (const link of sectionLinks) {
    if (link.dataset.sectionLink === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  scrollPending = false;
}
window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateSection); } }, { passive: true });
window.addEventListener('resize', updateSection);
window.addEventListener('load', updateSection);
updateSection();

const dialog = document.querySelector('#project-dialog');
const imageDialog = document.querySelector('#image-dialog');
let projectOpener;
let imageOpener;
let imageProject;
let imageIndex = 0;
const imagesFor = id => window.projectMedia?.[id] ?? [];

function openProject(id, trigger) {
  const project = projects[id];
  if (!project) return;
  projectOpener = trigger;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-role').textContent = project.role;
  document.querySelector('#dialog-summary').textContent = project.summary;
  const highlights = project.highlights.map(text => {
    const li = document.createElement('li'); li.textContent = text; return li;
  });
  document.querySelector('#dialog-highlights').replaceChildren(...highlights);
  const links = (project.links ?? []).map(item => {
    const link = document.createElement('a');
    link.href = item.href; link.textContent = item.label; link.className = 'text-link';
    link.target = '_blank'; link.rel = 'noopener noreferrer'; return link;
  });
  document.querySelector('#dialog-links').replaceChildren(...links);
  const media = document.querySelector('#dialog-media');
  media.replaceChildren();
  if (imagesFor(id).length) {
    const heading = document.createElement('h3'); heading.className = 'media-heading'; heading.textContent = 'PRODUCT SCREENS'; media.append(heading);
    imagesFor(id).forEach((item, index) => {
      const figure = document.createElement('figure'); figure.className = 'media-item';
      const button = document.createElement('button'); button.type = 'button'; button.setAttribute('aria-label', `Enlarge ${item.alt}`);
      const image = document.createElement('img'); image.src = item.src; image.alt = item.alt; image.loading = 'lazy';
      button.append(image); button.addEventListener('click', () => openImage(id, index, button));
      const caption = document.createElement('figcaption'); caption.textContent = item.caption;
      figure.append(button, caption); media.append(figure);
    });
  }
  dialog.showModal(); dialog.scrollTop = 0; dialog.querySelector('.dialog-close').focus();
}
function renderImage() {
  const images = imagesFor(imageProject);
  const item = images[imageIndex];
  const image = document.querySelector('#image-dialog-image');
  image.src = item.src; image.alt = item.alt;
  document.querySelector('#image-dialog-description').textContent = item.caption;
  document.querySelector('#image-count').textContent = `${imageIndex + 1} / ${images.length}`;
  document.querySelectorAll('[data-image-previous], [data-image-next]').forEach(button => { button.disabled = images.length < 2; });
}
function openImage(id, index, trigger) {
  if (!imagesFor(id).length) return;
  imageProject = id; imageIndex = index; imageOpener = trigger;
  renderImage(); imageDialog.showModal(); imageDialog.querySelector('.image-dialog-close').focus();
}
function stepImage(step) { const count = imagesFor(imageProject).length; imageIndex = (imageIndex + step + count) % count; renderImage(); }
for (const button of document.querySelectorAll('[data-open-project]')) button.addEventListener('click', () => openProject(button.dataset.openProject, button));
for (const button of document.querySelectorAll('[data-open-project-image]')) button.addEventListener('click', () => openImage(button.dataset.openProjectImage, Number(button.dataset.imageIndex || 0), button));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
imageDialog.querySelector('.image-dialog-close').addEventListener('click', () => imageDialog.close());
document.querySelector('[data-image-previous]').addEventListener('click', () => stepImage(-1));
document.querySelector('[data-image-next]').addEventListener('click', () => stepImage(1));
dialog.addEventListener('close', () => projectOpener?.focus({ preventScroll: true }));
imageDialog.addEventListener('close', () => { document.querySelector('#image-dialog-image').removeAttribute('src'); imageOpener?.focus({ preventScroll: true }); });
// The backdrop is outside the dialog's bounding rectangle; clicks on inner padding stay open.
for (const modal of [dialog, imageDialog]) modal.addEventListener('click', event => {
  if (event.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) modal.close();
});
document.addEventListener('keydown', event => {
  if (!imageDialog.open || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault(); stepImage(event.key === 'ArrowLeft' ? -1 : 1);
});
