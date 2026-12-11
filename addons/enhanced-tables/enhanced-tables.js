/*!
 * Enhanced Tables Addon JS v1.0.0
 * https://github.com/cmrodican/bootstrap-addons/tree/main/addons/enhanced-tables
 * Licensed under GNU GPL 2.0 License
 * Compatible with Bootstrap 5.3+ and Bootswatch themes
 */
        class EnhancedTables {
            constructor() {
                this.tables = new Map();
                this.dropdowns = new Map();

                // Close column menus when clicking anywhere else on the page
                document.addEventListener('click', () => this.closeAllDropdowns());
            }

            // Initialize table with enhanced features
            enhance(tableId) {
                const table = document.getElementById(tableId);
                if (!table) {
                    console.error(`Table with ID '${tableId}' not found`);
                    return;
                }
                if (table.hasAttribute('data-enhanced-tables-ready')) {
                    console.warn(`Table '${tableId}' is already enhanced`);
                    return this;
                }
                table.setAttribute('data-enhanced-tables-ready', '');

                const config = {
                    table: table,
                    headers: table.querySelectorAll('thead th[data-column]'),
                    tbody: table.querySelector('tbody'),
                    rows: Array.from(table.querySelectorAll('tbody tr')),
                    originalRows: Array.from(table.querySelectorAll('tbody tr')),
                    filters: {}, // { [column]: { search: string, values: string[] | null } }
                    sortConfig: { column: null, direction: 'asc' },
                    emptyRow: this.createEmptyRow(tableId, table)
                };

                this.tables.set(tableId, config);
                this.dropdowns.set(tableId, {});
                this.initializeHeaders(tableId);
                this.initializeResizing(tableId);
                this.updateRowCount(tableId);
                return this;
            }

            // Row shown when the filters hide every row
            createEmptyRow(tableId, table) {
                const headerRow = table.tHead && table.tHead.rows[0];
                const columns = headerRow ? Array.from(headerRow.cells).reduce((n, cell) => n + cell.colSpan, 0) : 1;

                const row = document.createElement('tr');
                row.className = 'enhanced-tables-empty-row';
                row.innerHTML = `
                    <td colspan="${columns}" class="text-center text-body-secondary py-4">
                        No matching rows.
                        <button type="button" class="btn btn-link btn-sm p-0 align-baseline">Clear filters</button>
                    </td>
                `;
                row.querySelector('button').addEventListener('click', () => this.clearFilters(tableId));
                return row;
            }

            // Write "Showing X of Y rows" into the element named by the table's data-row-count selector
            updateRowCount(tableId) {
                const config = this.tables.get(tableId);
                const selector = config.table.getAttribute('data-row-count');
                const target = selector && document.querySelector(selector);
                if (!target) return;

                const shown = config.rows.length;
                const total = config.originalRows.length;
                target.textContent = shown === total
                    ? `${total} ${total === 1 ? 'row' : 'rows'}`
                    : `Showing ${shown} of ${total} rows`;
            }

            // Build each header: a sort button (title + chevron) and an icon group (type icon + menu button)
            initializeHeaders(tableId) {
                const config = this.tables.get(tableId);

                config.headers.forEach(header => {
                    const column = header.getAttribute('data-column');
                    const dataType = header.getAttribute('data-type') || 'default';
                    const title = header.textContent.trim();
                    const typeIcon = this.getDataTypeIcon(dataType);

                    header.innerHTML = `
                        <div class="enhanced-tables-header-content">
                            <button type="button" class="enhanced-tables-sort-btn">
                                <span class="enhanced-tables-header-text"></span>
                                <i class="bi bi-chevron-expand enhanced-tables-sort-indicator" aria-hidden="true"></i>
                            </button>
                            <div class="enhanced-tables-header-icons">
                                ${typeIcon ? `<i class="bi ${typeIcon} enhanced-tables-type-icon" aria-hidden="true"></i>` : ''}
                                <button type="button" class="enhanced-tables-menu-btn">
                                    <i class="bi bi-arrow-down-short" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                    `;

                    const sortBtn = header.querySelector('.enhanced-tables-sort-btn');
                    const menuBtn = header.querySelector('.enhanced-tables-menu-btn');
                    header.querySelector('.enhanced-tables-header-text').textContent = title;
                    sortBtn.title = `Sort by ${title}`;
                    menuBtn.setAttribute('aria-label', `${title} options`);

                    sortBtn.addEventListener('click', () => this.cycleSort(tableId, column));
                    menuBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.toggleDropdown(tableId, column);
                    });

                    this.createDropdown(tableId, header, column, dataType, title);
                });
            }

            // Initialize column resizing
            initializeResizing(tableId) {
                const config = this.tables.get(tableId);
                const table = config.table;

                // Check if resizing is enabled
                if (!table.classList.contains('enhanced-tables-resizable') && !table.hasAttribute('data-resizable')) {
                    return;
                }

                config.headers.forEach((header, index) => {
                    // Skip last column
                    if (index === config.headers.length - 1) return;

                    const resizeHandle = document.createElement('div');
                    resizeHandle.className = 'enhanced-tables-resize-handle';
                    header.appendChild(resizeHandle);

                    let startX = 0;
                    let startWidth = 0;

                    // Pointer events cover mouse, touch and pen; capture keeps the drag on the handle
                    resizeHandle.addEventListener('pointerdown', (e) => {
                        startX = e.clientX;
                        startWidth = header.offsetWidth;
                        resizeHandle.setPointerCapture(e.pointerId);
                        resizeHandle.classList.add('enhanced-tables-resizing');
                        e.preventDefault();
                    });

                    resizeHandle.addEventListener('pointermove', (e) => {
                        if (!resizeHandle.hasPointerCapture(e.pointerId)) return;

                        const newWidth = Math.max(50, startWidth + e.clientX - startX); // Minimum width of 50px
                        header.style.width = newWidth + 'px';
                        header.style.minWidth = newWidth + 'px';
                    });

                    resizeHandle.addEventListener('lostpointercapture', () => {
                        resizeHandle.classList.remove('enhanced-tables-resizing');
                    });
                });
            }

            // Get data type icon
            getDataTypeIcon(dataType) {
                const iconMap = {
                    'text': 'bi-fonts',
                    'whole-number': 'bi-123',
                    'decimal': 'bi-calculator',
                    'currency': 'bi-currency-dollar',
                    'date': 'bi-calendar3',
                    'time': 'bi-clock',
                    'true-false': 'bi-check2-square',
                    'phone-number': 'bi-telephone',
                    'email-address': 'bi-envelope',
                    'default': null
                };
                return iconMap[dataType] || null;
            }

            // Create dropdown menu for column
            createDropdown(tableId, header, column, dataType, title) {
                const sortConfig = this.getSortConfig(dataType);

                const dropdownDiv = document.createElement('div');
                dropdownDiv.className = 'dropdown enhanced-tables-column-menu';

                const dropdownMenu = document.createElement('div');
                dropdownMenu.className = 'dropdown-menu shadow';
                dropdownMenu.innerHTML = `
                    <div class="px-3 py-2">
                        <h6 class="dropdown-header px-0 mb-3"></h6>

                        <!-- Sort Section: applies immediately -->
                        <div class="enhanced-tables-menu-section">
                            <div class="d-grid gap-2">
                                <button type="button" class="btn btn-outline-primary btn-sm" data-action="sort" data-direction="asc">
                                    <i class="bi ${sortConfig.ascIcon}"></i> ${sortConfig.ascLabel}
                                </button>
                                <button type="button" class="btn btn-outline-primary btn-sm" data-action="sort" data-direction="desc">
                                    <i class="bi ${sortConfig.descIcon}"></i> ${sortConfig.descLabel}
                                </button>
                            </div>
                        </div>

                        <!-- Search Section -->
                        <div class="enhanced-tables-menu-section">
                            <label class="form-label small fw-semibold mb-2">Search</label>
                            <input type="text" class="form-control form-control-sm" data-action="search">
                        </div>

                        <!-- Filter Section -->
                        <div class="enhanced-tables-menu-section">
                            <label class="form-label small fw-semibold mb-2">Filter</label>
                            <div class="enhanced-tables-filters"></div>
                        </div>

                        <!-- Action Buttons: OK applies search and filter -->
                        <div class="d-flex justify-content-end gap-2">
                            <button type="button" class="btn btn-outline-secondary btn-sm" data-action="cancel">Cancel</button>
                            <button type="button" class="btn btn-primary btn-sm" data-action="ok">OK</button>
                        </div>
                    </div>
                `;
                dropdownMenu.querySelector('.dropdown-header').textContent = title;
                dropdownMenu.querySelector('[data-action="search"]').placeholder = `Search ${title.toLowerCase()}...`;

                dropdownDiv.appendChild(dropdownMenu);
                header.appendChild(dropdownDiv);
                this.dropdowns.get(tableId)[column] = dropdownMenu;

                this.populateFilterOptions(tableId, column, header.getAttribute('data-custom-filters'));
                this.addDropdownEventListeners(tableId, column, dropdownMenu);
            }

            // Get sort configuration based on data type
            getSortConfig(dataType) {
                const configs = {
                    'default': {
                        ascLabel: 'A to Z',
                        descLabel: 'Z to A',
                        ascIcon: 'bi-sort-alpha-down',
                        descIcon: 'bi-sort-alpha-up'
                    },
                    'text': {
                        ascLabel: 'A to Z',
                        descLabel: 'Z to A',
                        ascIcon: 'bi-sort-alpha-down',
                        descIcon: 'bi-sort-alpha-up'
                    },
                    'whole-number': {
                        ascLabel: 'Smallest to Largest',
                        descLabel: 'Largest to Smallest',
                        ascIcon: 'bi-sort-numeric-down',
                        descIcon: 'bi-sort-numeric-up'
                    },
                    'decimal': {
                        ascLabel: 'Smallest to Largest',
                        descLabel: 'Largest to Smallest',
                        ascIcon: 'bi-sort-numeric-down',
                        descIcon: 'bi-sort-numeric-up'
                    },
                    'currency': {
                        ascLabel: 'Lowest to Highest',
                        descLabel: 'Highest to Lowest',
                        ascIcon: 'bi-sort-numeric-down',
                        descIcon: 'bi-sort-numeric-up'
                    },
                    'date': {
                        ascLabel: 'Oldest to Newest',
                        descLabel: 'Newest to Oldest',
                        ascIcon: 'bi-sort-down',
                        descIcon: 'bi-sort-up'
                    },
                    'time': {
                        ascLabel: 'Earliest to Latest',
                        descLabel: 'Latest to Earliest',
                        ascIcon: 'bi-sort-down',
                        descIcon: 'bi-sort-up'
                    },
                    'true-false': {
                        ascLabel: 'False to True',
                        descLabel: 'True to False',
                        ascIcon: 'bi-sort-down',
                        descIcon: 'bi-sort-up'
                    },
                    'phone-number': {
                        ascLabel: 'A to Z',
                        descLabel: 'Z to A',
                        ascIcon: 'bi-sort-alpha-down',
                        descIcon: 'bi-sort-alpha-up'
                    },
                    'email-address': {
                        ascLabel: 'A to Z',
                        descLabel: 'Z to A',
                        ascIcon: 'bi-sort-alpha-down',
                        descIcon: 'bi-sort-alpha-up'
                    }
                };

                return configs[dataType] || configs['default'];
            }

            // Find a column's header cell
            getHeader(config, column) {
                return Array.from(config.headers).find(h => h.getAttribute('data-column') === column);
            }

            // A cell's text, preferring a badge inside it (e.g. status columns)
            cellText(row, columnIndex) {
                const cell = row.cells[columnIndex];
                if (!cell) return '';
                return (cell.querySelector('.badge') || cell).textContent.trim();
            }

            // The value checkboxes in a menu, excluding "Select All"
            filterCheckboxes(dropdown) {
                return Array.from(dropdown.querySelectorAll('.enhanced-tables-filters input:not([data-select-all])'));
            }

            // Populate filter checkboxes
            populateFilterOptions(tableId, column, customFilters) {
                const config = this.tables.get(tableId);
                const dropdown = this.dropdowns.get(tableId)[column];
                const container = dropdown.querySelector('.enhanced-tables-filters');
                const columnIndex = this.getHeader(config, column).cellIndex;

                let values;
                if (customFilters) {
                    values = customFilters.split(',').map(v => v.trim());
                } else {
                    values = new Set(config.originalRows.map(row => this.cellText(row, columnIndex)).filter(Boolean));
                    values = Array.from(values).sort();
                }

                const addCheckbox = (value, id) => {
                    const item = document.createElement('div');
                    item.className = 'form-check enhanced-tables-filter-item';
                    const input = document.createElement('input');
                    input.className = 'form-check-input';
                    input.type = 'checkbox';
                    input.id = id;
                    input.checked = true;
                    input.setAttribute('value', value);
                    const label = document.createElement('label');
                    label.className = 'form-check-label';
                    label.htmlFor = id;
                    label.textContent = value;
                    item.append(input, label);
                    container.appendChild(item);
                    return { input, label };
                };

                const idPrefix = `${tableId}-${column}-filter`;
                const selectAll = addCheckbox('Select All', `${idPrefix}-all`);
                selectAll.input.setAttribute('data-select-all', '');
                selectAll.label.classList.add('fw-semibold');
                values.forEach((value, index) => addCheckbox(value, `${idPrefix}-${index}`));

                selectAll.input.addEventListener('change', () => {
                    this.filterCheckboxes(dropdown).forEach(cb => { cb.checked = selectAll.input.checked; });
                });
                this.filterCheckboxes(dropdown).forEach(cb => {
                    cb.addEventListener('change', () => this.updateSelectAllCheckbox(dropdown));
                });
            }

            // Add event listeners to dropdown elements
            addDropdownEventListeners(tableId, column, dropdownMenu) {
                // Sort buttons apply straight away
                dropdownMenu.querySelectorAll('[data-action="sort"]').forEach(button => {
                    button.addEventListener('click', () => {
                        this.setSort(tableId, column, button.getAttribute('data-direction'));
                        this.closeAllDropdowns();
                    });
                });

                // OK applies the search box and checkboxes
                dropdownMenu.querySelector('[data-action="ok"]').addEventListener('click', () => {
                    this.applyColumnFilter(tableId, column);
                    this.closeAllDropdowns();
                });

                // Cancel just closes: the menu is re-synced from the applied state each time it opens
                dropdownMenu.querySelector('[data-action="cancel"]').addEventListener('click', () => {
                    this.closeAllDropdowns();
                });

                // Prevent dropdown from closing when clicking inside
                dropdownMenu.addEventListener('click', (e) => {
                    e.stopPropagation();
                });

                // Keyboard: Escape cancels, Enter presses OK (a focused button keeps its own Enter),
                // and typing a character anywhere in the menu goes to the search box
                const searchInput = dropdownMenu.querySelector('[data-action="search"]');
                dropdownMenu.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') {
                        e.preventDefault();
                        this.closeAllDropdowns();
                    } else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
                        e.preventDefault();
                        dropdownMenu.querySelector('[data-action="ok"]').click();
                    } else if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey && e.target !== searchInput) {
                        searchInput.focus(); // the keypress then lands in the search box
                    }
                });
            }

            // Read a column menu's search box and checkboxes into the table's filters
            applyColumnFilter(tableId, column) {
                const config = this.tables.get(tableId);
                const dropdown = this.dropdowns.get(tableId)[column];
                const search = dropdown.querySelector('[data-action="search"]').value.trim();
                const checkboxes = this.filterCheckboxes(dropdown);
                const checked = checkboxes.filter(cb => cb.checked).map(cb => cb.value);
                const values = checked.length === checkboxes.length ? null : checked;

                if (search || values) {
                    config.filters[column] = { search, values };
                } else {
                    delete config.filters[column];
                }

                this.updateFilterBadge(tableId, column, column in config.filters);
                this.applyFilters(tableId);
            }

            // Make a column menu's controls match the applied filter and sort
            syncDropdown(tableId, column) {
                const config = this.tables.get(tableId);
                const dropdown = this.dropdowns.get(tableId)[column];
                const filter = config.filters[column] || { search: '', values: null };

                dropdown.querySelector('[data-action="search"]').value = filter.search;
                this.filterCheckboxes(dropdown).forEach(cb => {
                    cb.checked = !filter.values || filter.values.includes(cb.value);
                });
                this.updateSelectAllCheckbox(dropdown);

                dropdown.querySelectorAll('[data-action="sort"]').forEach(btn => {
                    const active = config.sortConfig.column === column &&
                        config.sortConfig.direction === btn.getAttribute('data-direction');
                    btn.classList.toggle('btn-primary', active);
                    btn.classList.toggle('btn-outline-primary', !active);
                });
            }

            // Update select all checkbox state
            updateSelectAllCheckbox(dropdown) {
                const selectAllCheckbox = dropdown.querySelector('[data-select-all]');
                const checkboxes = this.filterCheckboxes(dropdown);
                const checkedCount = checkboxes.filter(cb => cb.checked).length;

                selectAllCheckbox.checked = checkedCount === checkboxes.length;
                selectAllCheckbox.indeterminate = checkedCount > 0 && checkedCount < checkboxes.length;
            }

            // Toggle dropdown visibility
            toggleDropdown(tableId, column) {
                const dropdown = this.dropdowns.get(tableId)[column];
                const wasOpen = dropdown.classList.contains('show');
                this.closeAllDropdowns();

                if (!wasOpen) {
                    this.syncDropdown(tableId, column);
                    dropdown.classList.add('show');

                    // Focus the search box, caret at the end, so typing goes straight into it
                    const searchInput = dropdown.querySelector('[data-action="search"]');
                    searchInput.focus();
                    searchInput.setSelectionRange(searchInput.value.length, searchInput.value.length);
                }
            }

            // Close all open dropdowns
            closeAllDropdowns() {
                this.dropdowns.forEach(tableDropdowns => {
                    Object.values(tableDropdowns).forEach(dropdown => {
                        if (!dropdown.classList.contains('show')) return;

                        // If focus was inside the menu, hand it back to the menu's header button
                        if (dropdown.contains(document.activeElement)) {
                            dropdown.closest('th').querySelector('.enhanced-tables-menu-btn').focus();
                        }
                        dropdown.classList.remove('show');
                    });
                });
            }

            // Header click: ascending → descending → unsorted
            cycleSort(tableId, column) {
                const { sortConfig } = this.tables.get(tableId);

                if (sortConfig.column !== column) {
                    this.setSort(tableId, column, 'asc');
                } else if (sortConfig.direction === 'asc') {
                    this.setSort(tableId, column, 'desc');
                } else {
                    this.setSort(tableId, null);
                }
            }

            // Set (or clear, with column null) the sort and redraw
            setSort(tableId, column, direction = 'asc') {
                const config = this.tables.get(tableId);
                config.sortConfig = { column, direction };
                this.updateSortIndicators(tableId);
                this.applyFilters(tableId);
            }

            // Parse value based on data type
            parseValue(value, dataType) {
                switch (dataType) {
                    case 'whole-number':
                        return parseInt(value.replace(/[^\d-]/g, '')) || 0;
                    case 'decimal':
                        return parseFloat(value.replace(/[^\d.-]/g, '')) || 0;
                    case 'currency':
                        return parseFloat(value.replace(/[$,]/g, '')) || 0;
                    case 'date':
                        return new Date(value);
                    case 'time':
                        const today = new Date();
                        const timeMatch = value.match(/(\d{1,2}):(\d{2})(?:\s*(AM|PM))?/i);
                        if (timeMatch) {
                            let hours = parseInt(timeMatch[1]);
                            const minutes = parseInt(timeMatch[2]);
                            const period = timeMatch[3];

                            if (period && period.toUpperCase() === 'PM' && hours !== 12) {
                                hours += 12;
                            } else if (period && period.toUpperCase() === 'AM' && hours === 12) {
                                hours = 0;
                            }

                            return new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes);
                        }
                        return new Date();
                    case 'true-false':
                        const normalized = value.toLowerCase().trim();
                        return ['true', 'yes', '1', 'on', 'enabled'].includes(normalized);
                    case 'phone-number':
                        return value.replace(/[^\d]/g, ''); // Remove all non-digits for comparison
                    case 'email-address':
                        return value.toLowerCase();
                    default:
                        return value;
                }
            }

            // Filter the original rows, then sort (unsorted keeps the original order) and redraw
            applyFilters(tableId) {
                const config = this.tables.get(tableId);
                const active = Object.entries(config.filters).map(([column, filter]) => ({
                    index: this.getHeader(config, column).cellIndex,
                    search: (filter.search || '').toLowerCase(),
                    values: filter.values
                }));

                config.rows = config.originalRows.filter(row => active.every(({ index, search, values }) => {
                    const text = this.cellText(row, index);
                    return text.toLowerCase().includes(search) && (!values || values.includes(text));
                }));

                if (config.sortConfig.column) {
                    this.applySorting(tableId);
                } else {
                    this.updateTableDisplay(tableId);
                }
            }

            // Apply sorting
            applySorting(tableId) {
                const config = this.tables.get(tableId);
                const { column, direction } = config.sortConfig;

                if (!column) return;

                const header = this.getHeader(config, column);
                const columnIndex = header.cellIndex;
                const dataType = header.getAttribute('data-type') || 'default';

                config.rows.sort((a, b) => {
                    const aVal = this.parseValue(this.cellText(a, columnIndex), dataType);
                    const bVal = this.parseValue(this.cellText(b, columnIndex), dataType);

                    let result;
                    if (typeof aVal === 'number' && typeof bVal === 'number') {
                        result = aVal - bVal;
                    } else if (aVal instanceof Date && bVal instanceof Date) {
                        // Empty or unreadable dates go last in either direction
                        const aInvalid = isNaN(aVal), bInvalid = isNaN(bVal);
                        if (aInvalid || bInvalid) return aInvalid - bInvalid;
                        result = aVal - bVal;
                    } else if (typeof aVal === 'boolean' && typeof bVal === 'boolean') {
                        result = aVal === bVal ? 0 : aVal ? 1 : -1;
                    } else {
                        result = aVal.toString().localeCompare(bVal.toString());
                    }

                    return direction === 'desc' ? -result : result;
                });

                this.updateTableDisplay(tableId);
            }

            // Update table display
            updateTableDisplay(tableId) {
                const config = this.tables.get(tableId);
                const showEmpty = config.rows.length === 0 && config.originalRows.length > 0;
                config.tbody.replaceChildren(...config.rows, ...(showEmpty ? [config.emptyRow] : []));
                this.updateRowCount(tableId);
            }

            // Show the sort state on every header's chevron and aria-sort
            updateSortIndicators(tableId) {
                const { headers, sortConfig } = this.tables.get(tableId);

                headers.forEach(header => {
                    const indicator = header.querySelector('.enhanced-tables-sort-indicator');
                    const direction = header.getAttribute('data-column') === sortConfig.column ? sortConfig.direction : null;

                    if (direction) {
                        indicator.className = `bi enhanced-tables-sort-indicator active ${direction === 'asc' ? 'bi-chevron-up' : 'bi-chevron-down'}`;
                        header.setAttribute('aria-sort', direction === 'asc' ? 'ascending' : 'descending');
                    } else {
                        indicator.className = 'bi bi-chevron-expand enhanced-tables-sort-indicator';
                        header.removeAttribute('aria-sort');
                    }
                });
            }

            // Update filter badge
            updateFilterBadge(tableId, column, hasFilters) {
                const config = this.tables.get(tableId);
                const header = this.getHeader(config, column);

                // Remove existing badge
                const existingBadge = header.querySelector('.enhanced-tables-filter-badge');
                if (existingBadge) {
                    existingBadge.remove();
                }

                // Add new badge if there are filters
                if (hasFilters) {
                    const badge = document.createElement('span');
                    badge.className = 'badge bg-primary enhanced-tables-filter-badge';
                    badge.textContent = '●';
                    badge.title = 'Filtered';
                    const headerIcons = header.querySelector('.enhanced-tables-header-icons');
                    headerIcons.insertBefore(badge, headerIcons.firstChild);
                }
            }

            // Clear filter for specific column
            clearColumnFilter(tableId, column) {
                const config = this.tables.get(tableId);
                delete config.filters[column];
                this.updateFilterBadge(tableId, column, false);
                this.applyFilters(tableId);
                this.closeAllDropdowns();
            }

            // Clear every column's filter, keeping the sort
            clearFilters(tableId) {
                const config = this.tables.get(tableId);
                config.filters = {};
                Object.keys(this.dropdowns.get(tableId)).forEach(column => {
                    this.updateFilterBadge(tableId, column, false);
                });
                this.applyFilters(tableId);
                this.closeAllDropdowns();
            }

            // Clear all filters and sorting for table
            clearAllFilters(tableId) {
                const config = this.tables.get(tableId);
                config.sortConfig = { column: null, direction: 'asc' };
                this.updateSortIndicators(tableId);
                this.clearFilters(tableId);
            }
        }

        // Shared instance for tables marked with data-enhanced-tables
        const enhancedTables = new EnhancedTables();

        // Enhance every <table data-enhanced-tables> on the page (tables without an id get one)
        const enhanceMarkedTables = () => {
            let n = 1;
            document.querySelectorAll('table[data-enhanced-tables]:not([data-enhanced-tables-ready])').forEach(table => {
                while (!table.id) {
                    if (!document.getElementById(`enhanced-tables-${n}`)) table.id = `enhanced-tables-${n}`;
                    n++;
                }
                enhancedTables.enhance(table.id);
            });
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', enhanceMarkedTables);
        } else {
            enhanceMarkedTables();
        }
