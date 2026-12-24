---
title: "Writing"
permalink: /writing/
---

← [Home](/#writing)

# Writing

{% if site.data.writing.lede and site.data.writing.lede != '' %}
{{ site.data.writing.lede }}
{% endif %}

{% assign has_posts = false %}
{% if site.posts and site.posts.size > 0 %}
  {% assign has_posts = true %}
{% endif %}
{% assign has_ext = false %}
{% if site.data.writing.items and site.data.writing.items.size > 0 %}
  {% assign has_ext = true %}
{% endif %}

{% if has_posts or has_ext %}
<ul class="papers">
  {% for post in site.posts %}
  <li>
    <div class="paper-year">{{ post.date | date: "%d %b %Y" }}</div>
    <div>
      <h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
      {% if post.summary and post.summary != '' %}
      <p>{{ post.summary }}</p>
      {% elsif post.excerpt %}
      <p>{{ post.excerpt | strip_html | strip_newlines | truncate: 180 }}</p>
      {% endif %}
      {% if post.tags and post.tags.size > 0 %}
      <ul class="tags">
        {% for tag in post.tags %}<li>{{ tag }}</li>{% endfor %}
      </ul>
      {% endif %}
    </div>
  </li>
  {% endfor %}

  {% for post in site.data.writing.items %}
  <li>
    <div class="paper-year">{{ post.date }}</div>
    <div>
      <h3>
        {% if post.external %}
        <a href="{{ post.url }}" target="_blank" rel="noopener noreferrer">{{ post.title }} &nearr;</a>
        {% else %}
        <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
        {% endif %}
      </h3>
      {% if post.summary and post.summary != '' %}<p>{{ post.summary }}</p>{% endif %}
      {% if post.tags and post.tags.size > 0 %}
      <ul class="tags">
        {% for tag in post.tags %}<li>{{ tag }}</li>{% endfor %}
      </ul>
      {% endif %}
    </div>
  </li>
  {% endfor %}
</ul>
{% else %}
<p class="tbu">No posts published yet.</p>
{% endif %}
