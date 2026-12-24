---
title: "Master of Computer Science"
permalink: /education/master-cs/
---
{% assign mp = site.data.master_program %}

← [Education](/#education)

# {{ mp.title | escape }}

<p class="edu-where">{{ mp.institution | escape }} &middot; {{ mp.period | escape }}</p>

{% if mp.lede and mp.lede != '' %}
<p>{{ mp.lede | escape }}</p>
{% endif %}

{% if mp.student_info and mp.student_info.size > 0 %}
<ul class="edu-details">
{% for item in mp.student_info %}
  <li>
    <span>{{ item.label | escape }}</span>
    {% if item.url and item.url != '' %}
    <a href="{{ item.url }}">{{ item.value | escape }}</a>
    {% else %}
    <b>{{ item.value | escape }}</b>
    {% endif %}
  </li>
{% endfor %}
</ul>
{% endif %}

## Course Roadmap

{% if mp.roadmap and mp.roadmap.size > 0 %}
<ol class="roadmap">
{% for step in mp.roadmap %}
{% assign st = step.status | default: 'planned' %}
  <li class="roadmap-stage is-{{ st }}">
    <div class="roadmap-head">
      <div>
        <h3>{{ step.stage | escape }}</h3>
        {% if step.period and step.period != '' %}
        <span class="roadmap-period">{{ step.period | escape }}</span>
        {% endif %}
      </div>
      <span class="status-pill status-{{ st }}">
        {% if st == 'completed' %}Completed{% elsif st == 'in_progress' %}In Progress{% else %}Planned{% endif %}
      </span>
    </div>

    {% if step.courses and step.courses.size > 0 %}
    <div class="roadmap-courses">
    {% for course in step.courses %}
    {% assign cst = course.status | default: st %}
      <article class="roadmap-card">
        <div class="roadmap-card-head">
          <h4>
            {% if course.url and course.url != '' %}
            <a href="{{ course.url | relative_url }}">{{ course.title | escape }}</a>
            {% else %}
            {{ course.title | escape }}
            {% endif %}
          </h4>
          <span class="status-pill status-{{ cst }}">
            {% if cst == 'completed' %}Completed{% elsif cst == 'in_progress' %}In Progress{% else %}Planned{% endif %}
          </span>
        </div>
        {% if course.summary and course.summary != '' %}
        <p>{{ course.summary | escape }}</p>
        {% endif %}
        {% if course.deliverables and course.deliverables.size > 0 %}
        <ul class="course-links">
        {% for deliv in course.deliverables %}
          <li><a href="{{ deliv.url | relative_url }}">{{ deliv.label | escape }}</a></li>
        {% endfor %}
        </ul>
        {% endif %}
        {% if course.tags and course.tags.size > 0 %}
        <ul class="tags">
        {% for tag in course.tags %}
          <li>{{ tag | escape }}</li>
        {% endfor %}
        </ul>
        {% endif %}
      </article>
    {% endfor %}
    </div>
    {% elsif step.note and step.note != '' %}
    <p class="roadmap-note">{{ step.note | escape }}</p>
    {% endif %}
  </li>
{% endfor %}
</ol>
{% endif %}
