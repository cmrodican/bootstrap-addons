<!-- title: bsColors -->
<!-- lead: A broad palette of color classes based on named CSS color helpers, exposed as text and background utility classes for quick styling. -->

# bsColors

141 named CSS colors as text and background utility classes. Text utilities use the `.text-{color-name}` pattern, and background utilities use `.bg-{color-name}`.

## Preview

```html example
<p class="text-light-coral mb-1">.text-light-coral</p>
<p class="text-hot-pink mb-1">.text-hot-pink</p>
<p class="text-plum mb-1">.text-plum</p>
<p class="text-pale-green mb-1">.text-pale-green</p>
<p class="text-sky-blue mb-3">.text-sky-blue</p>
<div class="d-flex flex-wrap gap-2">
  <span class="bg-light-coral text-black px-3 py-2 rounded">.bg-light-coral</span>
  <span class="bg-hot-pink text-black px-3 py-2 rounded">.bg-hot-pink</span>
  <span class="bg-plum text-black px-3 py-2 rounded">.bg-plum</span>
  <span class="bg-pale-green text-black px-3 py-2 rounded">.bg-pale-green</span>
  <span class="bg-sky-blue text-black px-3 py-2 rounded">.bg-sky-blue</span>
</div>
```

## Requirements

- None: plain CSS, no JavaScript.
- Works with or without Bootstrap.

## Quick start

Download [bs-colors.css](bs-colors.css) and link it, after Bootstrap if you use it. Then add a color class to an element.

```html
<!-- Bootstrap 5.3 (optional) -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />

<!-- bsColors -->
<link rel="stylesheet" href="bs-colors.css" />

<p class="text-coral">Coral text</p>
```

The stylesheet includes text classes and background-color variants. Class names use CSS color names in lowercase, with spaces converted to hyphens.

## Color reference

The 141 colors, each available as `.text-{name}` and `.bg-{name}`:

<div class="d-flex flex-wrap gap-2">
  <span class="bg-indian-red text-black border rounded px-2 py-1 small font-monospace">indian-red</span>
  <span class="bg-light-coral text-black border rounded px-2 py-1 small font-monospace">light-coral</span>
  <span class="bg-salmon text-black border rounded px-2 py-1 small font-monospace">salmon</span>
  <span class="bg-dark-salmon text-black border rounded px-2 py-1 small font-monospace">dark-salmon</span>
  <span class="bg-light-salmon text-black border rounded px-2 py-1 small font-monospace">light-salmon</span>
  <span class="bg-crimson text-white border rounded px-2 py-1 small font-monospace">crimson</span>
  <span class="bg-red text-black border rounded px-2 py-1 small font-monospace">red</span>
  <span class="bg-fire-brick text-white border rounded px-2 py-1 small font-monospace">fire-brick</span>
  <span class="bg-dark-red text-white border rounded px-2 py-1 small font-monospace">dark-red</span>
  <span class="bg-pink text-black border rounded px-2 py-1 small font-monospace">pink</span>
  <span class="bg-light-pink text-black border rounded px-2 py-1 small font-monospace">light-pink</span>
  <span class="bg-hot-pink text-black border rounded px-2 py-1 small font-monospace">hot-pink</span>
  <span class="bg-deep-pink text-black border rounded px-2 py-1 small font-monospace">deep-pink</span>
  <span class="bg-medium-violet-red text-white border rounded px-2 py-1 small font-monospace">medium-violet-red</span>
  <span class="bg-pale-violet-red text-black border rounded px-2 py-1 small font-monospace">pale-violet-red</span>
  <span class="bg-coral text-black border rounded px-2 py-1 small font-monospace">coral</span>
  <span class="bg-tomato text-black border rounded px-2 py-1 small font-monospace">tomato</span>
  <span class="bg-orange-red text-black border rounded px-2 py-1 small font-monospace">orange-red</span>
  <span class="bg-dark-orange text-black border rounded px-2 py-1 small font-monospace">dark-orange</span>
  <span class="bg-orange text-black border rounded px-2 py-1 small font-monospace">orange</span>
  <span class="bg-gold text-black border rounded px-2 py-1 small font-monospace">gold</span>
  <span class="bg-yellow text-black border rounded px-2 py-1 small font-monospace">yellow</span>
  <span class="bg-light-yellow text-black border rounded px-2 py-1 small font-monospace">light-yellow</span>
  <span class="bg-lemon-chiffon text-black border rounded px-2 py-1 small font-monospace">lemon-chiffon</span>
  <span class="bg-light-goldenrod-yellow text-black border rounded px-2 py-1 small font-monospace">light-goldenrod-yellow</span>
  <span class="bg-papaya-whip text-black border rounded px-2 py-1 small font-monospace">papaya-whip</span>
  <span class="bg-moccasin text-black border rounded px-2 py-1 small font-monospace">moccasin</span>
  <span class="bg-peach-puff text-black border rounded px-2 py-1 small font-monospace">peach-puff</span>
  <span class="bg-pale-goldenrod text-black border rounded px-2 py-1 small font-monospace">pale-goldenrod</span>
  <span class="bg-khaki text-black border rounded px-2 py-1 small font-monospace">khaki</span>
  <span class="bg-dark-khaki text-black border rounded px-2 py-1 small font-monospace">dark-khaki</span>
  <span class="bg-lavender text-black border rounded px-2 py-1 small font-monospace">lavender</span>
  <span class="bg-thistle text-black border rounded px-2 py-1 small font-monospace">thistle</span>
  <span class="bg-plum text-black border rounded px-2 py-1 small font-monospace">plum</span>
  <span class="bg-violet text-black border rounded px-2 py-1 small font-monospace">violet</span>
  <span class="bg-orchid text-black border rounded px-2 py-1 small font-monospace">orchid</span>
  <span class="bg-fuchsia text-black border rounded px-2 py-1 small font-monospace">fuchsia</span>
  <span class="bg-magenta text-black border rounded px-2 py-1 small font-monospace">magenta</span>
  <span class="bg-medium-orchid text-black border rounded px-2 py-1 small font-monospace">medium-orchid</span>
  <span class="bg-medium-purple text-black border rounded px-2 py-1 small font-monospace">medium-purple</span>
  <span class="bg-rebecca-purple text-white border rounded px-2 py-1 small font-monospace">rebecca-purple</span>
  <span class="bg-blue-violet text-white border rounded px-2 py-1 small font-monospace">blue-violet</span>
  <span class="bg-dark-violet text-white border rounded px-2 py-1 small font-monospace">dark-violet</span>
  <span class="bg-dark-orchid text-white border rounded px-2 py-1 small font-monospace">dark-orchid</span>
  <span class="bg-dark-magenta text-white border rounded px-2 py-1 small font-monospace">dark-magenta</span>
  <span class="bg-purple text-white border rounded px-2 py-1 small font-monospace">purple</span>
  <span class="bg-indigo text-white border rounded px-2 py-1 small font-monospace">indigo</span>
  <span class="bg-slate-blue text-white border rounded px-2 py-1 small font-monospace">slate-blue</span>
  <span class="bg-dark-slate-blue text-white border rounded px-2 py-1 small font-monospace">dark-slate-blue</span>
  <span class="bg-medium-slate-blue text-black border rounded px-2 py-1 small font-monospace">medium-slate-blue</span>
  <span class="bg-green-yellow text-black border rounded px-2 py-1 small font-monospace">green-yellow</span>
  <span class="bg-chartreuse text-black border rounded px-2 py-1 small font-monospace">chartreuse</span>
  <span class="bg-lawn-green text-black border rounded px-2 py-1 small font-monospace">lawn-green</span>
  <span class="bg-lime text-black border rounded px-2 py-1 small font-monospace">lime</span>
  <span class="bg-lime-green text-black border rounded px-2 py-1 small font-monospace">lime-green</span>
  <span class="bg-pale-green text-black border rounded px-2 py-1 small font-monospace">pale-green</span>
  <span class="bg-light-green text-black border rounded px-2 py-1 small font-monospace">light-green</span>
  <span class="bg-medium-spring-green text-black border rounded px-2 py-1 small font-monospace">medium-spring-green</span>
  <span class="bg-spring-green text-black border rounded px-2 py-1 small font-monospace">spring-green</span>
  <span class="bg-medium-sea-green text-black border rounded px-2 py-1 small font-monospace">medium-sea-green</span>
  <span class="bg-sea-green text-black border rounded px-2 py-1 small font-monospace">sea-green</span>
  <span class="bg-forest-green text-black border rounded px-2 py-1 small font-monospace">forest-green</span>
  <span class="bg-green text-white border rounded px-2 py-1 small font-monospace">green</span>
  <span class="bg-dark-green text-white border rounded px-2 py-1 small font-monospace">dark-green</span>
  <span class="bg-yellow-green text-black border rounded px-2 py-1 small font-monospace">yellow-green</span>
  <span class="bg-olive-drab text-black border rounded px-2 py-1 small font-monospace">olive-drab</span>
  <span class="bg-olive text-black border rounded px-2 py-1 small font-monospace">olive</span>
  <span class="bg-dark-olive-green text-white border rounded px-2 py-1 small font-monospace">dark-olive-green</span>
  <span class="bg-medium-aquamarine text-black border rounded px-2 py-1 small font-monospace">medium-aquamarine</span>
  <span class="bg-dark-sea-green text-black border rounded px-2 py-1 small font-monospace">dark-sea-green</span>
  <span class="bg-light-sea-green text-black border rounded px-2 py-1 small font-monospace">light-sea-green</span>
  <span class="bg-dark-cyan text-black border rounded px-2 py-1 small font-monospace">dark-cyan</span>
  <span class="bg-teal text-white border rounded px-2 py-1 small font-monospace">teal</span>
  <span class="bg-aqua text-black border rounded px-2 py-1 small font-monospace">aqua</span>
  <span class="bg-cyan text-black border rounded px-2 py-1 small font-monospace">cyan</span>
  <span class="bg-light-cyan text-black border rounded px-2 py-1 small font-monospace">light-cyan</span>
  <span class="bg-pale-turquoise text-black border rounded px-2 py-1 small font-monospace">pale-turquoise</span>
  <span class="bg-aquamarine text-black border rounded px-2 py-1 small font-monospace">aquamarine</span>
  <span class="bg-turquoise text-black border rounded px-2 py-1 small font-monospace">turquoise</span>
  <span class="bg-medium-turquoise text-black border rounded px-2 py-1 small font-monospace">medium-turquoise</span>
  <span class="bg-dark-turquoise text-black border rounded px-2 py-1 small font-monospace">dark-turquoise</span>
  <span class="bg-cadet-blue text-black border rounded px-2 py-1 small font-monospace">cadet-blue</span>
  <span class="bg-steel-blue text-black border rounded px-2 py-1 small font-monospace">steel-blue</span>
  <span class="bg-light-steel-blue text-black border rounded px-2 py-1 small font-monospace">light-steel-blue</span>
  <span class="bg-powder-blue text-black border rounded px-2 py-1 small font-monospace">powder-blue</span>
  <span class="bg-light-blue text-black border rounded px-2 py-1 small font-monospace">light-blue</span>
  <span class="bg-sky-blue text-black border rounded px-2 py-1 small font-monospace">sky-blue</span>
  <span class="bg-light-sky-blue text-black border rounded px-2 py-1 small font-monospace">light-sky-blue</span>
  <span class="bg-deep-sky-blue text-black border rounded px-2 py-1 small font-monospace">deep-sky-blue</span>
  <span class="bg-dodger-blue text-black border rounded px-2 py-1 small font-monospace">dodger-blue</span>
  <span class="bg-cornflower-blue text-black border rounded px-2 py-1 small font-monospace">cornflower-blue</span>
  <span class="bg-royal-blue text-white border rounded px-2 py-1 small font-monospace">royal-blue</span>
  <span class="bg-blue text-white border rounded px-2 py-1 small font-monospace">blue</span>
  <span class="bg-medium-blue text-white border rounded px-2 py-1 small font-monospace">medium-blue</span>
  <span class="bg-dark-blue text-white border rounded px-2 py-1 small font-monospace">dark-blue</span>
  <span class="bg-navy text-white border rounded px-2 py-1 small font-monospace">navy</span>
  <span class="bg-midnight-blue text-white border rounded px-2 py-1 small font-monospace">midnight-blue</span>
  <span class="bg-cornsilk text-black border rounded px-2 py-1 small font-monospace">cornsilk</span>
  <span class="bg-blanched-almond text-black border rounded px-2 py-1 small font-monospace">blanched-almond</span>
  <span class="bg-bisque text-black border rounded px-2 py-1 small font-monospace">bisque</span>
  <span class="bg-navajo-white text-black border rounded px-2 py-1 small font-monospace">navajo-white</span>
  <span class="bg-wheat text-black border rounded px-2 py-1 small font-monospace">wheat</span>
  <span class="bg-burly-wood text-black border rounded px-2 py-1 small font-monospace">burly-wood</span>
  <span class="bg-tan text-black border rounded px-2 py-1 small font-monospace">tan</span>
  <span class="bg-rosy-brown text-black border rounded px-2 py-1 small font-monospace">rosy-brown</span>
  <span class="bg-sandy-brown text-black border rounded px-2 py-1 small font-monospace">sandy-brown</span>
  <span class="bg-goldenrod text-black border rounded px-2 py-1 small font-monospace">goldenrod</span>
  <span class="bg-dark-goldenrod text-black border rounded px-2 py-1 small font-monospace">dark-goldenrod</span>
  <span class="bg-peru text-black border rounded px-2 py-1 small font-monospace">peru</span>
  <span class="bg-chocolate text-black border rounded px-2 py-1 small font-monospace">chocolate</span>
  <span class="bg-saddle-brown text-white border rounded px-2 py-1 small font-monospace">saddle-brown</span>
  <span class="bg-sienna text-white border rounded px-2 py-1 small font-monospace">sienna</span>
  <span class="bg-brown text-white border rounded px-2 py-1 small font-monospace">brown</span>
  <span class="bg-maroon text-white border rounded px-2 py-1 small font-monospace">maroon</span>
  <span class="bg-white text-black border rounded px-2 py-1 small font-monospace">white</span>
  <span class="bg-snow text-black border rounded px-2 py-1 small font-monospace">snow</span>
  <span class="bg-honey-dew text-black border rounded px-2 py-1 small font-monospace">honey-dew</span>
  <span class="bg-mint-cream text-black border rounded px-2 py-1 small font-monospace">mint-cream</span>
  <span class="bg-azure text-black border rounded px-2 py-1 small font-monospace">azure</span>
  <span class="bg-alice-blue text-black border rounded px-2 py-1 small font-monospace">alice-blue</span>
  <span class="bg-ghost-white text-black border rounded px-2 py-1 small font-monospace">ghost-white</span>
  <span class="bg-white-smoke text-black border rounded px-2 py-1 small font-monospace">white-smoke</span>
  <span class="bg-sea-shell text-black border rounded px-2 py-1 small font-monospace">sea-shell</span>
  <span class="bg-beige text-black border rounded px-2 py-1 small font-monospace">beige</span>
  <span class="bg-old-lace text-black border rounded px-2 py-1 small font-monospace">old-lace</span>
  <span class="bg-floral-white text-black border rounded px-2 py-1 small font-monospace">floral-white</span>
  <span class="bg-ivory text-black border rounded px-2 py-1 small font-monospace">ivory</span>
  <span class="bg-antique-white text-black border rounded px-2 py-1 small font-monospace">antique-white</span>
  <span class="bg-linen text-black border rounded px-2 py-1 small font-monospace">linen</span>
  <span class="bg-lavender-blush text-black border rounded px-2 py-1 small font-monospace">lavender-blush</span>
  <span class="bg-misty-rose text-black border rounded px-2 py-1 small font-monospace">misty-rose</span>
  <span class="bg-gainsboro text-black border rounded px-2 py-1 small font-monospace">gainsboro</span>
  <span class="bg-light-gray text-black border rounded px-2 py-1 small font-monospace">light-gray</span>
  <span class="bg-silver text-black border rounded px-2 py-1 small font-monospace">silver</span>
  <span class="bg-dark-gray text-black border rounded px-2 py-1 small font-monospace">dark-gray</span>
  <span class="bg-gray text-black border rounded px-2 py-1 small font-monospace">gray</span>
  <span class="bg-dim-gray text-white border rounded px-2 py-1 small font-monospace">dim-gray</span>
  <span class="bg-light-slate-gray text-black border rounded px-2 py-1 small font-monospace">light-slate-gray</span>
  <span class="bg-slate-gray text-black border rounded px-2 py-1 small font-monospace">slate-gray</span>
  <span class="bg-dark-slate-gray text-white border rounded px-2 py-1 small font-monospace">dark-slate-gray</span>
  <span class="bg-black text-white border rounded px-2 py-1 small font-monospace">black</span>
</div>

## Files

- [bs-colors.css](bs-colors.css) — color utility stylesheet

## See Also

- [Named Color CSS type - CSS | MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/named-color)