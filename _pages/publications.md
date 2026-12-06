---
permalink: /publications/
title: "Selected Publications"
excerpt: "Selected conference and journal papers, workshop papers, and technical reports, with code and presentation materials."
author_profile: true
mathjax: false
legacy_scripts: false
---
{% assign conference_papers = site.data.publications | where: "category", "conference" %}
{% assign workshop_papers = site.data.publications | where: "category", "workshop" %}
{% assign reports = site.data.publications | where: "category", "report" %}
{% assign publication_years = conference_papers | group_by: "year" | sort: "name" | reverse %}

<div class="publication-directory" markdown="0">
  <h1 id="selected-publications">Selected Publications</h1>
  <p class="publication-directory__intro">Selected papers, with code and presentation materials.</p>
  <p class="publication-directory__links"><a href="{{ '/#research' | relative_url }}">← Research topics</a><a href="https://scholar.google.com/citations?user=GVXErr0AAAAJ&amp;hl=en">Google Scholar ↗</a></p>
  <p class="publication-directory__legend"><span>* Equal contribution</span><span>† Team lead</span><span>✉ Corresponding author</span></p>

  <nav class="publication-directory__nav" aria-label="Publication sections">
    {% for year in publication_years %}
      <a href="#publications-{{ year.name }}">{{ year.name }}</a>
    {% endfor %}
    <a href="#workshop-papers">Workshops</a>
    <a href="#technical-reports">Reports</a>
  </nav>

  <section class="publication-directory__section" aria-labelledby="conference-papers">
    <h2 id="conference-papers">Conference &amp; journal papers <span class="publication-directory__section-count">{{ conference_papers | size }}</span></h2>
    {% for year in publication_years %}
    <section class="publication-year" aria-labelledby="publications-{{ year.name }}">
      <h3 id="publications-{{ year.name }}">{{ year.name }}</h3>
      <div class="publication-list">
        {% for publication in year.items %}
          {% include publication-entry.html publication=publication title_level=4 %}
        {% endfor %}
      </div>
    </section>
    {% endfor %}
  </section>

  <section class="publication-directory__section" aria-labelledby="workshop-papers">
    <h2 id="workshop-papers">Workshop papers <span class="publication-directory__section-count">{{ workshop_papers | size }}</span></h2>
    <div class="publication-list">
      {% for publication in workshop_papers %}
        {% include publication-entry.html publication=publication %}
      {% endfor %}
    </div>
  </section>

  <section class="publication-directory__section" aria-labelledby="technical-reports">
    <h2 id="technical-reports">Technical reports &amp; preprints <span class="publication-directory__section-count">{{ reports | size }}</span></h2>
    <div class="publication-list">
      {% for publication in reports %}
        {% include publication-entry.html publication=publication %}
      {% endfor %}
    </div>
  </section>
</div>
