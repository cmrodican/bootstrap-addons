<!-- title: Enhanced Tables -->
<!-- lead: Add useful data-table interactions to existing Bootstrap tables: filter values, sort by data type, and resize columns. -->

# Enhanced Tables

A powerful, feature-rich enhancement for Bootstrap 5.3 tables that adds advanced searching, filtering, sorting, and column resizing capabilities with a clean, intuitive interface.

- **Advanced filtering:** Dropdown menus with checkbox filters and search functionality
- **Smart sorting:** Click a header to sort; data-type aware (text, numbers, dates, currency, etc.)
- **Column resizing:** Drag to resize table columns, with mouse, touch or pen
- **Data type support:** 10 different data types with automatic formatting
- **JSON data population:** Easy integration with JSON data sources
- **Responsive design:** Mobile-friendly with Bootstrap 5.3

## Requirements

- Bootstrap 5.3 CSS. The table's dropdowns are built by the add-on itself, so Bootstrap's JavaScript isn't required.
- Bootstrap Icons, for the column menus and data-type icons.

## Quick start

Download these files:

- [enhanced-bootstrap-table.css](enhanced-bootstrap-table.css)
- [enhanced-bootstrap-table.js](enhanced-bootstrap-table.js)
- [enhanced-bootstrap-table-json.js](enhanced-bootstrap-table-json.js) (optional, for JSON data population)

Link them after Bootstrap and Bootstrap Icons, adjusting the paths to where you saved them:

```html
<!-- Bootstrap 5.3 and Bootstrap Icons -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.13.2/font/bootstrap-icons.min.css" />

<!-- Enhanced Tables -->
<link rel="stylesheet" href="enhanced-bootstrap-table.css" />
<script src="enhanced-bootstrap-table.js"></script>

<!-- JSON Data Populator (optional) -->
<script src="enhanced-bootstrap-table-json.js"></script>
```

### Enhance a table

Add a `data-column` to each header, and a `data-type` for type-aware sorting, then call `enhance()` with the table's id. Try the column menus and drag the header edges:

```html example
<table class="table" id="example-table">
  <thead class="table">
    <tr>
      <th scope="col" data-column="name" data-type="text">Name</th>
      <th scope="col" data-column="email" data-type="email-address">Email</th>
      <th scope="col" data-column="salary" data-type="phone-number">Phone</th>
      <th scope="col" data-column="joinDate" data-type="date">Birthday</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><img src="https://i.pravatar.cc/150?img=59" alt="John Smith" class="rounded-circle object-fit-cover me-3" width="32" height="32"><span>John Smith</span></td><td>john@example.com</td><td>123-456-7890</td><td>07/04/1980</td></tr>
    <tr><td><img src="https://i.pravatar.cc/150?img=41" alt="Jane Doe" class="rounded-circle object-fit-cover me-3" width="32" height="32"><span>Jane Doe</span></td><td>jane@example.com</td><td>987-654-3210</td><td>12/25/2000</td></tr>
    <tr><td><img src="https://i.pravatar.cc/150?img=5" alt="Alice Johnson" class="rounded-circle object-fit-cover me-3" width="32" height="32"><span>Alice Johnson</span></td><td>alice@example.com</td><td>212-555-55550</td><td>01/01/1995</td></tr>
    <tr><td><img src="https://i.pravatar.cc/150?img=52" alt="Bob Smith" class="rounded-circle object-fit-cover me-3" width="32" height="32"><span>Bob Smith</span></td><td>bob@example.com</td><td>215-333-3333</td><td>02/14/1999</td></tr>
    <tr><td><img src="https://i.pravatar.cc/150?img=41" alt="Carol Davis" class="rounded-circle object-fit-cover me-3" width="32" height="32"><span>Carol Davis</span></td><td>carol@example.com</td><td>203-777-4647</td><td>07/01/2012</td></tr>
  </tbody>
</table>
<script>
  new BootstrapTableEnhancer().enhance('example-table');
</script>
```

### Sorting and filtering

- **Sort:** click a column's title to sort ascending, again for descending, and a third time to return to the original order. The chevron shows the current sort, and the header gets `aria-sort` for screen readers. The sort buttons in the column menu apply straight away too.
- **Filter:** open the column menu with the arrow button, type in **Search** or untick values under **Filter**, then click **OK**. **Cancel** discards your edits. From the keyboard: the search box is focused when the menu opens, so you can just start typing, **Enter** presses OK, and **Escape** cancels. Focus then returns to the menu button. A dot appears in the header while a column is filtered. If the filters hide every row, the table shows "No matching rows" with a **Clear filters** link, which clears the filters but keeps the sort.
- **Row count (optional):** add `data-row-count` to the table, set to a CSS selector, and the matching element shows "40 rows", or "Showing 12 of 40 rows" while filtered:

```html
<p id="employee-count" class="small text-body-secondary"></p>
<table class="table" id="employees" data-row-count="#employee-count">…</table>
```

### Enhancing without JavaScript

Add `data-enhanced` to a table and the add-on enhances it when the page loads, with no script of your own. A table without an `id` is given one. This applies to tables already on the page when it loads; for tables you add later, call `enhance()`.

```html
<table class="table" id="employees" data-enhanced>…</table>
```

### Enhancing from the page head

A script placed after the table, as above, can enhance it straight away. If your script runs earlier, for example in the `<head>`, wait until the page has loaded:

```html
<script>
document.addEventListener('DOMContentLoaded', function() {
  const tableEnhancer = new BootstrapTableEnhancer();
  tableEnhancer.enhance('my-table');
});
</script>
```

## Column configuration

Each column is configured with attributes on its `<th>`.

### Required attributes

| Attribute | Description | Example |
|-----------|-------------|---------|
| `data-column` | Unique identifier for the column | `data-column="firstName"` |

### Optional attributes

| Attribute | Description | Example |
|-----------|-------------|---------|
| `data-type` | Data type for smart sorting and formatting | `data-type="currency"` |
| `data-custom-filters` | Comma-separated list of custom filter options | `data-custom-filters="Active,Pending,Inactive"` |

## Data types

The enhanced table supports 10 different data types with automatic sorting and formatting:

### Available data types

| Data type | Description | Sort labels | Icon |
|-----------|-------------|-------------|------|
| `default` | Basic text sorting | A to Z / Z to A | None |
| `text` | Standard text | A to Z / Z to A | `bi-fonts` |
| `whole-number` | Integer numbers | Smallest to Largest / Largest to Smallest | `bi-123` |
| `decimal` | Decimal numbers | Smallest to Largest / Largest to Smallest | `bi-calculator` |
| `currency` | Money values | Lowest to Highest / Highest to Lowest | `bi-currency-dollar` |
| `date` | Date values | Oldest to Newest / Newest to Oldest | `bi-calendar3` |
| `time` | Time values | Earliest to Latest / Latest to Earliest | `bi-clock` |
| `true-false` | Boolean values | False to True / True to False | `bi-check2-square` |
| `phone-number` | Phone numbers | A to Z / Z to A | `bi-telephone` |
| `email-address` | Email addresses | A to Z / Z to A | `bi-envelope` |

### Data type examples

```html
<!-- Text column -->
<th data-column="name" data-type="text">Name</th>

<!-- Currency column -->
<th data-column="salary" data-type="currency">Salary</th>

<!-- Date column -->
<th data-column="joinDate" data-type="date">Join Date</th>

<!-- Boolean column -->
<th data-column="isActive" data-type="true-false">Active</th>

<!-- Phone number column -->
<th data-column="phone" data-type="phone-number">Phone</th>

<!-- Email column -->
<th data-column="email" data-type="email-address">Email</th>

<!-- Custom filters -->
<th data-column="department" data-type="text" data-custom-filters="Engineering,Marketing,Sales,HR">Department</th>
```

## Table options

### Table classes

| Class | Description |
|-------|-------------|
| `table` | Required Bootstrap table class |
| `table-striped` | Adds zebra striping to table rows |
| `table-hover` | Enables hover effect on table rows |
| `resizable-table` | Enables column resizing functionality |

### Table attributes

| Attribute | Description |
|-----------|-------------|
| `data-resizable` | Alternative way to enable column resizing |
| `data-enhanced` | Enhance the table automatically when the page loads |
| `data-row-count` | CSS selector of an element that shows the visible row count |

## JavaScript API

### Basic enhancement

```js
// Initialize table enhancer
const tableEnhancer = new BootstrapTableEnhancer();

// Enhance a specific table
tableEnhancer.enhance('table-id');
```

### Clear filters

```js
// Clear all filters and sorting for a table
tableEnhancer.clearAllFilters('table-id');

// Clear the filter on one column
tableEnhancer.clearColumnFilter('table-id', 'column-name');
```

## JSON data population

### Basic usage

```js
// Sample JSON data
const employees = [
  {
    name: "John Smith",
    email: "john@example.com",
    department: "Engineering",
    salary: 75000,
    joinDate: "2022-01-15",
    isActive: true
  },
  {
    name: "Jane Doe", 
    email: "jane@example.com",
    department: "Marketing",
    salary: 65000,
    joinDate: "2021-08-22",
    isActive: true
  }
];

// Populate table with JSON data
tableDataPopulator.populateTable('my-table', employees);
```

### Advanced configuration

```js
tableDataPopulator.populateTable('my-table', employees, {
  clearExistingData: true,
  autoCreateColumns: true,
  badgeColumn: 'status',
  badgeMapping: {
    'Active': 'bg-success',
    'Pending': 'bg-warning',
    'Inactive': 'bg-danger'
  },
  linkColumns: ['email', 'website'],
  imageColumns: ['avatar'],
  customRenderers: {
    'salary': (value) => `<strong>$${value.toLocaleString()}</strong>`
  }
});
```

### JSON populator options

| Option | Type | Description | Default |
|--------|------|-------------|---------|
| `clearExistingData` | Boolean | Clear existing table data before populating | `true` |
| `autoCreateColumns` | Boolean | Auto-create table headers from JSON keys | `false` |
| `badgeColumn` | String | Column to render as Bootstrap badges | `null` |
| `badgeMapping` | Object | Mapping of values to badge CSS classes | `{}` |
| `linkColumns` | Array | Columns to render as clickable links | `[]` |
| `imageColumns` | Array | Columns to render as images | `[]` |
| `customRenderers` | Object | Custom rendering functions for specific columns | `{}` |

### Load from remote URL

```js
// Load data from API endpoint
await tableDataPopulator.loadFromUrl('my-table', '/api/employees', {
  badgeColumn: 'status',
  badgeMapping: {
    'Active': 'bg-success',
    'Inactive': 'bg-danger'
  }
});
```

### Dynamic data updates

```js
// Update specific row
tableDataPopulator.updateRow('my-table', 0, { salary: 80000 });

// Add new rows
const newEmployees = [{ name: "Bob Johnson", email: "bob@example.com" }];
tableDataPopulator.addRows('my-table', newEmployees);
```

## Styling and customization

The add-on works with all of Bootstrap's table classes.

### Dark header and striped rows

Bootstrap's table-styling classes may still be used in combination with this addon's custom classes and attributes.  In the example below, the `.table-striped` and `.table-hover` bootstrap classes and the `.resizable-table` addon class are added to the `<table>` element, and the `.table-dark` bootstrap class has been added to the `<thead>` element.

```html example
<table class="table table-striped table-hover resizable-table" id="quick-start-table">
  <thead class="table-dark">
    <tr>
      <th scope="col" data-column="name" data-type="text">Name</th>
      <th scope="col" data-column="email" data-type="email-address">Email</th>
      <th scope="col" data-column="salary" data-type="currency">Salary</th>
      <th scope="col" data-column="joinDate" data-type="date">Join Date</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>John Smith</td><td>john@example.com</td><td>$75,000</td><td>2022-01-15</td></tr>
    <tr><td>Jane Doe</td><td>jane@example.com</td><td>$65,000</td><td>2021-08-22</td></tr>
    <tr><td>Alice Johnson</td><td>alice@example.com</td><td>$85,000</td><td>2021-03-15</td></tr>
    <tr><td>Bob Smith</td><td>bob@example.com</td><td>$68,000</td><td>2022-07-22</td></tr>
    <tr><td>Carol Davis</td><td>carol@example.com</td><td>$72,000</td><td>2023-01-10</td></tr>
  </tbody>
</table>
<script>
  new BootstrapTableEnhancer().enhance('quick-start-table');
</script>
```

### Tables in rounded containers

Table cell backgrounds are opaque by default. When a table is placed inside a parent with rounded corners, the cell backgrounds can cover the parent’s border radius. In the example below, we've added bootstrap's `.overflow-auto` utility class to the parent so its rounded corners clip the table. This also allows the table to scroll if it becomes wider than its container.

```html example
<div class="border rounded-3 overflow-auto">
<table class="table mb-0" id="rounded-table">
  <thead class="table-success">
    <tr>
      <th scope="col">#</th>
      <th scope="col">First</th>
      <th scope="col">Last</th>
      <th scope="col">Handle</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>Mark</td>
      <td>Otto</td>
      <td>@mdo</td>
    </tr>
    <tr class="text-danger">
      <th scope="row">2</th>
      <td>Jacob</td>
      <td>Thornton</td>
      <td>@fat</td>
    </tr>
    <tr>
      <th scope="row">3</th>
      <td>John</td>
      <td>Doe</td>
      <td>@social</td>
    </tr>
  </tbody>
</table>
</div>
<script>
  new BootstrapTableEnhancer().enhance('rounded-table');
</script>
```

### Custom CSS classes

Override the add-on's classes after loading `enhanced-bootstrap-table.css`. Scope menu rules to table headers so other dropdowns on the page are unaffected:

```css
/* Filter count badge in a column header */
.filter-badge {
  font-size: 0.75em;
  margin-left: 5px;
}

/* Column menus only, not every dropdown on the page */
.table th .dropdown-menu {
  min-width: 280px;
}

/* Resize handle */
.resizable-table th .resize-handle:hover {
  border-right-color: var(--bs-primary) !important;
}
```

## Files

- [enhanced-bootstrap-table.css](enhanced-bootstrap-table.css) — table, menu and resize-handle styles
- [enhanced-bootstrap-table.js](enhanced-bootstrap-table.js) — filtering, sorting and column resizing (`BootstrapTableEnhancer`)
- [enhanced-bootstrap-table-json.js](enhanced-bootstrap-table-json.js) — optional JSON data populator (`tableDataPopulator`)
