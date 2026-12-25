# Website Check & Backup Report — charmainesworld.com

- **Backup date:** 2026-12-23 (UTC `08:10–08:33`)
- **Backup location:** `e:\susan\Charmainesworld`
- **Total backed-up website files:** 157 files (43,842,550 bytes / ~41.8 MiB)
  - *(This `BACKUP_REPORT.md` file is added for reference and is not part of the original site.)*

## Live Site Status

| Check | Result |
| --- | --- |
| Server | LiteSpeed (`HTTP/1.1 200 OK`, `alt-svc: h3`) |
| TLS / SSL | TLSv1.3, Let's Encrypt wildcard (`*.charmainesworld.com`, `charmainesworld.com`), valid until **Feb 14, 2027 07:41:31 GMT** |
| HTTP -> HTTPS | `302 Found` temporary redirect (`http://charmainesworld.com/` -> `https://charmainesworld.com/`) — consider changing to `301` |
| Canonical host | Both `https://charmainesworld.com/` and `https://www.charmainesworld.com/` return `200 OK` without redirecting to one canonical host |
| Homepage Last-Modified | Fri, 11 Jul 2025 15:25:09 GMT |
| `robots.txt` | Present (`Allow: /`, points to `https://www.charmainesworld.com/sitemap.xml`) |
| `sitemap.xml` | Present, 8 URLs listed |

## Backup Breakdown

| Directory | Files | Size (bytes) | Notes |
| --- | ---: | ---: | --- |
| `(root)` | 27 | 19,895,152 | 17 HTML pages, `robots.txt`, `sitemap.xml`, `favicon.ico`, 2 PHP HTTP responses (0 B), 3 PDFs (`Electronic.pdf`, `The Messiahs Diet.pdf`, `Readings by Charmaine for Robbie Williams.pdf`), 2 ZIPs (`all_books.zip`, `zip.zip`) |
| `images/` | 87 | 8,991,328 | Site images, GIFs, plus `House_Clearing.pdf` and `newspaper_car.pdf` |
| `all_books/` | 17 | 9,819,261 | Celebrity reading PDFs (note: newer/larger than duplicates inside `all_books.zip` for Robbie Williams, Donald Trump, and Delta Goodrem) |
| `ebook/` | 3 | 3,069,487 | `book3.pdf`, `book4.pdf`, `book5.pdf` |
| `A_Mothers_Tale/` | 1 | 857,948 | `Mothers-Tale.pdf` |
| `css/` | 8 | 183,713 | Stylesheets |
| `js/` | 14 | 1,025,661 | Scripts and slider assets |

> **Important limitation:** Public HTTP crawling cannot download server-side PHP source code, `.htaccess`, mail configs, or server logs. `brochure.php` and `freecontactformprocess.php` returned empty (0-byte) responses over HTTP. To back up PHP source/server config, use cPanel/FTP/SSH.

## Issues Found on the Live Site

### 1. Broken Internal Links / Missing Assets (14 true 404s)

- **Sitemap extensionless URLs (404):**
  - `/psychic-brisbane` (actual file is `/psychic-brisbane.html`)
  - `/psychic-gold-coast` (actual file is `/psychic-gold-coast.html`)
  - `/psychic-wynnum` (actual file is `/psychic-wynnum.html`)
  - `/psychic-south-coast` (actual file is `/psychic-south-coast.html`)
- **Missing site scripts/styles (referenced on 14 pages):**
  - `/freecontactformvalidation.js`
  - `/freecontactform.css`
- **Missing images:**
  - `/images/charmaine-psychic.jpg` (referenced in `index.html` OG/JSON-LD metadata)
  - `/images/download.png` (Facebook icon in `index.html` footer)
  - `/images/social-bg-hover.png` (referenced in `css/style.css`)
- **Missing jQuery UI icons (referenced in `css/jquery-ui.css`):**
  - `/css/images/ui-icons_444444_256x240.png`
  - `/css/images/ui-icons_777777_256x240.png`
  - `/css/images/ui-icons_777620_256x240.png`
  - `/css/images/ui-icons_cc0000_256x240.png`
  - `/images/ui-icons_ffffff_256x240.png`

### 2. HTML / SEO / Configuration Issues

- **`index.html` malformed markup:** Missing `<title>` tag, closes `</head></html>` early (lines 135–136) and has a second `</head>` (line 226) and `</html>` (line 715), duplicate `<meta name="robots">`, nested `<section id="location">`, and a stray `</iframe>`.
- **Analytics / Ads:** `index.html` fires a Google Ads `conversion` event (`AW-17001212785/uSYFCI_s7-AaEPHW56o_`) unconditionally on every homepage load. Also loads deprecated Universal Analytics (`UA-145852989-1`) on other pages.
- **Mixed content (22 HTTP resource references):** Pages load `http://fonts.googleapis.com/...`, `http://code.jquery.com/jquery-1.5.2.js` (outdated jQuery loaded alongside local `js/jquery.min.js`), `http://charmainesworld.com/brochure.php`, and `http://dstats.net/...` over plain HTTP.
- **Missing `<meta name="viewport">` / canonical:** Most legacy pages lack `<meta name="viewport">` and `rel="canonical"`; `protection.html` lacks an `<h1>`.
- **Directory listing enabled:** `https://www.charmainesworld.com/ebook/` exposes a public LiteSpeed directory index (`book3.pdf`, `book4.pdf`, `book5.pdf`).
- **Unencoded spaces in PDF URLs:** 18 PDF links on `robbie.html` contain literal spaces in their `href` attributes (all downloaded after URL-encoding; `all_books.zip` also holds older copies of 3 of them).
- **External PDF not included in local backup:** `books.html` links externally to `https://www.charmainethegoodone.com/_files/ugd/eebdf3_8c659205b7584315b33ed08731170b8d.pdf`.
- **Empty server-side endpoints:** `brochure.php` and `freecontactformprocess.php` return 0 bytes over HTTP; `index.html` references `brochure.php` both as a download link and as a `<script>` source.
