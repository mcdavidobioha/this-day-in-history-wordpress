# Event In History (This Day in History)

A WordPress plugin for "On This Day" content. Enter historic or upcoming events in the admin, then show the ones that fall on today's date, or any date you choose, through a widget or shortcodes. Events can pull in a short Wikipedia summary where one is available.

> **Status:** legacy code, version 3.8.2 (last updated April 2021). It is based on the GPLv2 *This Day In History* plugin and customised. Test it on a staging site before using it on a current WordPress version.

## Features

- **Events admin:** a "Historic Events" screen with list table, search, pagination and bulk delete. Events are grouped by type (birth, death, general and so on), and an "At a Glance" dashboard count is included.
- **Widget:** an "Event In History" widget that shows events on the anniversary of the day they happened.
- **Shortcodes:** `[tdih]` for a list and `[tdih_tab]` for a table.
- **Wikipedia summaries:** a modal shows a Wikipedia summary for an event where one exists (`fetch-path.php`, `enqueu-modal.php`). This makes requests to the Wikipedia REST API.
- **Single-event template:** `default-single-tdih_event.php`.

## Installation

1. Copy this folder to `wp-content/plugins/this-day-in-history/`.
2. Activate **Event In History** under Plugins.
3. Add events under **Historic Events** in the admin.
4. Either add the **Event In History** widget under Appearance → Widgets, or put a shortcode in a post or page.

## Shortcodes

`[tdih]` shows a list like the widget. Attributes: `show_age`, `show_link`, `show_type` (default 1), `show_year` (default 1), `type` (event type slug), `day`, `month`, `max_rows`, `period`, `class`.

```
[tdih]
[tdih show_type=0 type='birth']
[tdih max_rows=5]
```

`[tdih_tab]` shows a table. Attributes: `show_date` (default 1), `show_dow`, `show_head` (default 1), `show_link`, `show_type`, `order_dmy`, `type`, `day`, `month`, `year`, `period`, `period_days`, `date_format`, `class`.

```
[tdih_tab period='a']
[tdih_tab type='birth' class='content dark']
[tdih_tab day=20 month=8 date_format='Y']
```

The full attribute reference and changelog are in [`readme.txt`](readme.txt).

## Files

| File | Purpose |
| --- | --- |
| `this-day-in-history.php` | Plugin header, database updates and Wikipedia summary fetch |
| `tdih-init.class.php` | Activation, deactivation and setup |
| `tdih-list-table.class.php` | Admin events list table |
| `tdih-shortcodes.php` | `[tdih]` and `[tdih_tab]` |
| `tdih-widget.php` | Widget |
| `fetch-path.php`, `enqueu-modal.php`, `include.js` | Wikipedia summary modal |
| `simple_html_dom.php` | Bundled HTML parser library |
| `tdih.css` | Styles |
| `uninstall.php` | Cleanup on uninstall |

## License

GPLv2 or later.
