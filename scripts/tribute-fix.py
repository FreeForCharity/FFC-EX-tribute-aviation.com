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
5. The WPForms contact form keeps its own fields and look. It posted to
   WordPress, so public/ffc-mail-forms.js now opens the visitor's email app with
   the answers filled in.
6. The footer "Subscribe Newsletter" box (and the Team page "Find Out More"
   box) was a WordPress site-search form in
   disguise (it never subscribed anyone); it becomes an email link. The
   "Join 1,933,300 other subscribers" line is dropped as false.
11. Every page names its own full address (canonical) and carries a description
   and share picture; the capture had "./" and no share tags at all.
12. The old short links (/?p=503 and so on) open the page they stood for.
13. The cookie notice says what the site really does: it loads no analytics.
14. Two style rules left by the intruder are gone. They hid WordPress users 7
   and 10 from the administrator's list of users.
"""
import html
import json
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

OLD_BTN_COLOUR = 'background-color:#face01;color:#ffffff;'
BTN = ('border-width:1px;border-style:solid;border-color:#face01;border-radius:6px;'
       'background-color:#face01;color:#000000;padding:.6em 1.2em;display:inline-block;'
       'text-decoration:none;font-weight:600')

ORIGIN = 'https://tribute-aviation.com'
DESCRIPTIONS = {
    '': 'Tribute Aviation is a nonprofit which serves combat Veterans through coordinating '
        'experiential therapy events centered around aviation.',
    'about-us': 'How Tribute Aviation brings renewed hope to combat Veterans through flights in a '
                'Boeing PT-17 Stearman, and the vision of its founder, Kurt Muller.',
    'events': 'Tribute Aviation flying events for Veterans and their families at the '
              'Williamsburg-Jamestown Airport, March through October.',
    'team': 'Meet the board of directors of Tribute Aviation.',
    'volunteer': 'Volunteer with Tribute Aviation: fundraising coordinator, event general '
                 'assistant or aircraft crew chief.',
    'donate': 'Donate to support Tribute Aviation and its flights for combat Veterans.',
    'contact': 'Contact Tribute Aviation in Williamsburg, Virginia, by email, phone or message.',
}
SHORT_LINKS = {'503': 'contact', '549': 'donate', '563': 'volunteer', '586': 'team',
               '630': 'events', '649': 'about-us'}

CONTACT_FORM = (
    '<div class="wpforms-container wpforms-container-full" id="wpforms-736">'
    '<form id="wpforms-form-736" class="wpforms-form" '
    f'data-ffc-to="{EMAIL}" data-ffc-subject="Message from the Tribute Aviation website">'
    f'<noscript>Please email us at <a href="mailto:{EMAIL}">{EMAIL}</a>.</noscript>'
    '<div class="wpforms-field-container">'
    '<div id="wpforms-736-field_0-container" class="wpforms-field wpforms-field-name">'
    '<label class="wpforms-field-label" for="wpforms-736-field_0">Name '
    '<span class="wpforms-required-label">*</span></label>'
    '<input type="text" id="wpforms-736-field_0" class="wpforms-field-large wpforms-field-required" '
    'name="name" autocomplete="name" required></div>'
    '<div id="wpforms-736-field_1-container" class="wpforms-field wpforms-field-email">'
    '<label class="wpforms-field-label" for="wpforms-736-field_1">Email '
    '<span class="wpforms-required-label">*</span></label>'
    '<input type="email" id="wpforms-736-field_1" class="wpforms-field-large wpforms-field-required" '
    'name="email" autocomplete="email" required></div>'
    '<div id="wpforms-736-field_2-container" class="wpforms-field wpforms-field-textarea">'
    '<label class="wpforms-field-label" for="wpforms-736-field_2">Comment or Message</label>'
    '<textarea id="wpforms-736-field_2" class="wpforms-field-medium" name="message"></textarea></div>'
    '</div><div class="wpforms-submit-container">'
    '<button type="submit" id="wpforms-submit-736" class="wpforms-submit">Submit</button>'
    '</div></form></div>'
)

NOTICE_OLD = ('This site uses cookies it needs to work and, with your consent, cookies that help us '
              'understand how visitors use it.')
NOTICE_NEW = ('This site uses one cookie, to remember your answer here. The video on our home page and '
              'the map on our contact page come from Google, which may set its own cookies.')

FOOTER_CSS = ('<style id="ffc-footer-colour">#ffc-standard-footer{background:#000!important;'
              'color:#fff!important;border-top:1px solid #333}</style>')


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
    s = re.sub(r'<div class="wpforms-container[^"]*" id="wpforms-736">.*?</form></div>'
               r'|<div class="ffc-contact-links".*?</a></p></div>',
               lambda m: CONTACT_FORM, s, flags=re.S)
    s = re.sub(r'<script id="(?:wpforms|jquery)-[^"]*"[^>]*></script>\s*', '', s)
    s = re.sub(r"<script[^>]*>\s*(?:/\* <!\[CDATA\[ \*/\s*)?var wpforms_settings[^<]*</script>\s*", '', s)
    if 'wpforms-form' not in s:
        s = re.sub(r"<link rel='stylesheet' id='wpforms-[^>]*>\s*", '', s)
    else:
        if "id='wpforms-full-css'" not in s:
            s = s.replace('</head>', "<link rel='stylesheet' id='wpforms-full-css' href='" + up +
                          "wp-content/plugins/wpforms/assets/css/wpforms-full.min9a21.css' media='all' />\n"
                          '</head>', 1)
        if 'ffc-mail-forms.js' not in s:
            s = s.replace('</body>', f'<script defer src="{up}ffc-mail-forms.js"></script>\n</body>', 1)

    # 6. fake newsletter box
    s = re.sub(r'<p\b[^>]*>Join 1,933,300 other subscribers</p>\s*', '', s)
    s = re.sub(
        r'<form role="search" method="get" action="/" class="wp-block-search[^"]*" >'
        r'<label[^>]*>Search</label><div class="wp-block-search__inside-wrapper"[^>]*>'
        r'<input[^>]*placeholder="(?:Email address|Enter Your Email\.\.\.)"[^>]*/>.*?</form>',
        f'<p><a href="mailto:{EMAIL}?subject=Please%20add%20me%20to%20the%20Tribute%20Aviation%20newsletter" '
        f'style="{BTN}">Subscribe by email</a></p>',
        s, flags=re.S)

    # 7. readable button text (white on yellow fails contrast; the theme's own
    #    yellow buttons use black text)
    s = s.replace(OLD_BTN_COLOUR, 'background-color:#face01;color:#000000;')

    # 8. FFC footer strip: the brand-match script reads the transparent TT3
    #    <footer> and paints the strip white under the black site footer.
    if 'id="ffc-footer-colour"' not in s:
        s = s.replace('</head>', FOOTER_CSS + '</head>', 1)

    # 9. favicon: the copied WP pages carry no icon link, so browsers fell back
    #    to the root /favicon.ico (FFC's on github.io)
    if 'id="ffc-site-icon"' not in s:
        s = s.replace('</head>', f'<link id="ffc-site-icon" rel="icon" href="{up}favicon.ico" sizes="any" />'
                      f'<link rel="apple-touch-icon" href="{up}apple-icon.png" /></head>', 1)

    # 10. clean page URLs like the live site (about-us/ not about-us/index.html)
    s = re.sub(r'href="((?:\.\./)*)((?:[a-z0-9-]+/)?)index\.html(#[^"]*)?"',
               lambda m: f'href="{(m.group(1) + m.group(2)) or "./"}{m.group(3) or ""}"', s)

    # 11. address, description and share picture
    route = rel[:-len('index.html')]
    url = f'{ORIGIN}/{route}'
    title = re.search(r'<title>(.*?)</title>', s, re.S).group(1).strip()
    text = html.escape(DESCRIPTIONS[route.strip('/')], quote=True)
    s = re.sub(r'<meta name="generator" content="WordPress[^>]*>\s*', '', s)
    s = re.sub(r'<link rel="canonical"[^>]*>', f'<link rel="canonical" href="{url}" />', s)
    s = re.sub(r"<link rel='shortlink'[^>]*>\s*", '', s)
    s = re.sub(r'<!-- ffc-share -->.*?<!-- /ffc-share -->', '', s, flags=re.S)
    share = [('name', 'description', text), ('property', 'og:type', 'website'),
             ('property', 'og:site_name', 'Tribute Aviation'), ('property', 'og:title', title),
             ('property', 'og:description', text), ('property', 'og:url', url),
             ('property', 'og:image', f'{ORIGIN}/og-card.png'),
             ('name', 'twitter:card', 'summary_large_image'), ('name', 'twitter:title', title),
             ('name', 'twitter:description', text), ('name', 'twitter:image', f'{ORIGIN}/og-card.png')]
    s = s.replace('</head>', '<!-- ffc-share -->' +
                  ''.join(f'<meta {k}="{n}" content="{v}" />' for k, n, v in share) +
                  '<!-- /ffc-share --></head>', 1)

    # 12. old short links
    if rel == 'index.html' and 'id="ffc-short-links"' not in s:
        s = s.replace('</head>', '<script id="ffc-short-links">(function(){var p=/[?&](?:p|page_id)=(\\d+)/'
                      '.exec(location.search),m=' + json.dumps(SHORT_LINKS, separators=(',', ':')) +
                      ';if(p&&m[p[1]])location.replace(m[p[1]]+"/")})()</script></head>', 1)

    # 14. the intruder's rules that hid two WordPress users
    s = re.sub(r'(?:tr#user-\d+,tr#user_\d+\{display:none!important\}\n?)+', '', s)

    # 13. cookie notice
    s = s.replace(NOTICE_OLD, NOTICE_NEW)

    if s != orig:
        path.write_text(s, encoding='utf-8')
        print('fixed', rel)


for rel in PAGES:
    fix(rel)
