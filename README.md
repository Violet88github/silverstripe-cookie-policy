# Silverstripe Cookie Policy

Adds a cookie consent bar to your Silverstripe site and only loads Google Tag Manager after the visitor has accepted cookies. Everything is configured in the CMS under Settings > CookiePolicy.

## Compatibility

| Module version | Silverstripe CMS | PHP | Branch |
|---|---|---|---|
| `^5.0` | 5.4 and 6.x | 8.1+ (CMS 6 needs 8.3+) | `5` |
| `4.x-dev` | 4.x | 7.4+ | `4` |

## Installation

```bash
composer require violet88/silverstripe-cookiepolicy:^5.0
composer vendor-expose
```

Then run a database build (`sake dev/build flush=1` on CMS 5, `sake db:build --flush` on CMS 6).

## Requirements

* silverstripe/framework: ^5.4 || ^6
* silverstripe/admin: ^2.4 || ^3
* silverstripe/cms: ^5.4 || ^6
* silverstripe/siteconfig: ^5.4 || ^6
* unclecheese/display-logic: ^3 || ^4

## Features

* **Consent bar**: shown until the visitor clicks accept or decline. The choice is stored in the `cookie_policy` cookie (`true` or `false`) for one year.
* **CMS settings**: text, button labels, colours, position (top or bottom), side padding and hide animation. Empty colour fields fall back to the defaults.
* **Google Tag Manager**: the GTM container is only added after the visitor has accepted. Optionally an anonymised Google Analytics fallback is loaded for visitors who have not accepted. Codes are validated (`GTM-…`, `G-…`, `UA-…`, `AW-…`) and invalid codes are ignored.
* **jQuery**: the bar needs jQuery. Enable "Include jQuery" if your theme does not load it already. jQuery 3.7.1 is shipped with the module, so no third-party CDN is contacted.

## Using it in your theme

Only render other third-party content after consent with the `$CookiePolicyAccepted` template variable:

```ss
<% if $CookiePolicyAccepted %>
    <iframe src="https://www.youtube-nocookie.com/embed/..."></iframe>
<% end_if %>
```

Let visitors change their choice with any link that contains `#resetcookies`. Clicking it removes the cookie and reloads the page, so the bar is shown again:

```html
<a href="#resetcookies">Cookie settings</a>
```

## Upgrading from 4.x

* Requires Silverstripe CMS 5.4 or higher.
* `tractorcow/silverstripe-colorpicker` is no longer required. `unclecheese/display-logic` is now a declared dependency.
* The bar has a new design (floating card) and new default colours and texts. Sites that set their own colours in the CMS keep those colours.
* "Include jQuery" now loads the bundled jQuery instead of a file that no longer existed in CMS 4.
