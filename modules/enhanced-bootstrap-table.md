<!-- title: Enhanced Bootstrap Table -->
<!-- lead: Add useful data-table interactions to existing Bootstrap tables: filter values, sort by data type, and resize columns. -->

## Features

- Column filters with searchable checkbox options.
- Data-aware sorting for text, numbers, currency, dates, times, and more.
- Resizable columns and optional JSON-based table population.
- Uses Bootstrap 5.3 styling and Bootstrap Icons.

## Quick start

Add a unique `data-column` identifier to each header. A `data-type` enables type-aware sorting.

```html
<link rel="stylesheet" href="enhanced-bootstrap-table/enhanced-bootstrap-table.css">
<script src="enhanced-bootstrap-table/enhanced-bootstrap-table.js"></script>

<table class="table resizable-table" id="people">
  <thead><tr>
    <th data-column="name" data-type="text">Name</th>
    <th data-column="joined" data-type="date">Joined</th>
  </tr></thead>
  <tbody>...</tbody>
</table>

<script>
  const enhancer = new BootstrapTableEnhancer();
  enhancer.enhance('people');
</script>
```

<div class="bd-callout bd-callout-info">

For JSON population, include `enhanced-bootstrap-table-json.js` and see the full module README for the data-populator API.

</div>

## Supported data types

Use values such as `text`, `whole-number`, `decimal`, `currency`, `date`, `time`, `true-false`, `phone-number`, and `email-address` in `data-type`.

## Requirements

- Bootstrap 5.3+
- Bootstrap Icons

## Project files

- [enhanced-bootstrap-table.js](../addons/enhanced-bootstrap-table/enhanced-bootstrap-table.js) — table interactions
- [enhanced-bootstrap-table.css](../addons/enhanced-bootstrap-table/enhanced-bootstrap-table.css) — component styles
- [enhanced-bootstrap-table-json.js](../addons/enhanced-bootstrap-table/enhanced-bootstrap-table-json.js) — optional JSON helper
- [README.md](../addons/enhanced-bootstrap-table/README.md) — full usage and API reference
