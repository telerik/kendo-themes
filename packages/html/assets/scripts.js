"use strict";

const DEFAULT_THEME = "meridian";
const DEFAULT_SWATCH = "all";

let params = (new URL(document.location)).searchParams;
const safeName = (value, fallback) => /^[a-z0-9-]+$/i.test(value || "") ? value : fallback;
let theme = safeName(params.get("theme"), DEFAULT_THEME);
let swatch = safeName(params.get("swatch"), DEFAULT_SWATCH);
let gradientoff = params.get("gradientoff") === "true";
let animations = params.get("animations");
let kendoThemeLink = document.querySelector('link[data-role="kendo-theme"]');

// Inject style to turn off gradient on pickers, buttons, hovered Agenda items and Spreadsheet image insert dialog
// Needed fo a11y contrast tests
if (gradientoff) {
    let css = '.k-picker, .k-button, .k-spreadsheet-insert-image-dialog label, .k-scheduler-agendaview .k-scheduler-content tr.k-hover { background-image: none; }';
    let head = document.head;
    let style = document.createElement('style');

    head.appendChild(style);
    style.setAttribute('type', 'text/css');
    style.appendChild(document.createTextNode(css));
}


// Alias swatch names
if (swatch !== 'all' && swatch.indexOf(theme) !== 0) {
    swatch = `${theme}-${swatch}`;
}

// Change theme
kendoThemeLink.href = kendoThemeLink.getAttribute('href').replace(/meridian/i, theme).replace(/all.css/, `${swatch}.css`);

// Stop animations
if (animations === true) {
    document.documentElement.classList.remove("k-no-animations");
} else {
    document.documentElement.classList.add("k-no-animations");
}

// Calculate scrollbar width
function scrollbarWidth() {
    let div = document.createElement('div');
    let result;

    div.style.cssText = "overflow:scroll;overflow-x:hidden;zoom:1;clear:both;display:block";
    div.innerHTML = "&nbsp;";
    document.body.appendChild(div);

    result = div.offsetWidth - div.scrollWidth;

    document.body.removeChild(div);

    return `${result}px`;
}

// Hooks
window.addEventListener('load', () => {

    // Set scrollbar width
    document.documentElement.style.setProperty( '--kendo-scrollbar-width', scrollbarWidth() );

    // Apply chart colors to SVG elements
    [ ...kendoThemeLink.sheet.cssRules ]
        .filter(rule => rule.selectorText && rule.selectorText.startsWith('.k-var'))
        .filter(rule => Boolean(rule.style.backgroundColor))
        .forEach(rule => { rule.style.fill = rule.style.backgroundColor; });
});
