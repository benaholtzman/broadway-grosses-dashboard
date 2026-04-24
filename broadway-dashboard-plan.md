# Broadway Grosses Dashboard Plan

## Product Goal

Build a searchable Broadway grosses database and dashboard that lets users compare up to five shows at a time across weekly grosses, attendance, theatre size, capacity, average ticket price, length of run, and category tags.

## Core User Flows

1. A user searches natural language phrases like `musical James Earl Jones Theatre`.
2. The app returns shows that match the tokens across title, theatre, show type, and category tags.
3. The user filters the result set using toggleable facets such as `Play`, `Musical`, `Original`, `Revival`, `Star-Led`, and `Limited Run`.
4. The user selects up to five shows to compare.
5. The user zooms into a date range, month, season, or specific week to compare those shows in context.

## Recommended Data Model

### `shows`

- `id`
- `title`
- `slug`
- `show_type` (`play`, `musical`, `special_event`, `other`)
- `production_type` (`original`, `revival`, `transfer`, `limited_run`, `open_run`)
- `theatre_id`
- `opening_date`
- `closing_date`
- `previews_start_date`
- `is_limited_run`
- `is_star_led`
- `description`

### `theatres`

- `id`
- `name`
- `capacity`
- `address`
- `organization`

### `weekly_grosses`

- `id`
- `show_id`
- `week_ending_date`
- `week_start_date` if available
- `gross`
- `attendance`
- `capacity_percent`
- `avg_ticket_price`
- `performances`
- `notes`

### `show_tags`

- `show_id`
- `tag_id`

### `tags`

- `id`
- `name`
- `tag_group`

Suggested starter tags:

- `Play`
- `Musical`
- `Original`
- `Revival`
- `Star-Led`
- `Limited Run`
- `Long Running`
- `Family`
- `Tony Winner`

## Search Approach

Use a blended search index that tokenizes:

- show title
- theatre name
- show type
- tag names

That makes `musical James Earl Jones Theatre` behave like an AND query across multiple indexed fields.

## Comparison Metrics

For each selected show, the compare panel should support:

- peak weekly gross
- average weekly gross
- average ticket price
- highest attendance week
- theatre capacity
- capacity percentage
- total run length
- weeks on Broadway
- gross in selected month or range

## Time Granularity

The database should support:

- weekly view
- monthly rollups
- season rollups
- all-time summary

Best practice: store the raw weekly records and derive monthly or seasonal views from them rather than storing separate authoritative monthly tables.

## Suggested Build Order

1. Finalize schema and taxonomy.
2. Build a small seeded prototype with sample data and filtering.
3. Add import scripts for historical weekly gross data.
4. Add charts and date-range comparisons.
5. Add richer category logic such as star-led or limited-run rules.

## Recommended Tech Path

For the version in this workspace, a practical path is:

- frontend: HTML, CSS, and vanilla JavaScript for fast prototyping
- database later: SQLite or Postgres
- import pipeline later: CSV or scraping scripts after you share data sources

If you want this to become a public product with a richer UI, we can later move it into a proper app stack like Next.js plus Postgres.
