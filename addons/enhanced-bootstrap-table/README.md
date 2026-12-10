<!-- title: Enhanced Bootstrap Table -->
<!-- lead: Add useful data-table interactions to existing Bootstrap tables: filter values, sort by data type, and resize columns. -->

# Enhanced Bootstrap Table

A powerful, feature-rich enhancement for Bootstrap 5.3 tables that adds advanced searching, filtering, sorting, and column resizing capabilities with a clean, intuitive interface.

- **Advanced filtering:** Dropdown menus with checkbox filters and search functionality
- **Smart sorting:** Data-type aware sorting (text, numbers, dates, currency, etc.)
- **Column resizing:** Drag to resize table columns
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

<!-- Enhanced Table -->
<link rel="stylesheet" href="enhanced-bootstrap-table.css" />
<script src="enhanced-bootstrap-table.js"></script>

<!-- JSON Data Populator (optional) -->
<script src="enhanced-bootstrap-table-json.js"></script>
```

Add a `data-column` to each header, and a `data-type` for type-aware sorting:

```html
<table class="table table-striped table-hover resizable-table" id="my-table">
  <thead class="table-dark">
    <tr>
      <th scope="col" data-column="name" data-type="text">Name</th>
      <th scope="col" data-column="email" data-type="email-address">Email</th>
      <th scope="col" data-column="salary" data-type="currency">Salary</th>
      <th scope="col" data-column="joinDate" data-type="date">Join Date</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>John Smith</td>
      <td>john@example.com</td>
      <td>$75,000</td>
      <td>2022-01-15</td>
    </tr>
    <!-- More rows... -->
  </tbody>
</table>
```

Then enhance the table once the page has loaded:

```html
<script>
document.addEventListener('DOMContentLoaded', function() {
  const tableEnhancer = new BootstrapTableEnhancer();
  tableEnhancer.enhance('my-table');
});
</script>
```

## Configuration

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

### Column configuration

#### Required attributes

| Attribute | Description | Example |
|-----------|-------------|---------|
| `data-column` | Unique identifier for the column | `data-column="firstName"` |

#### Optional attributes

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
// Clear all filters for a table
tableEnhancer.clearAllFilters('table-id');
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

### Custom badge styles

```html
<!-- In your table data -->
<td><span class="badge bg-success">Active</span></td>
<td><span class="badge bg-warning">Pending</span></td>
<td><span class="badge bg-danger">Inactive</span></td>
```

### Custom CSS classes

```css
/* Custom filter badge styling */
.filter-badge {
  font-size: 0.75em;
  margin-left: 5px;
}

/* Custom dropdown menu styling */
.dropdown-menu {
  min-width: 280px;
}

/* Custom resize handle styling */
.resize-handle:hover {
  border-right-color: #your-color !important;
}
```

## Complete example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Enhanced Bootstrap Table Example</title>
  
  <!-- Bootstrap 5.3 CSS -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />
  
  <!-- Bootstrap Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.13.2/font/bootstrap-icons.min.css" />
  
  <!-- Enhanced Table CSS -->
  <link rel="stylesheet" href="enhanced-bootstrap-table.css" />
</head>
<body>
  <div class="container-fluid py-4">
    <div class="row">
      <div class="col-12">
        <h1 class="mb-4">Employee Directory</h1>
        
        <div class="table-container">
          <table class="table table-striped table-hover resizable-table" id="employee-table">
            <thead class="table-dark">
              <tr>
                <th scope="col" data-column="name" data-type="text">Name</th>
                <th scope="col" data-column="email" data-type="email-address">Email</th>
                <th scope="col" data-column="department" data-type="text" data-custom-filters="Engineering,Marketing,Sales,HR,Finance">Department</th>
                <th scope="col" data-column="salary" data-type="currency">Salary</th>
                <th scope="col" data-column="status" data-type="text" data-custom-filters="Active,Pending,Inactive">Status</th>
                <th scope="col" data-column="joinDate" data-type="date">Join Date</th>
                <th scope="col" data-column="isManager" data-type="true-false">Manager</th>
                <th scope="col" data-column="phone" data-type="phone-number">Phone</th>
              </tr>
            </thead>
            <tbody>
              <!-- Data will be populated via JSON -->
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <!-- Bootstrap 5.3 JS -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/js/bootstrap.bundle.min.js"></script>
  
  <!-- Enhanced Table JS -->
  <script src="enhanced-bootstrap-table.js"></script>
  
  <!-- JSON Data Populator -->
  <script src="enhanced-bootstrap-table-json.js"></script>

  <script>
    document.addEventListener('DOMContentLoaded', function() {
      // Initialize table enhancer
      const tableEnhancer = new BootstrapTableEnhancer();
      tableEnhancer.enhance('employee-table');

      // Sample data
      const employees = [
        {
          name: "John Smith",
          email: "john.smith@example.com",
          department: "Engineering",
          salary: 85000,
          status: "Active",
          joinDate: "2022-01-15",
          isManager: true,
          phone: "5551234567"
        },
        {
          name: "Sarah Johnson",
          email: "sarah.johnson@example.com",
          department: "Marketing",
          salary: 65000,
          status: "Active",
          joinDate: "2021-11-03",
          isManager: false,
          phone: "5552345678"
        }
      ];

      // Populate table with data
      tableDataPopulator.populateTable('employee-table', employees, {
        badgeColumn: 'status',
        badgeMapping: {
          'Active': 'bg-success',
          'Pending': 'bg-warning',
          'Inactive': 'bg-danger'
        }
      });
    });
  </script>
</body>
</html>
```

## Files

- [enhanced-bootstrap-table.css](enhanced-bootstrap-table.css) — table, menu and resize-handle styles
- [enhanced-bootstrap-table.js](enhanced-bootstrap-table.js) — filtering, sorting and column resizing (`BootstrapTableEnhancer`)
- [enhanced-bootstrap-table-json.js](enhanced-bootstrap-table-json.js) — optional JSON data populator (`tableDataPopulator`)
