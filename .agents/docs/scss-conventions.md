# Reusable SCSS conventions

Use this guide as a starting point for component-based projects that use Sass.
Adapt file ownership, token names, class conventions, breakpoints and verification commands to the host repository.
Its own contribution guidance takes precedence.

## Ownership and organization

Keep page and component styles with their owner, using scoped styles when the framework supports them.
Give tokens, resets, shared classes, shared animations and cursor rules clear owners.
Centralize a rule when it is actually reused; avoid a second styling system for one page.

Group a stylesheet by meaningful visual block.
Put base declarations first, followed by related elements, states and small local overrides.
Independent sections can have independent top-level blocks.
Preserve established class names during cleanup rather than renaming them for uniformity.

## BEM naming

Use the existing BEM (Block, Element, Modifier) convention where it fits the component.

| Part     | Example                          | Meaning                                      |
| -------- | -------------------------------- | -------------------------------------------- |
| Block    | `.community-links`               | An independent component or visual area      |
| Element  | `.community-links__arrow`        | A part owned by that block                   |
| Modifier | `.community-links--compact`      | A variation used alongside the base class    |
| Modifier | `.community-links__arrow--muted` | A variation used alongside the element class |

For example, `class="community-links community-links--compact"` keeps the block's base styles while adding its variation.
Within `.community-links`, write `&__arrow` for the element and `&--compact` for the block modifier.
Both emit a single class selector without requiring a parent element in the DOM.

Element names describe ownership rather than every wrapper: prefer `.community-links__arrow` to `.community-links__item__arrow`.
BEM does not require nesting every selector or assigning a class to every HTML element.
Retain existing state classes and semantic attributes where they already express the behavior clearly; do not mass-rename classes to enforce BEM.

## Nesting and selector dependencies

SCSS indentation groups source code, but nesting also changes emitted selectors.
Judge those effects separately:

```scss
.community-links {
  &__arrow {
    flex: none;
  }

  a {
    display: flex;

    &:hover {
      text-decoration: underline;
    }
  }
}
```

`&__arrow` emits `.community-links__arrow`, with no required ancestor.
The link rule emits `.community-links a`, which intentionally depends on containment.
Both can be appropriate.

Mirror meaningful styling relationships rather than every HTML level.
Use a direct element class when a style should survive adding or removing a wrapper.
Use descendants, direct children, sibling selectors, pseudo-classes and attributes when that relationship describes the actual requirement.
Bare element or icon selectors are reasonable within a small, known block; check their effect on future content.

Avoid long structural chains such as `.page .section .grid .card .title`.
There is no universal nesting-depth limit: inspect the emitted selector, its specificity and its dependencies.
Framework scoping limits where rules apply but does not remove cascade or specificity effects.
Avoid routine `!important` and increasingly specific overrides; document necessary global exceptions.

## Responsive styles and tokens

Start substantial layout changes with the small-screen layout and enhance it with wider `min-width` queries where practical.
Existing `max-width` rules do not need mechanical conversion.
Keep a short responsive override near its element when that helps reading; group larger breakpoint changes when several elements move together.
Choose breakpoints from the content and reuse shared breakpoint tokens where appropriate.

Use tokens for repeated design decisions such as colors, typography, spacing, controls and motion.
Keep a coherent spacing scale instead of introducing a token for every one-off measurement.
Consolidate near-duplicate values gradually when the visual result permits; avoid mass replacement.
Do not change dependencies or tooling solely to tidy a stylesheet.

Preserve visible focus, comfortable touch targets, hover and keyboard states, overlay controls, image proportions and reduced-motion behavior.
Account for long translations, enlarged text, short screens and safe areas.
An interaction must remain understandable and operable without hover.

## Preserve the intended design

A style cleanup must preserve intentional density, component height, spacing, typography, artwork and responsive composition.
Changes to hit areas, gaps or grid columns are layout changes and need to follow the requested design scope.
Keep owner-approved compact components compact; do not increase their size as an incidental part of selector cleanup.
Compare before and after visually as well as checking overflow and control behavior.

## Incremental cleanup and verification

1. Read the template and stylesheet together.
   Identify independent blocks, intentional relationships, responsive changes and interaction states.
2. Pick one area and preserve existing selectors while regrouping where possible.
   Check emitted selectors whenever nesting changes.
3. Simplify structural dependencies where a suitable class already exists or a small class addition provides a stable hook.
   Preserve intentional containment and state selectors.
4. Review the cascade before removing repeated overrides.
   Keep unrelated application changes outside the cleanup.
5. Run the host repository's formatting, type, lint and build checks.
   Inspect the affected journeys at small, intermediate and wide viewports, including keyboard, touch, enlarged text and reduced motion.
   Record actual browser, device and locale coverage and any remaining gaps.

Formatting and compilation support a review; they do not prove visual equivalence or mobile usability.
