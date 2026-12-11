/*!
 * Bootstrap Appmenu Addon JS v2.0.0
 * https://github.com/cmrodican/bootstrap-addons
 * Licensed under GNU GPL 2.0 License
 * Compatible with Bootstrap 5.3
 * 
 * Features:
 * - Desktop-style menu interaction with hover switching
 * - Click-drag-release behavior
 * - Full keyboard navigation (Alt, Arrow keys, Enter, Escape)
 * - Keyboard shortcuts with visual display
 * - Clipboard operations (Cut, Copy, Paste, Select All)
 * - Floating Find bar (Edit > Find, Ctrl+F)
 * - Focus preservation for editable elements
 */


(() => {

// ===============================================
// 1. APPLICATION DATA (The "JSON" configuration)
// ===============================================

/**
 * Settings. Override any of these by defining window.appmenuSettings
 * before this script loads, for example:
 *   <script>window.appmenuSettings = { findShortcut: false };</script>
 */
const appmenuSettings = Object.assign({
    // true: Ctrl+F opens the Appmenu Find bar.
    // false: Ctrl+F is left to the browser's own Find; Edit > Find still works.
    findShortcut: true,
    // CSS selector for the element Find searches. null searches the whole page.
    // The menu bar, the Find bar and modals are never searched.
    searchArea: null
}, window.appmenuSettings || {});

const menuData = [
    {
        label: "File",
        items: [
            { label: "New", action: "logAction", shortcut: "Ctrl + N" },
            { label: "Open", action: "logAction", shortcut: "Ctrl + O" },
            { label: "Save", action: "logAction", shortcut: "Ctrl + S" },
            { label: "---", separator: true },
            { label: "Close", action: "closeApplication", shortcut: "Ctrl + W" }
        ]
    },
    {
        label: "Edit",
        items: [
            // nativeShortcut: the shortcut is shown in the menu but left to the browser
            { label: "Cut", action: "performCut", shortcut: "Ctrl + X", nativeShortcut: true },
            { label: "Copy", action: "performCopy", shortcut: "Ctrl + C", nativeShortcut: true },
            { label: "Paste", action: "performPaste", shortcut: "Ctrl + V", nativeShortcut: true },
            { label: "---", separator: true },
            { label: "Select All", action: "selectAllGlobal", shortcut: "Ctrl + A", nativeShortcut: true },
            { label: "---", separator: true },
            { label: "Find", action: "openFind", shortcut: appmenuSettings.findShortcut ? "Ctrl + F" : undefined }
        ]
    },
    {
        label: "View",
        items: [
            { label: "Zoom In", action: "zoomIn", shortcut: "Ctrl + +" },
            { label: "Zoom Out", action: "zoomOut", shortcut: "Ctrl + -" },
            { label: "---", separator: true },
            { label: "Full Screen", action: "toggleFullScreen", shortcut: "F11" }
        ]
    },
    {
        label: "Help",
        items: [
            { label: "Documentation", action: "logAction", id: "appmenu-doc-link", shortcut: "F1" },
            { label: "About", modal: "appmenu-about-modal", shortcut: "F2" } 
        ]
    }
];

// Data for the About Modal (from previous exchange)
const aboutData = {
    "modalTitle": "About Sample Application",
    "appTitle": "Sample Application",
    "appVersion": "1.0.0",
    "aboutContent": "This sample application provides a demonstration of Appmenu Addon for Javascript by Chaotix..",
    "aboutLinkText": "Learn more",
    "aboutLinkUrl": "#",
    "componentsContent": "Includes: Bootstrap, Custom JS Menu, Modal structure.",
    "authorsContent": "Created by Chaotix.  Contributors: OpenAI's ChatGPT and CLAUDE AI."
};


// ===============================================
// 2. CORE UTILITY FUNCTIONS
// ===============================================

/** Menu actions, by the name used in menuData's action property. Add your own with appmenu.actions.name = function (action, label) { ... }. */
const actions = {};

let currentZoom = 100;
// Ensure zoomLevelSpan and statusLog are only accessed after DOMContentLoaded
// by checking them inside the functions, though they are declared globally for scope.
let zoomLevelSpan;
let statusLog;
let lastEditableFocus = null; // Track last focused editable element

// Helper function to check if element is editable
function isEditable(el) {
    if (!el) return false;
    const tag = el.tagName;
    return el.isContentEditable || tag === 'INPUT' || tag === 'TEXTAREA';
}

// True for <input> and <textarea>, whose selected text lives in selectionStart/End
function isTextField(el) {
    return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
}

let lastEditableRange = null; // Last selection inside a contenteditable element
let menuReturnTarget = null;  // Editable element that lost focus to the menu bar

// Track last focused editable element (the Find bar's own input doesn't count)
document.addEventListener('focusin', (e) => {
    if (isEditable(e.target) && !e.target.closest('#appmenu-find-bar')) {
        lastEditableFocus = e.target;
    }
    // Focus moved somewhere other than the menu bar: nothing to return to
    if (!e.target.closest('#appmenu')) menuReturnTarget = null;
});

// Opening a menu moves focus into the menu bar (Bootstrap focuses the menu's
// heading, and keyboard navigation focuses menus and items). Remember the
// editable element that lost focus that way, so Edit actions can return to it.
document.addEventListener('focusout', (e) => {
    if (!isEditable(e.target) || e.target.closest('#appmenu-find-bar')) return;
    const to = e.relatedTarget;
    menuReturnTarget = to && to.closest('#appmenu') ? e.target : null;
});

// Remember the selection inside a contenteditable element, so it can be
// restored after keyboard menu navigation moves focus into the menu bar
document.addEventListener('selectionchange', () => {
    const sel = window.getSelection();
    if (!sel.rangeCount || !lastEditableFocus || !lastEditableFocus.isContentEditable) return;
    if (lastEditableFocus.contains(sel.anchorNode)) {
        lastEditableRange = sel.getRangeAt(0).cloneRange();
    }
});

/**
 * Opening a menu moves focus into the menu bar. When an Edit action runs from
 * there, put focus and selection back in the editable element the user was
 * working in, if focus went straight from it to the menu bar. If the user had
 * clicked elsewhere first (for example to select page text), nothing is restored.
 */
function restoreEditableFocus() {
    const active = document.activeElement;
    const target = menuReturnTarget;
    if (!active || !active.closest('#appmenu')) return;
    if (!target || !target.isConnected) return;

    target.focus(); // inputs and textareas keep their own selection
    if (target.isContentEditable && lastEditableRange && target.contains(lastEditableRange.startContainer)) {
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(lastEditableRange);
    }
}

/** Returns the selected text, reading inputs and textareas directly. */
function getSelectedText() {
    const el = document.activeElement;
    if (isTextField(el)) {
        try {
            return el.value.slice(el.selectionStart, el.selectionEnd);
        } catch {
            return ''; // input types such as email and number have no selection API
        }
    }
    return window.getSelection().toString();
}

/** Shortens text for display in the status line. */
function preview(text) {
    return text.length > 30 ? `${text.substring(0, 30)}...` : text;
}

/**
 * Generic handler to route menu clicks to specific functions.
 * The action name is passed as a string from the menuData and looked up in actions. The function
 * receives the action name and the menu item's label, for example
 * ('logAction', 'New'), so one function can serve several items.
 */
function handleMenuAction(action, label) {
    if (typeof actions[action] === 'function') {
        actions[action](action, label);
    } else {
        logStatus(`Action not implemented: ${action}`);
    }
}

/**
 * Logs status messages to the UI. The message is inserted as text, so copied
 * or pasted content containing markup is shown, not rendered.
 */
function logStatus(message, label = `${new Date().toLocaleTimeString()}:`) {
    // We ensure statusLog is available before logging
    if (!statusLog) statusLog = document.getElementById('appmenu-status');
    if (statusLog) {
        const strong = document.createElement('strong');
        strong.textContent = label;
        statusLog.replaceChildren(strong, ` ${message}`);
    }
}

/** Toggles the application into or out of full-screen mode. */
actions.toggleFullScreen = function() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().then(() => {
            logStatus('Entered Full Screen Mode');
        }).catch(err => {
            logStatus(`Error attempting to enable full-screen: ${err.message} (Check browser restrictions)`);
        });
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen().then(() => {
                logStatus('Exited Full Screen Mode');
            });
        }
    }
};

/** Simulates closing the application (or perhaps reloading the page). */
actions.closeApplication = function() {
    logStatus('Application Closed (Simulated - No action taken in this environment)');
    // In a real application, this might close a window or navigate away.
};

/** Cuts the selection: removes it from an editable element, or copies non-editable text. */
actions.performCut = async function() {
    restoreEditableFocus();
    const selected = getSelectedText();
    if (!selected) {
        logStatus('Cut: no text selected');
        return;
    }

    const el = document.activeElement;
    if (isEditable(el)) {
        // execCommand('cut') removes the text and keeps the browser's undo history
        const ok = document.execCommand('cut');
        if (ok) {
            logStatus(`Cut successful: "${preview(selected)}"`);
        } else {
            // Fallback: copy to clipboard
            try {
                if (navigator.clipboard?.writeText) {
                    await navigator.clipboard.writeText(selected);
                    logStatus(`Cut fallback → Copied: "${preview(selected)}"`);
                } else {
                    logStatus('Cut fallback failed');
                }
            } catch {
                logStatus('Cut failed. Please use Ctrl/Cmd+X.');
            }
        }
        return;
    }

    // Non-editable selection: cannot cut; copy instead
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(selected);
            logStatus(`Cut not possible on non-editable → Copied: "${preview(selected)}"`);
        } else {
            const ok = document.execCommand('copy');
            logStatus(ok ? `Cut not possible → Copied: "${preview(selected)}"` : 'Cut failed');
        }
    } catch {
        logStatus('Cut failed. Please use Ctrl/Cmd+X.');
    }
};

/** Selects all text in the active element or entire page. */
actions.selectAllGlobal = function() {
    restoreEditableFocus();
    const el = document.activeElement;

    if (isEditable(el)) {
        if (isTextField(el)) {
            el.select();
            logStatus('Select All: input/textarea selected');
        } else {
            const range = document.createRange();
            range.selectNodeContents(el);
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
            logStatus('Select All: contenteditable selected');
        }
        return;
    }

    // Select entire page content
    const range = document.createRange();
    range.selectNodeContents(document.body);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    logStatus('Select All: entire page selected');
};

/** Copies the selected text to the clipboard. */
actions.performCopy = async function() {
    restoreEditableFocus();
    const selected = getSelectedText();
    if (!selected) {
        logStatus('Copy: no text selected');
        return;
    }

    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(selected);
            logStatus(`Copy successful: "${preview(selected)}"`);
        } else {
            const ok = document.execCommand('copy');
            logStatus(ok ? `Copy successful: "${preview(selected)}"` : 'Copy failed');
        }
    } catch {
        logStatus('Copy failed. Please use Ctrl/Cmd+C.');
    }
};

/** Pastes clipboard text into the focused (or last focused) editable element. */
actions.performPaste = async function() {
    restoreEditableFocus();
    // Prefer current active editable; otherwise fallback to lastEditableFocus
    let el = document.activeElement;
    if (!isEditable(el)) {
        el = lastEditableFocus;
    }

    if (!isEditable(el) || !el.isConnected) {
        logStatus('Paste not allowed: click in a text field or editable area first');
        return;
    }

    try {
        if (navigator.clipboard?.readText) {
            const text = await navigator.clipboard.readText();

            if (isTextField(el)) {
                const start = el.selectionStart ?? el.value.length;
                const end = el.selectionEnd ?? el.value.length;
                el.setRangeText(text, start, end, 'end');
                // setRangeText doesn't fire input events; let frameworks and listeners know
                el.dispatchEvent(new Event('input', { bubbles: true }));
            } else {
                el.focus();
                document.execCommand('insertText', false, text);
            }

            logStatus(`Paste successful: "${preview(text)}"`);
        } else {
            logStatus('Paste failed: Clipboard API unavailable; use Ctrl+V');
        }
    } catch {
        logStatus('Paste failed (permissions or empty clipboard). Use Ctrl+V');
    }
};

/** Increases the simulated zoom level. */
actions.zoomIn = function() {
    if (!zoomLevelSpan) zoomLevelSpan = document.getElementById('appmenu-zoom-level');
    currentZoom += 10;
    if (currentZoom > 200) currentZoom = 200; // Cap zoom
    document.body.style.zoom = currentZoom + '%';
    if (zoomLevelSpan) zoomLevelSpan.textContent = currentZoom + '%';
    logStatus(`Zoom In: ${currentZoom}%`);
};

/** Decreases the simulated zoom level. */
actions.zoomOut = function() {
    if (!zoomLevelSpan) zoomLevelSpan = document.getElementById('appmenu-zoom-level');
    currentZoom -= 10;
    if (currentZoom < 50) currentZoom = 50; // Cap zoom
    document.body.style.zoom = currentZoom + '%';
    if (zoomLevelSpan) zoomLevelSpan.textContent = currentZoom + '%';
    logStatus(`Zoom Out: ${currentZoom}%`);
};

/** Logs the menu item that was chosen, by label (New, Open, Save...). */
actions.logAction = function(action, label) {
    logStatus(`Menu Action: ${label || action}`);
};

/** Returns a menu item's label, without the shortcut shown beside it. */
function getMenuItemLabel(item) {
    return item.firstChild ? item.firstChild.textContent.trim() : '';
}


// ===============================================
// 3. MENUBAR GENERATION LOGIC
// ===============================================

/** Helper function to generate <li> elements for a dropdown menu. */
const createDropdownItems = (items) => {
    return items.map(item => {
        if (item.separator) {
            return '<li><hr class="dropdown-divider"></li>';
        }

        // Clicks are handled by one listener on the menu bar (see initializeMenuItemClicks)

        // Set Bootstrap attributes for modal links
        const dataToggleAttr = item.modal ? `data-bs-toggle="modal" data-bs-target="#${item.modal}"` : '';

        // Set ID for specific targeting (like 'appmenu-doc-link')
        const idAttr = item.id ? `id="${item.id}"` : '';

        // Add shortcut display if present
        const shortcutHTML = item.shortcut 
            ? `<span class="keyboard-shortcut">${item.shortcut}</span>` 
            : '';

        // Store the action and shortcut as data attributes for the click and keyboard handlers.
        // Native shortcuts (Cut, Copy, Paste, Select All) are displayed but left to the browser.
        const dataAction = item.action ? `data-action="${item.action}"` : '';
        const dataShortcut = item.shortcut && !item.nativeShortcut ? `data-shortcut="${item.shortcut}"` : '';

        // Generate the dropdown item HTML
        return `<li><a class="dropdown-item" href="#" ${idAttr} ${dataToggleAttr} ${dataAction} ${dataShortcut}>${item.label}${shortcutHTML}</a></li>`;
    }).join('');
};

/** Generates a full Bootstrap menubar using the menuData configuration. */

function generateMenuBar() {
    const appmenuContainer = document.getElementById('appmenu');

    if (!appmenuContainer) {
        console.error('#appmenu element not found!');
        throw new Error('#appmenu element not found');
    }

    // Generate the list of top-level menu items
    const navItems = menuData.map(menu => {
        const dropdownItemsHTML = createDropdownItems(menu.items);

        // Top-level menu structure
        return `
            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle text-dark" href="#" data-bs-toggle="dropdown" aria-expanded="false">${menu.label}</a>
                <ul class="dropdown-menu rounded-0 m-0" style="margin-top: -5px !important">
                    ${dropdownItemsHTML}
                </ul>
            </li>
        `;
    }).join('');


    // Wrap all menu items in the menu bar.
    // navbar, navbar-expand and navbar-nav are Bootstrap's own classes and must keep
    // these names: Bootstrap's layout and dropdown positioning depend on them.
    // The menu bar's own styling hook is appmenu-bar.
    const menuBarHTML = `
        <nav class="navbar navbar-expand bg-white text-dark appmenu-bar" aria-label="Application menu">
            <div class="container-fluid shadow">
                <ul class="navbar-nav me-auto">
                    ${navItems}
                </ul>
            </div>
        </nav>
    `;

    appmenuContainer.innerHTML = menuBarHTML;
}

/**
 * Handles clicks on menu items with one listener on the menu bar.
 * - mousedown is cancelled so clicking an item doesn't take focus (or the text
 *   selection) away from the field the user is editing.
 * - click is cancelled so the href="#" links don't jump to the top of the page.
 */
function initializeMenuItemClicks() {
    const menubar = document.getElementById('appmenu');

    menubar.addEventListener('mousedown', (e) => {
        if (e.target.closest('.dropdown-item')) e.preventDefault();
    });

    menubar.addEventListener('click', (e) => {
        const item = e.target.closest('.dropdown-item');
        if (!item) return;
        e.preventDefault();
        if (item.dataset.action) handleMenuAction(item.dataset.action, getMenuItemLabel(item));
    });
}


// ===============================================
// 4. ABOUT MODAL GENERATION (from previous exchange)
// ===============================================

function createAboutModal() {
    const data = aboutData;
    const container = document.getElementById('appmenu-modal-container');

    if (!container) {
        console.error('appmenu-modal-container element not found!');
        throw new Error('appmenu-modal-container element not found');
    }

    const modalHTML = `
        <div class="modal fade" id="appmenu-about-modal" tabindex="-1" aria-labelledby="appmenu-about-modal-label" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <!-- Modal Header -->
                    <div class="modal-header bg-primary text-white">
                        <h1 class="fs-5" id="appmenu-about-modal-label">${data.modalTitle}</h1>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="border: 2px black solid"></button>
                    </div>
                    
                    <!-- Modal Body -->
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-3">
                                <i class="bi bi-window fs-1 text-primary"></i>
                            </div>
                            <div class="col-9">
                                <h3>${data.appTitle}</h3>
                                <h4 class="fs-6">Version ${data.appVersion}</h4>
                                
                                <!-- Tabs Navigation -->
                                <ul class="nav nav-tabs" id="myTab" role="tablist">
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane" type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true">About</button>
                                    </li>
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane" type="button" role="tab" aria-controls="profile-tab-pane" aria-selected="false">Components</button>
                                    </li>
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link" id="contact-tab" data-bs-toggle="tab" data-bs-target="#contact-tab-pane" type="button" role="tab" aria-controls="contact-tab-pane" aria-selected="false">Authors</button>
                                    </li>
                                </ul>
                                
                                <!-- Tabs Content -->
                                <div class="tab-content" id="myTabContent">
                                    <!-- About Tab -->
                                    <div class="tab-pane fade show active py-3" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab" tabindex="0">
                                        <p>${data.aboutContent}</p>
                                        <a href="${data.aboutLinkUrl}">${data.aboutLinkText}</a>
                                    </div>
                                    <!-- Components Tab -->
                                    <div class="tab-pane fade py-3" id="profile-tab-pane" role="tabpanel" aria-labelledby="profile-tab" tabindex="0">
                                        ${data.componentsContent}
                                    </div>
                                    <!-- Authors Tab -->
                                    <div class="tab-pane fade py-3" id="contact-tab-pane" role="tabpanel" aria-labelledby="contact-tab" tabindex="0">
                                        ${data.authorsContent}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Modal Footer -->
                    <div class="modal-footer">
                        <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    container.innerHTML = modalHTML;
}


// ===============================================
// 5. INITIALIZATION
// ===============================================

// Initialize all dynamic content once the page is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Starting initialization...');

    try {
        // Check if Bootstrap is loaded
        if (typeof bootstrap === 'undefined') {
            throw new Error('Bootstrap library not loaded! Make sure Bootstrap JS is included before this script.');
        }
        console.log('✓ Bootstrap library detected');

        // Initialize global elements once the DOM is ready
        zoomLevelSpan = document.getElementById('appmenu-zoom-level');
        statusLog = document.getElementById('appmenu-status');
        console.log('✓ Global elements initialized');

        generateMenuBar();
        console.log('✓ Menu bar generated');

        createAboutModal();
        console.log('✓ About modal created');

        createFindBar();
        console.log('✓ Find bar created');

        initializeMenuItemClicks();
        console.log('✓ Menu item clicks initialized');

        initializeDesktopMenuHover();
        console.log('✓ Desktop menu hover initialized');

        initializeKeyboardNavigation();
        console.log('✓ Keyboard navigation initialized');

        initializeKeyboardShortcuts();
        console.log('✓ Keyboard shortcuts initialized');

        console.log('✅ All initialization complete!');
    } catch (error) {
        console.error('❌ Initialization error:', error);
        if (statusLog) {
            logStatus(error.message, 'Error:');
            statusLog.classList.remove('alert-info');
            statusLog.classList.add('alert-danger');
        }
    }
});

// ===============================================
// 6. DESKTOP MENU HOVER BEHAVIOR
// ===============================================

/**
 * Initializes desktop-style menu interaction with hover switching
 * and click-drag-release behavior.
 */
function initializeDesktopMenuHover() {
const menubar = document.querySelector('#appmenu');
const dropdownItems = document.querySelectorAll('#appmenu .nav-item.dropdown');

if (!menubar) {
console.error('Menubar not found for hover initialization');
return;
}

if (dropdownItems.length === 0) {
console.warn('No dropdown items found for hover initialization');
return;
}

console.log(`Found ${dropdownItems.length} dropdown items to initialize`);

let menuSystemActive = false;  // True when any menu is open
let mouseIsDown = false;        // True during click-and-drag

// Track global mouse state
document.addEventListener('mousedown', () => { mouseIsDown = true; });
document.addEventListener('mouseup', () => { mouseIsDown = false; });

dropdownItems.forEach((item, index) => {
const dropdownToggle = item.querySelector('.dropdown-toggle');
if (!dropdownToggle) {
    console.warn(`Dropdown toggle not found for item ${index}`);
    return;
}

if (typeof bootstrap === 'undefined') {
    console.error('Bootstrap is not loaded! Cannot initialize dropdowns.');
    return;
}

const bsDropdown = new bootstrap.Dropdown(dropdownToggle, {
    autoClose: true
});

// Prevent menu from stealing focus when clicked (keeps focus in editable field)
dropdownToggle.addEventListener('mousedown', (e) => {
    e.preventDefault(); // This preserves the current focus and selection
});

// When this menu opens, activate the menu system and highlight
dropdownToggle.addEventListener('show.bs.dropdown', () => {
    menuSystemActive = true;
    dropdownToggle.classList.add('menu-open');
});

// When this menu closes, remove highlight and check if menu system should deactivate
dropdownToggle.addEventListener('hidden.bs.dropdown', () => {
    dropdownToggle.classList.remove('menu-open');
    // Short delay to allow other menus to open
    setTimeout(() => {
        const anyOpen = menubar.querySelector('.dropdown-menu.show');
        menuSystemActive = !!anyOpen;
    }, 50);
});

// On mouseenter: if system is active OR mouse is down, switch to this menu
item.addEventListener('mouseenter', () => {
    if (menuSystemActive || mouseIsDown) {
        // Close all menus
        dropdownItems.forEach(otherItem => {
            const otherToggle = otherItem.querySelector('.dropdown-toggle');
            const otherDropdown = bootstrap.Dropdown.getInstance(otherToggle);
            if (otherDropdown && otherItem !== item) {
                otherDropdown.hide();
            }
        });
        
        // Open this menu
        bsDropdown.show();
    }
});
});

// Click anywhere outside menubar to close all menus
document.addEventListener('click', (e) => {
if (!menubar.contains(e.target)) {
    menuSystemActive = false;
}
});
}
// ===============================================
// 7. KEYBOARD NAVIGATION
// ===============================================

/**
 * Initializes keyboard navigation for the menu system.
 * Supports: Arrow keys, Enter, Escape, Tab, and Alt key activation
 */
function initializeKeyboardNavigation() {
const menubar = document.querySelector('#appmenu');
const topLevelItems = Array.from(document.querySelectorAll('#appmenu .nav-item.dropdown'));

let currentTopLevelIndex = -1;  // Which top-level menu is focused
let currentDropdownIndex = -1;  // Which item within dropdown is focused
let menuBarActive = false;      // Whether keyboard focus is in menu bar

// Get all clickable items in a dropdown menu
function getDropdownItems(topLevelItem) {
const items = Array.from(topLevelItem.querySelectorAll('.dropdown-item'));
return items.filter(item => !item.closest('.dropdown-divider'));
}

// Focus a top-level menu item
function focusTopLevel(index) {
// Remove focus from all
topLevelItems.forEach(item => {
    item.querySelector('.dropdown-toggle').classList.remove('focused');
});

if (index >= 0 && index < topLevelItems.length) {
    currentTopLevelIndex = index;
    const toggle = topLevelItems[index].querySelector('.dropdown-toggle');
    toggle.classList.add('focused');
    toggle.focus();
}
}

// Focus an item within the currently open dropdown
function focusDropdownItem(index) {
if (currentTopLevelIndex < 0) return;

const items = getDropdownItems(topLevelItems[currentTopLevelIndex]);

// Remove existing focus
items.forEach(item => item.classList.remove('active'));

if (index >= 0 && index < items.length) {
    currentDropdownIndex = index;
    items[index].classList.add('active');
    items[index].focus();
}
}

// Open the currently focused top-level menu
function openCurrentMenu() {
if (currentTopLevelIndex < 0) return;

const item = topLevelItems[currentTopLevelIndex];
const toggle = item.querySelector('.dropdown-toggle');
const dropdown = bootstrap.Dropdown.getOrCreateInstance(toggle);

// Close all other menus first
topLevelItems.forEach((otherItem, idx) => {
    if (idx !== currentTopLevelIndex) {
        const otherToggle = otherItem.querySelector('.dropdown-toggle');
        const otherDropdown = bootstrap.Dropdown.getInstance(otherToggle);
        if (otherDropdown) otherDropdown.hide();
    }
});

dropdown.show();

// Focus first item after menu opens
setTimeout(() => {
    currentDropdownIndex = 0;
    focusDropdownItem(0);
}, 50);
}

// Close all menus and deactivate menu bar
function closeAllMenus() {
topLevelItems.forEach(item => {
    const toggle = item.querySelector('.dropdown-toggle');
    const dropdown = bootstrap.Dropdown.getInstance(toggle);
    if (dropdown) dropdown.hide();
    toggle.classList.remove('focused');
});

menuBarActive = false;
currentTopLevelIndex = -1;
currentDropdownIndex = -1;
}

// Global keyboard handler.
// Registered on window in the capture phase so it runs before Bootstrap's own
// dropdown key handler, which also uses the capture phase and stops ArrowUp,
// ArrowDown and Escape from reaching listeners on the document. While the menu
// bar is in keyboard mode, this handler owns the navigation keys (see
// stopPropagation below); menus opened with the mouse keep Bootstrap's behavior.
window.addEventListener('keydown', (e) => {

// Alt key activates menu bar
if (e.key === 'Alt' && !menuBarActive) {
    e.preventDefault();
    menuBarActive = true;
    focusTopLevel(0);
    return;
}

// Only handle these keys when menu bar is active
if (!menuBarActive) return;

if (['Escape', 'ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
    e.stopPropagation(); // keep Bootstrap from handling the same key a second time
}

const isDropdownOpen = topLevelItems.some(item => 
    item.querySelector('.dropdown-menu')?.classList.contains('show')
);

switch(e.key) {
    case 'Escape':
        e.preventDefault();
        closeAllMenus();
        break;
        
    case 'ArrowLeft':
        e.preventDefault();
        if (isDropdownOpen) {
            // Move to previous top-level menu
            let newIndex = currentTopLevelIndex - 1;
            if (newIndex < 0) newIndex = topLevelItems.length - 1;
            currentTopLevelIndex = newIndex;
            currentDropdownIndex = -1;
            openCurrentMenu();
        } else {
            // Just navigate top-level
            let newIndex = currentTopLevelIndex - 1;
            if (newIndex < 0) newIndex = topLevelItems.length - 1;
            focusTopLevel(newIndex);
        }
        break;
        
    case 'ArrowRight':
        e.preventDefault();
        if (isDropdownOpen) {
            // Move to next top-level menu
            let newIndex = currentTopLevelIndex + 1;
            if (newIndex >= topLevelItems.length) newIndex = 0;
            currentTopLevelIndex = newIndex;
            currentDropdownIndex = -1;
            openCurrentMenu();
        } else {
            // Just navigate top-level
            let newIndex = currentTopLevelIndex + 1;
            if (newIndex >= topLevelItems.length) newIndex = 0;
            focusTopLevel(newIndex);
        }
        break;
        
    case 'ArrowDown':
        e.preventDefault();
        if (!isDropdownOpen) {
            // Open the menu
            openCurrentMenu();
        } else {
            // Navigate down within dropdown
            const items = getDropdownItems(topLevelItems[currentTopLevelIndex]);
            let newIndex = currentDropdownIndex + 1;
            if (newIndex >= items.length) newIndex = 0;
            focusDropdownItem(newIndex);
        }
        break;
        
    case 'ArrowUp':
        e.preventDefault();
        if (isDropdownOpen) {
            // Navigate up within dropdown
            const items = getDropdownItems(topLevelItems[currentTopLevelIndex]);
            let newIndex = currentDropdownIndex - 1;
            if (newIndex < 0) newIndex = items.length - 1;
            focusDropdownItem(newIndex);
        }
        break;
        
    case 'Enter':
    case ' ':
        e.preventDefault();
        if (!isDropdownOpen) {
            // Open the current menu
            openCurrentMenu();
        } else if (currentDropdownIndex >= 0) {
            // Activate the current item
            const items = getDropdownItems(topLevelItems[currentTopLevelIndex]);
            items[currentDropdownIndex].click();
            closeAllMenus();
        }
        break;
}
}, true);

// Deactivate menu bar when clicking outside
document.addEventListener('click', (e) => {
if (!menubar.contains(e.target)) {
    menuBarActive = false;
    currentTopLevelIndex = -1;
    currentDropdownIndex = -1;
}
});
}

// ===============================================
// 8. KEYBOARD SHORTCUTS
// ===============================================

/**
 * Converts a shortcut to one canonical form, so that the labels in menuData
 * ("Ctrl + X", "Ctrl+X", "Ctrl + +", "F11") and key presses compare equal.
 * Modifiers come first in a fixed order: ctrl, alt, shift. Cmd/Meta counts as ctrl.
 * The + and - keys are stored as = and -, the keys they share on most keyboards,
 * and Shift is ignored for them so that Ctrl++ (Ctrl+Shift+=) matches "Ctrl + +".
 */
function normalizeShortcut(mods, key) {
    if (key === '+') key = '=';
    if (key === '_') key = '-';
    const parts = ['ctrl', 'alt', 'shift'].filter(m => mods.has(m));
    if (key === '=' || key === '-') {
        const i = parts.indexOf('shift');
        if (i !== -1) parts.splice(i, 1);
    }
    return [...parts, key].join('+');
}

/** Parses a menuData shortcut label such as "Ctrl + X" or "Ctrl + +". */
function parseShortcutLabel(label) {
    let s = label.toLowerCase().replace(/\s+/g, '');
    let key;
    if (s === '+' || s.endsWith('++')) {
        key = '+';                      // the + key itself, e.g. "Ctrl + +"
        s = s.slice(0, -1);
    } else {
        const i = s.lastIndexOf('+');
        key = s.slice(i + 1);
        s = s.slice(0, i + 1);
    }
    const mods = new Set(s.split('+').filter(Boolean).map(m =>
        (m === 'cmd' || m === 'meta' || m === 'control') ? 'ctrl' : m));
    return normalizeShortcut(mods, key);
}

/** Builds the canonical shortcut string for a keydown event. */
function getShortcutString(e) {
    const mods = new Set();
    if (e.ctrlKey || e.metaKey) mods.add('ctrl');
    if (e.altKey) mods.add('alt');
    if (e.shiftKey) mods.add('shift');

    if (!e.key) return '';              // some autofill events have no key
    const key = e.key.toLowerCase();
    if (['control', 'alt', 'shift', 'meta'].includes(key)) return '';
    return normalizeShortcut(mods, key);
}

/**
 * Initializes global keyboard shortcuts for menu actions.
 * Detects Ctrl+Key, Alt+Key, and Function key combinations.
 * Items marked nativeShortcut in menuData have no data-shortcut attribute,
 * so their keys (Ctrl+X, Ctrl+C, Ctrl+V, Ctrl+A) stay with the browser.
 */
function initializeKeyboardShortcuts() {
    // Build a map of shortcuts to actions
    const shortcutMap = new Map();

    document.querySelectorAll('#appmenu .dropdown-item[data-shortcut]').forEach(item => {
        const shortcut = item.getAttribute('data-shortcut');
        const action = item.getAttribute('data-action');
        const modal = item.getAttribute('data-bs-target');
        shortcutMap.set(parseShortcutLabel(shortcut), { action, modal, element: item });
    });

    // Global keydown handler
    document.addEventListener('keydown', (e) => {
        const shortcutData = shortcutMap.get(getShortcutString(e));
        if (!shortcutData) return;

        // Prevent default browser behavior
        e.preventDefault();

        // Execute the action
        if (shortcutData.action) {
            handleMenuAction(shortcutData.action, getMenuItemLabel(shortcutData.element));
        } else if (shortcutData.modal) {
            const modalElement = document.querySelector(shortcutData.modal);
            if (modalElement) {
                // getOrCreateInstance: a new instance on every key press stacks backdrops
                bootstrap.Modal.getOrCreateInstance(modalElement).show();
            }
        }

        // Visual feedback - briefly highlight the menu item
        shortcutData.element.classList.add('active');
        setTimeout(() => {
            shortcutData.element.classList.remove('active');
        }, 200);
    });
}


// ===============================================
// 9. FIND BAR
// ===============================================

const findState = {
    matches: [],          // <mark> elements wrapping each match
    currentIndex: -1,
    returnFocus: null,    // element to refocus when the bar closes
    searchTimer: null
};

/** Creates the floating Find bar and wires up its controls. */
function createFindBar() {
    const bar = document.createElement('div');
    bar.id = 'appmenu-find-bar';
    bar.className = 'appmenu-find-bar d-none bg-body p-2 rounded-3 shadow border';
    bar.setAttribute('role', 'search');
    bar.innerHTML = `
        <div class="d-flex align-items-center mb-2">
            <span id="appmenu-find-counter" class="me-auto small text-body-secondary" aria-live="polite"></span>
            <button type="button" class="btn-close" id="appmenu-find-close" aria-label="Close Find"></button>
        </div>
        <div class="input-group input-group-sm">
            <input type="text" id="appmenu-find-input" class="form-control" placeholder="Find in page" aria-label="Find in page" autocomplete="off">
            <button type="button" class="btn btn-outline-secondary" id="appmenu-find-prev" aria-label="Previous match" title="Previous match (Shift+Enter)" disabled>
                <i class="bi bi-chevron-up" aria-hidden="true"></i>
            </button>
            <button type="button" class="btn btn-outline-secondary" id="appmenu-find-next" aria-label="Next match" title="Next match (Enter)" disabled>
                <i class="bi bi-chevron-down" aria-hidden="true"></i>
            </button>
        </div>
    `;
    document.body.appendChild(bar);

    const input = bar.querySelector('#appmenu-find-input');

    bar.querySelector('#appmenu-find-close').addEventListener('click', closeFind);
    bar.querySelector('#appmenu-find-next').addEventListener('click', () => navigateFind(1));
    bar.querySelector('#appmenu-find-prev').addEventListener('click', () => navigateFind(-1));

    // Search as the user types, after a short pause
    input.addEventListener('input', () => {
        clearTimeout(findState.searchTimer);
        findState.searchTimer = setTimeout(performFind, 150);
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (findState.searchTimer) {
                performFind();              // run a pending search first
            } else {
                navigateFind(e.shiftKey ? -1 : 1);
            }
        }
    });

    // Esc closes the bar, unless a dialog or a menu is open and should get it
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || bar.classList.contains('d-none')) return;
        if (document.querySelector('.modal.show, #appmenu .dropdown-menu.show')) return;
        e.preventDefault();
        closeFind();
    });
}

/** Opens the Find bar (Edit > Find, Ctrl+F), or refocuses it if already open. */
actions.openFind = function() {
    const bar = document.getElementById('appmenu-find-bar');
    const input = document.getElementById('appmenu-find-input');
    if (!bar) return;

    const active = document.activeElement;
    if (bar.classList.contains('d-none')) {
        // Remember where the user was, unless focus is in the menu bar
        findState.returnFocus = active && !active.closest('#appmenu')
            ? active
            : menuReturnTarget;
        bar.classList.remove('d-none');
    }
    input.focus();
    input.select();
};

/** Closes the Find bar, removes highlights and returns focus. */
function closeFind() {
    const bar = document.getElementById('appmenu-find-bar');
    clearTimeout(findState.searchTimer);
    findState.searchTimer = null;
    clearFindHighlights();
    bar.classList.add('d-none');
    document.getElementById('appmenu-find-input').value = '';
    updateFindUI('');

    const target = findState.returnFocus;
    findState.returnFocus = null;
    if (target && target.isConnected && target !== document.body) target.focus();
}

/**
 * Removes highlights by unwrapping each <mark> back into plain text, so the page
 * keeps any edits and event listeners added since it loaded.
 */
function clearFindHighlights() {
    const parents = new Set();
    findState.matches.forEach(mark => {
        if (!mark.isConnected) return;
        const parent = mark.parentNode;
        parent.replaceChild(document.createTextNode(mark.textContent), mark);
        parents.add(parent);
    });
    parents.forEach(parent => parent.normalize()); // rejoin the split text nodes
    findState.matches = [];
    findState.currentIndex = -1;
}

/** Returns the element to search: appmenuSettings.searchArea, or the whole page. */
function getSearchArea() {
    const selector = appmenuSettings.searchArea;
    return (selector && document.querySelector(selector)) || document.body;
}

/** Highlights every match of the Find input's text in the search area. */
function performFind() {
    clearTimeout(findState.searchTimer);
    findState.searchTimer = null;
    clearFindHighlights();

    const term = document.getElementById('appmenu-find-input').value.trim();
    if (term.length < 2) {               // require at least 2 characters
        updateFindUI(term);
        return;
    }

    // Escape regex special characters so the term is matched literally
    const safeTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(safeTerm, 'gi');

    // Never search the menu bar, the Find bar, dialogs, or text that isn't page content
    const excluded = '#appmenu, #appmenu-find-bar, .modal, script, style, noscript, template, textarea, select';

    const walker = document.createTreeWalker(getSearchArea(), NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            if (!parent || parent.closest(excluded)) return NodeFilter.FILTER_REJECT;
            if (!parent.getClientRects().length) return NodeFilter.FILTER_REJECT; // hidden
            return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        }
    });

    // Collect text nodes first, so the DOM isn't changed while walking it
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(node => {
        const text = node.nodeValue;
        regex.lastIndex = 0;
        let match = regex.exec(text);
        if (!match) return;

        // Rebuild the text node as text + <mark> + text..., wrapping only the matches
        const fragment = document.createDocumentFragment();
        let lastIndex = 0;
        while (match) {
            if (match.index > lastIndex) {
                fragment.appendChild(document.createTextNode(text.substring(lastIndex, match.index)));
            }
            const mark = document.createElement('mark');
            mark.className = 'appmenu-find-match';
            mark.textContent = match[0];
            fragment.appendChild(mark);
            findState.matches.push(mark);
            lastIndex = regex.lastIndex;
            match = regex.exec(text);
        }
        if (lastIndex < text.length) {
            fragment.appendChild(document.createTextNode(text.substring(lastIndex)));
        }
        node.parentNode.replaceChild(fragment, node);
    });

    // Go to the first match
    if (findState.matches.length) {
        findState.currentIndex = -1;
        navigateFind(1);
    } else {
        updateFindUI(term);
    }
}

/** Moves to the next (1) or previous (-1) match, wrapping at either end. */
function navigateFind(direction) {
    const { matches } = findState;
    if (!matches.length) return;

    if (findState.currentIndex >= 0) matches[findState.currentIndex].classList.remove('current');
    findState.currentIndex = (findState.currentIndex + direction + matches.length) % matches.length;

    const current = matches[findState.currentIndex];
    current.classList.add('current');
    current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    updateFindUI(document.getElementById('appmenu-find-input').value.trim());
}

/** Updates the match counter and the Previous / Next buttons. */
function updateFindUI(term) {
    const total = findState.matches.length;
    const counter = document.getElementById('appmenu-find-counter');
    if (total) {
        counter.textContent = `${findState.currentIndex + 1} of ${total}`;
    } else if (term.length >= 2) {
        counter.textContent = 'No matches';
    } else {
        counter.textContent = '';
    }
    document.getElementById('appmenu-find-prev').disabled = !total;
    document.getElementById('appmenu-find-next').disabled = !total;
}

// Public API: window.appmenu
window.appmenu = { settings: appmenuSettings, actions, handleMenuAction, logStatus };
})();
