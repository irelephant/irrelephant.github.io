<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- EDIT: page title and description (shown in browser tab and search results) -->
<title>Alex Rivera – Web developer</title>
<meta name="description" content="Portfolio of Alex Rivera, a web developer who builds fast, accessible websites.">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧭</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Instrument+Sans:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body data-page="home">
<header class="topbar">
  <!-- EDIT: your name -->
  <a class="brand" href="index.html">Alex Rivera</a>
  <nav aria-label="Pages"><ul id="menu"></ul><noscript><ul><li><a href="index.html">Home</a></li><li><a href="dialog.html">Dialog</a></li><li><a href="ttrpg.html">TTRPG</a></li><li><a href="poc.html">PoC</a></li></ul></noscript></nav>
</header>
<main class="page">
    <section class="hero">
      <!-- EDIT: your name, role, intro and links -->
      <h1>Alex Rivera</h1>
      <p class="role">Web developer</p>
      <p class="intro">I build fast, accessible websites for small teams and independent businesses.</p>
      <ul class="links">
        <li><a href="https://github.com/your-username">GitHub</a></li>
        <li><a href="https://www.linkedin.com/in/your-username">LinkedIn</a></li>
        <li><a href="mailto:you@example.com">Email</a></li>
      </ul>
    </section>

    <section id="about">
      <h2>About</h2>
      <!-- EDIT: two or three short paragraphs about you -->
      <p>I'm a developer based in Lisbon with five years of experience turning rough ideas into reliable websites. I care about performance, clear writing, and interfaces that work for everyone.</p>
      <p>Outside of work I contribute to open-source tools and take long bike rides.</p>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <!-- EDIT: copy/paste a .row block for each project -->
      <article class="row">
        <div class="when">2025</div>
        <div>
          <h3><a href="dialog.html">Dungeon dialogue</a></h3>
          <p>A branching story with timed choices, written in Ink and playable in the browser. The script lives in its own .ink file.</p>
          <p class="tags">Ink, inkjs, JavaScript</p>
        </div>
      </article>
      <article class="row">
        <div class="when">2024</div>
        <div>
          <h3><a href="https://github.com/your-username/project-two">Project Two</a></h3>
          <p>Describe the problem you solved and your role in solving it.</p>
          <p class="tags">Python, Flask, PostgreSQL</p>
        </div>
      </article>
      <article class="row">
        <div class="when">2023</div>
        <div>
          <h3><a href="https://github.com/your-username/project-three">Project Three</a></h3>
          <p>Link to a live demo if you have one. Recruiters click those first.</p>
          <p class="tags">React, TypeScript</p>
        </div>
      </article>
    </section>

    <section id="experience">
      <h2>Experience</h2>
      <!-- EDIT: your roles, newest first -->
      <article class="row">
        <div class="when">2023–now</div>
        <div>
          <h3>Frontend developer, Company Name</h3>
          <p>One or two sentences on what you own and what you've shipped.</p>
        </div>
      </article>
      <article class="row">
        <div class="when">2021–2023</div>
        <div>
          <h3>Junior developer, Previous Company</h3>
          <p>What you learned and built there.</p>
        </div>
      </article>
    </section>

    <section id="contact" class="contact">
      <h2>Contact</h2>
      <p>Open to freelance projects and full-time roles. The quickest way to reach me is email.</p>
      <a href="mailto:you@example.com">you@example.com</a>
      <footer>© 2026 Alex Rivera</footer>
    </section>
  
</main>
<script src="site.js"></script>
</body>
</html>
