#!/usr/bin/env python3
"""Make the tribute-aviation.com static copy work on GitHub Pages without WordPress.

Idempotent. Run from the repo root:  python3 scripts/tribute-fix.py

1. Root-absolute /_ffc-assets/ image paths (src + srcset) become page-relative,
   so images load on the github.io preview as well as on the custom domain.
2. The FFC footer and cookie-notice policy links become page-relative.
3. Dead WordPress head links (/wp-json, /feed, xmlrpc, oEmbed) are removed.
4. The "Blog" menu items are removed: they had no link target in the copy, and
   every post on the live blog is gambling spam from the hack (677 posts, all by
   the spam account, oldest 2026-06-29).
5. The WPForms contact form (posted to WordPress, cannot work on Pages) becomes
   email and phone links (Clarke 2026-12-14: "email links for forms").
6. The footer "Subscribe Newsletter" box (and the Team page "Find Out More"
   box) was a WordPress site-search form in
   disguise (it never subscribed anyone); it becomes an email link. The
   "Join 1,933,300 other subscribers" line is dropped as false.
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent / 'public'
EMAIL = 'info@tribute-aviation.com'
PHONE_DISPLAY = '757-354-2705'
PHONE_TEL = '+17573542705'
POLICIES = [
    'privacy-policy', 'cookie-policy', 'terms-of-service', 'donation-policy',
    'vulnerability-disclosure-policy', 'security-acknowledgements',
]
PAGES = ['index.html'] + [p + '/index.html' for p in
                          ['about-us', 'events', 'team', 'volunteer', 'donate', 'contact']]

BTN = ('border-width:1px;border-style:solid;border-color:#face01;border-radius:6px;'
       'background-color:#face01;color:#ffffff;padding:.6em 1.2em;display:inline-block;'
       'text-decoration:none;font-weight:600')


def fix(rel):
    path = ROOT / rel
    s = path.read_text(encoding='utf-8')
    orig = s
    up = '../' * rel.count('/')

    # 1. images
    s = re.sub(r'(?<=["\s,])/_ffc-assets/', up + '_ffc-assets/', s)

    # 2. policy links
    for p in POLICIES:
        s = s.replace(f'href="/{p}/"', f'href="{up}{p}/"')

    # 3. dead WordPress head links
    s = re.sub(r'<link\b[^>]*href="/(?:wp-json/|feed/|comments/feed/|xmlrpc\.php)[^"]*"[^>]*>\s*', '', s)

    # 4. Blog menu items (header + mobile overlay share one list; footer paragraph)
    s = re.sub(r'<li class="wp-block-navigation-item wp-block-navigation-link">'
               r'<a class="wp-block-navigation-item__content"><span class="wp-block-navigation-item__label">'
               r'Blog</span></a></li>', '', s)
    s = re.sub(r'<p\b[^>]*><a data-type="page" data-id="536"><mark\b[^>]*>Blog</mark></a></p>\s*', '', s)

    # 5. contact form
    m = re.search(r'<div class="wpforms-container[^"]*" id="wpforms-736">.*?</form></div>', s, re.S)
    if m:
        block = (
            '<div class="ffc-contact-links" style="padding:1em 0">'
            '<h3 class="wp-block-heading">Send us a message</h3>'
            f'<p>Email us at <a href="mailto:{EMAIL}">{EMAIL}</a> or call '
            f'<a href="tel:{PHONE_TEL}">{PHONE_DISPLAY}</a>.</p>'
            f'<p><a href="mailto:{EMAIL}?subject=Message%20from%20the%20Tribute%20Aviation%20website" '
            f'style="{BTN}">Email Tribute Aviation</a></p></div>'
        )
        s = s[:m.start()] + block + s[m.end():]
    if 'wpforms-form' not in s:
        s = re.sub(r"<link rel='stylesheet' id='wpforms-[^>]*>\s*", '', s)
        s = re.sub(r'<script id="wpforms-[^"]*"[^>]*></script>\s*', '', s)
        s = re.sub(r"<script[^>]*>\s*(?:/\* <!\[CDATA\[ \*/\s*)?var wpforms_settings[^<]*</script>\s*", '', s)

    # 6. fake newsletter box
    s = re.sub(r'<p\b[^>]*>Join 1,933,300 other subscribers</p>\s*', '', s)
    s = re.sub(
        r'<form role="search" method="get" action="/" class="wp-block-search[^"]*" >'
        r'<label[^>]*>Search</label><div class="wp-block-search__inside-wrapper"[^>]*>'
        r'<input[^>]*placeholder="(?:Email address|Enter Your Email\.\.\.)"[^>]*/>.*?</form>',
        f'<p><a href="mailto:{EMAIL}?subject=Please%20add%20me%20to%20the%20Tribute%20Aviation%20newsletter" '
        f'style="{BTN}">Subscribe by email</a></p>',
        s, flags=re.S)

    if s != orig:
        path.write_text(s, encoding='utf-8')
        print('fixed', rel)


for rel in PAGES:
    fix(rel)
