/**
 * English catalog metadata translations for Glaze UI Registry and Docs Site.
 * Mirrors scripts/catalog-meta.mjs.
 */

export const COMPONENTS_EN = {
  // 1. Layout (8)
  tile: {
    description: 'Container for all cards with 15 tones and 5 grid sizes and a hairline border.',
    dataAttributes: {
      'data-tone': 'Current card tone (white | sky | mint | ... | ink)',
      'data-size': 'Current card grid size (s | w | t | l | f)',
    },
  },
  grid: {
    description: '4-column card grid (2 columns on tablet, 1 on mobile) with automatic dense packing.',
  },
  separator: {
    description: 'Horizontal or vertical dividing line.',
    dataAttributes: {
      'data-orientation': 'horizontal | vertical',
    },
  },
  'aspect-ratio': {
    description: 'Container with a fixed width-to-height ratio for images, video, or maps.',
  },
  'scroll-area': {
    description: 'Scrollable container with custom-styled scrollbars.',
    dataAttributes: {
      'data-hovering': 'Present while the pointer hovers over the scroll area',
      'data-scrolling': 'Present while actively scrolling',
    },
  },
  resizable: {
    description: 'Split-pane layout with draggable resize handles.',
    dataAttributes: {
      'data-orientation': 'Panel group orientation (horizontal | vertical)',
      'data-variant': 'Resize handle visual variant (line | pill | gap)',
      'data-separator': 'Handle interaction state (inactive | hover | focus | active | disabled)',
      'data-separator-overlay': 'Deferred preview line state (active | inactive)',
    },
  },
  'overflow-list': {
    description: 'Single row that folds the items that do not fit into a +N button.',
    dataAttributes: {
      'data-hidden': 'Present on folded items',
      'data-shrink': 'Present on the item that shrinks when there is no room',
    },
  },
  'direction-provider': {
    description: 'Sets left-to-right (LTR) or right-to-left (RTL) reading direction.',
  },
  // 2. Buttons & Actions (9)
  button: {
    description: 'Pill-shaped button in 7 variants with ButtonGroup composition.',
    dataAttributes: {
      'data-variant': 'Current button variant',
      'data-size': 'Current button size (sm | md | lg | icon)',
      'data-disabled': 'Present when the button is disabled',
      'data-loading': 'Present while the button is loading',
      'data-popup-open': 'Present when the button triggers an open popup',
    },
  },
  'copy-button': {
    description: 'Button that copies text and shows whether the copy worked.',
    dataAttributes: {
      'data-status': 'Copy state (idle | copying | copied | failed)',
    },
  },
  'theme-toggle': {
    description: 'Control for switching between light, dark, and system themes.',
  },
  toggle: {
    description: 'Two-state pressable button for actions like bold, favorite, or pin.',
    dataAttributes: {
      'data-pressed': 'Present when the toggle is pressed',
      'data-disabled': 'Present when disabled',
    },
  },
  'toggle-group': {
    description: 'Group of toggle buttons supporting single or multiple selection.',
    dataAttributes: {
      'data-multiple': 'Present when multiple items can be pressed simultaneously',
    },
  },
  toolbar: {
    description: 'Horizontal bar of buttons, groups, and separators.',
    dataAttributes: {
      'data-orientation': 'Layout orientation',
    },
  },
  'action-bar': {
    description: 'Floating or inline bulk-action bar shown on multi-selection.',
    dataAttributes: {
      'data-position': 'Position mode (floating | inline)',
      'data-scope': 'Floating boundary scope (page | container, applies only when floating)',
    },
  },
  'hold-button': {
    description: 'Press-and-hold confirmation button to guard destructive actions.',
    dataAttributes: {
      'data-holding': 'Present while holding to charge confirmation',
      'data-confirmed': 'Present once confirmation triggers',
    },
  },
  'swipe-to-confirm': {
    description: 'Track whose thumb must be dragged to the end to run an action.',
    dataAttributes: {
      'data-status': 'idle, pending, confirmed, or error',
      'data-dragging': 'Present while dragging',
      'data-variant': 'primary, danger, or secondary',
      'data-disabled': 'Present when disabled',
    },
  },
  // 3. Labels & Icons (8)
  avatar: {
    description: 'User avatar and avatar group with text fallback on image load failure.',
    dataAttributes: {
      'data-size': 'Current size (xs | sm | md | lg)',
    },
  },
  'hue-tag': {
    description: 'Compact tag in 9 pastel hues.',
    dataAttributes: {
      'data-hue': 'Current hue',
      'data-tone': 'Current surface style (soft | solid | neutral)',
    },
  },
  'status-pill': {
    description: 'Pill badge for 5 semantic states: normal, warning, error, info, and disabled.',
    dataAttributes: {
      'data-status': 'Current status (normal | warning | error | info | disabled)',
    },
  },
  'status-dot': {
    description: 'Indicator dot for online or alert states, with optional pulse animation.',
    dataAttributes: {
      'data-status': 'Current status (normal | warning | error | info | disabled)',
    },
  },
  'count-badge': {
    description: 'Compact badge for displaying numeric counts.',
  },
  kbd: {
    description: 'A label for keys and key combinations. Bind shortcuts in your app.',
    dataAttributes: {
      'data-variant': 'Visual style (soft | raised | ghost)',
      'data-size': 'Size preset (sm | md)',
    },
  },
  'item-icon': {
    description: 'Tinted icon badge for list rows and inline headings.',
  },
  'feature-icon': {
    description: 'Glaze icon container for primary card visuals and feature entries.',
    dataAttributes: {
      'data-hue': 'Current hue (accent | sky | mint | ... | coral | neutral)',
      'data-surface': 'Current surface backdrop (none | soft | tinted | solid)',
    },
  },
  // 4. Inputs & Forms (16)
  input: {
    description: 'Single-line text input with optional leading and trailing addons.',
    dataAttributes: {
      'data-disabled': 'Present when the input is disabled',
      'data-focused': 'Present when the input is focused',
      'data-invalid': 'Present when validation fails inside a Field',
      'data-align': 'Alignment of InputGroupAddon (inline-start | inline-end)',
    },
  },
  textarea: {
    description: 'Multi-line text input field.',
  },
  field: {
    description: 'Composes a label, control, description, and validation message.',
    dataAttributes: {
      'data-invalid': 'Present when field validation fails',
      'data-valid': 'Present when field validation passes',
      'data-dirty': 'Present when the field value has changed',
      'data-touched': 'Present when the field has been blurred',
    },
  },
  fieldset: {
    description: 'Grouped form fields with a shared legend.',
    dataAttributes: {
      'data-disabled': 'Present when the fieldset is disabled',
    },
  },
  form: {
    description: 'Form wrapper built on TanStack Form with validation and error feedback.',
    dataAttributes: {
      'data-invalid': 'Present when validation fails (synced to FormItem, FormLabel, and FormControl children)',
      'data-valid': 'Present when the field is touched and valid',
      'data-dirty': 'Present when the field value differs from its default',
      'data-touched': 'Present when the field has been touched or blurred',
      'data-validating': 'Present while an async validator is running',
      'data-submitting': 'Present on FormSubmit during async submission',
    },
  },
  'number-field': {
    description: 'Numeric input with increment/decrement controls, bounds, and unit labels.',
    dataAttributes: {
      'data-disabled': 'Present when disabled',
      'data-scrubbing': 'Present while dragging the scrub area to adjust the value',
    },
  },
  'password-field': {
    description: 'Password input with a show / hide button.',
    dataAttributes: {
      'data-revealed': 'Present while the password is shown as plain text',
      'data-disabled': 'Present when the input and button are disabled',
      'data-invalid': 'Present when validation fails inside a Field',
    },
  },
  'otp-field': {
    description: 'Segmented verification code input with paste support.',
    dataAttributes: {
      'data-filled': 'Present when the slot contains a character',
      'data-focused': 'Present when the slot is focused',
    },
  },
  'phone-field': {
    description: 'Phone number with a searchable country picker, grouped as you type.',
    dataAttributes: {
      'data-invalid': 'Present on the input when the length is wrong or a Field marks it invalid',
    },
  },
  'credit-card-field': {
    description: 'Card number, expiry, and security code, with the network detected.',
    dataAttributes: {
      'data-brand': 'Detected network, on the brand part',
      'data-invalid': 'Present on an input that is wrong or unfinished and has lost focus',
    },
  },
  'iban-field': {
    description: 'International bank account number in groups of four, checked for typos.',
    dataAttributes: {
      'data-invalid': 'Present on the input when the number is wrong or unfinished and focus has left',
    },
  },
  slider: {
    description: 'Single-value or range slider control.',
    dataAttributes: {
      'data-dragging': 'Present while dragging the thumb',
      'data-disabled': 'Present when disabled',
    },
  },
  'scrub-slider': {
    description: 'Row that is a slider end to end, with a number you can also type.',
    dataAttributes: {
      'data-dragging': 'Present while dragging',
      'data-editing': 'Present on ScrubSliderInput while the number is being typed',
      'data-disabled': 'Present when disabled',
    },
  },
  'file-upload': {
    description: 'File uploader with drag-and-drop, type/size validation, and progress list.',
    dataAttributes: {
      'data-dragging': 'Present while dragging files over the dropzone',
      'data-status': 'Upload item status (idle | uploading | done | error)',
      'data-disabled': 'Present when uploading is disabled',
    },
  },
  'inline-edit': {
    description: 'Click or press Enter to edit text in place without layout shift.',
    dataAttributes: {
      'data-editing': 'Present while in edit mode',
      'data-disabled': 'Present when disabled',
    },
  },
  questionnaire: {
    description: 'Form that asks one question at a time, with single choice, multiple choice, and free text answers.',
    dataAttributes: {
      'data-active': 'Present on the current question',
      'data-status': 'Question status (unanswered | answered | skipped)',
      'data-type': 'Choice type (radio | checkbox)',
      'data-checked': 'Present on selected choices',
      'data-shortcut': 'Key assigned to a choice or button',
      'data-filled': 'Present when the input has text',
      'data-invalid': 'Present after moving on without an answer, or when validation fails',
      'data-disabled': 'Present when disabled',
    },
  },
  // 5. Selection (14)
  checkbox: {
    description: 'Checkbox control with indeterminate state support.',
    dataAttributes: {
      'data-checked': 'Present when checked',
      'data-unchecked': 'Present when unchecked',
      'data-indeterminate': 'Present when indeterminate',
      'data-disabled': 'Present when disabled',
    },
  },
  'checkbox-group': {
    description: 'Group of checkboxes with select-all support.',
    dataAttributes: {
      'data-disabled': 'Present when the entire group is disabled',
    },
  },
  radio: {
    description: 'Radio option used inside a RadioGroup.',
    dataAttributes: {
      'data-checked': 'Present when selected',
      'data-unchecked': 'Present when unselected',
      'data-disabled': 'Present when disabled',
    },
  },
  'radio-group': {
    description: 'Group of mutually exclusive radio options.',
    dataAttributes: {
      'data-disabled': 'Present when the entire group is disabled',
    },
  },
  switch: {
    description: 'Toggle switch with customizable accent hues.',
    dataAttributes: {
      'data-checked': 'Present when turned on',
      'data-unchecked': 'Present when turned off',
      'data-disabled': 'Present when disabled',
    },
  },
  'segmented-control': {
    description: 'Pill-shaped switcher for selecting one option from a small set.',
    dataAttributes: {
      'data-active': 'Present on the active segment item',
      'data-disabled': 'Present when the segment item is disabled',
    },
  },
  select: {
    description: 'Dropdown select control with option groups and search.',
    dataAttributes: {
      'data-popup-open': 'Present when the dropdown list is open',
      'data-highlighted': 'Present on the keyboard- or pointer-highlighted item',
      'data-selected': 'Present on the currently selected item',
      'data-starting-style': 'Present on the initial enter animation frame',
      'data-ending-style': 'Present on the final exit animation frame',
    },
  },
  combobox: {
    description: 'Searchable dropdown select supporting single and multiple values.',
    dataAttributes: {
      'data-popup-open': 'Present when the options popup is open',
      'data-highlighted': 'Present on the highlighted option',
      'data-selected': 'Present on a selected option',
      'data-invalid': 'Present when ComboboxTagInput holds text that failed validation',
    },
  },
  autocomplete: {
    description: 'Text input that shows matching suggestions as you type.',
    dataAttributes: {
      'data-popup-open': 'Present when the suggestion list is open',
      'data-highlighted': 'Present on the highlighted suggestion',
    },
  },
  listbox: {
    description: 'Always-visible option list for single or multiple selection.',
    dataAttributes: {
      'data-selected': 'Present on a selected option',
      'data-highlighted': 'Present on the focused option',
      'data-disabled': 'Present when the option or the whole list is disabled',
      'data-orientation': 'List orientation (vertical | horizontal)',
    },
  },
  rating: {
    description: 'Star rating control supporting full stars, half stars, read-only mode, and keyboard navigation.',
    dataAttributes: {
      'data-readonly': 'Present in read-only display mode',
      'data-disabled': 'Present when disabled',
    },
  },
  'color-swatch': {
    description: 'Compact circular color picker preconfigured with 9 pastel hues.',
    dataAttributes: {
      'data-checked': 'Present on the selected swatch',
    },
  },
  'color-picker': {
    description: 'Picks any color by eye or by typing HEX, RGB, HSL, or OKLCH.',
    dataAttributes: {
      'data-popup-open': 'Present while the popup is open',
      'data-invalid': 'Present when the typed text is not a color',
      'data-disabled': 'Present when disabled',
    },
  },
  'emoji-picker': {
    description: 'Emoji panel with search, categories, and skin tones.',
    dataAttributes: {
      'data-epr-active': 'Present on the hovered or focused emoji and the current category',
      'data-epr-part': 'Name of an inner element, for styling',
    },
  },
  // 6. Date & Time (7)
  calendar: {
    description: 'Date calendar supporting single, multiple, and range selection.',
    dataAttributes: {
      'data-accent': 'Accent color theme (accent | ink | sky | mint | peach | lilac | rose | lemon | aqua | periwinkle | coral)',
      'data-surface': 'Outer surface style (card | soft | embedded)',
      'data-size': 'Day cell size density (sm | md | lg)',
      'data-selected-single': 'Present on selected day buttons in single or multiple mode',
      'data-range-start': 'Present on the start date button of a selected range',
      'data-range-middle': 'Present on intermediate date buttons within a selected range',
      'data-range-end': 'Present on the end date button of a selected range',
      'data-today': 'Present on today’s date button',
      'data-outside': 'Present on leading or trailing days outside the current month',
      'data-disabled': 'Present on unselectable disabled dates',
    },
  },
  'date-picker': {
    description: 'Picks a day or a range of days, in a popup or on the page.',
    dataAttributes: {
      'data-popup-open': 'Present on the trigger while the popup is open',
      'data-placeholder': 'Present on the value while no date is selected',
    },
  },
  'week-picker': {
    description: 'Picks a whole week or several in a row.',
    dataAttributes: {
      'data-popup-open': 'Present on the trigger while the popup is open',
      'data-placeholder': 'Present on the value while nothing is selected',
    },
  },
  'month-picker': {
    description: 'Picks a month or a range of months.',
    dataAttributes: {
      'data-popup-open': 'Present on the trigger while the popup is open',
      'data-placeholder': 'Present on the value while nothing is selected',
      'data-selected': 'Present on the selected cell or both ends of a range',
      'data-in-range': 'Present on every cell in the range',
      'data-today': 'Present on the current month',
      'data-disabled': 'Present on cells that can’t be picked',
    },
  },
  'quarter-picker': {
    description: 'Picks a quarter or a range of quarters.',
    dataAttributes: {
      'data-popup-open': 'Present on the trigger while the popup is open',
      'data-placeholder': 'Present on the value while nothing is selected',
      'data-selected': 'Present on the selected cell or both ends of a range',
      'data-in-range': 'Present on every cell in the range',
      'data-today': 'Present on the current quarter',
      'data-disabled': 'Present on cells that can’t be picked',
    },
  },
  'year-picker': {
    description: 'Picks a year or a range of years.',
    dataAttributes: {
      'data-popup-open': 'Present on the trigger while the popup is open',
      'data-placeholder': 'Present on the value while nothing is selected',
      'data-selected': 'Present on the selected cell or both ends of a range',
      'data-in-range': 'Present on every cell in the range',
      'data-today': 'Present on the current year',
      'data-disabled': 'Present on cells that can’t be picked',
    },
  },
  'time-field': {
    description: 'Time of day typed one part at a time: hour, minute, and optional seconds.',
    dataAttributes: {
      'data-focused': 'Present while any part has focus',
      'data-filled': 'Present when the time is complete',
      'data-invalid': 'Present when out of range, incomplete, or invalid in a Field',
      'data-disabled': 'Present when disabled',
      'data-readonly': 'Present when read-only',
      'data-placeholder': 'Present on parts that are still empty',
    },
  },
  // 7. Navigation & Menus (11)
  tabs: {
    description: 'Tabbed interface for switching between content views.',
    dataAttributes: {
      'data-active': 'Present on the active tab trigger',
      'data-orientation': 'Layout orientation (horizontal | vertical)',
    },
  },
  breadcrumb: {
    description: 'Navigation trail showing the current page hierarchy.',
  },
  pagination: {
    description: 'Standalone pill pagination with first, last, and ellipsis truncation.',
    dataAttributes: {
      'data-size': 'Page item size (sm | md)',
      'data-active': 'Present on the active page item',
    },
  },
  stepper: {
    description: 'Horizontal or vertical step flow with summaries for completed steps.',
    dataAttributes: {
      'data-orientation': 'Layout orientation (horizontal | vertical)',
      'data-status': 'Step status (complete | active | pending)',
    },
  },
  'navigation-menu': {
    description: 'Site navigation bar with expandable dropdown panels.',
    dataAttributes: {
      'data-popup-open': 'Present when the navigation panel is open',
      'data-active': 'Present on the active navigation link',
    },
  },
  sidebar: {
    description: 'Application sidebar that collapses to an icon rail on desktop and a drawer on mobile.',
    dataAttributes: {
      'data-state': 'Desktop sidebar state (expanded | collapsed)',
      'data-collapsible': 'Collapse mode (icon | offcanvas | "")',
      'data-variant': 'Appearance variant (floating | sidebar | inset)',
      'data-side': 'Anchored side (left | right)',
      'data-active': 'Present on the active route menu item',
    },
  },
  menu: {
    description: 'Dropdown menu triggered by a button, with optional search.',
    dataAttributes: {
      'data-popup-open': 'Present when the menu is open',
      'data-highlighted': 'Present on the focused menu item',
      'data-variant': 'Menu item variant (default | danger)',
      'data-starting-style': 'Present on the enter animation frame',
      'data-ending-style': 'Present on the exit animation frame',
    },
  },
  'context-menu': {
    description: 'Menu opened by right-clicking a target area.',
    dataAttributes: {
      'data-popup-open': 'Present when the context menu is open',
      'data-highlighted': 'Present on the highlighted menu item',
    },
  },
  menubar: {
    description: 'Desktop-style top menu bar.',
    dataAttributes: {
      'data-popup-open': 'Present on the active menu trigger',
      'data-instant': 'Removes transition delay when switching quickly between menus',
    },
  },
  command: {
    description: 'A palette for finding pages and running commands.',
    dataAttributes: {
      'data-selected': 'Present on the highlighted command item (cmdk)',
      'data-disabled': 'Present on disabled command items',
      'data-open': 'Present when CommandDialog is open',
    },
  },
  'trigger-menu': {
    description: 'Suggestions at the caret, opened by typing a character such as @ or /.',
    dataAttributes: {
      'data-popup-open': 'Present while the suggestions are open',
      'data-highlighted': 'Present on the highlighted suggestion',
      'data-disabled': 'Present on disabled suggestions or a disabled input',
    },
  },
  // 8. Overlays (8)
  tooltip: {
    description: 'Brief label displayed on hover or focus.',
    dataAttributes: {
      'data-open': 'Present when the tooltip is visible',
      'data-instant': 'Skips open delay when moving continuously between tooltips',
    },
  },
  popover: {
    description: 'Floating panel triggered on click for forms and quick actions.',
    dataAttributes: {
      'data-open': 'Present when the popover is open',
      'data-side': 'Resolved placement side (top | bottom | left | right)',
      'data-starting-style': 'Initial state of the enter animation',
      'data-ending-style': 'Final state of the exit animation',
    },
  },
  'preview-card': {
    description: 'Hover-triggered preview card for links.',
    dataAttributes: {
      'data-open': 'Present when the preview card is open',
      'data-starting-style': 'Initial state of the enter animation',
      'data-ending-style': 'Final state of the exit animation',
    },
  },
  dialog: {
    description: 'Centered modal dialog.',
    dataAttributes: {
      'data-open': 'Present when the dialog is open',
      'data-starting-style': 'Initial state of the enter animation',
      'data-ending-style': 'Final state of the exit animation',
    },
  },
  'alert-dialog': {
    description: 'Confirmation dialog for irreversible actions; backdrop clicks do not dismiss it.',
    dataAttributes: {
      'data-open': 'Present when the alert dialog is open',
      'data-starting-style': 'Initial state of the enter animation',
      'data-ending-style': 'Final state of the exit animation',
    },
  },
  drawer: {
    description: 'Slide-out panel anchored to a viewport edge.',
    dataAttributes: {
      'data-swipe-direction': 'Dismiss swipe direction (right | left | down | up)',
      'data-swiping': 'Present while dragging to dismiss the drawer',
      'data-starting-style': 'Initial position for enter animation',
      'data-ending-style': 'Target position for exit animation',
    },
  },
  lightbox: {
    description: 'Full-screen image viewer opened from thumbnails, with zoom and gallery navigation.',
    dataAttributes: {
      'data-width': "Set on LightboxTrigger: the full image's natural width",
      'data-height': "Set on LightboxTrigger: the full image's natural height",
    },
  },
  'floating-panel': {
    description: 'Window that can be dragged, resized, and folded while the page stays usable.',
    dataAttributes: {
      'data-collapsed': 'Present while folded to the header',
      'data-maximized': 'Present while filling its bounds',
      'data-gesture': 'Present while moving or resizing',
      'data-open': 'Present while open',
    },
  },
  // 9. Feedback (7)
  alert: {
    description: 'Inline status banner supporting 5 semantic states and action buttons.',
    dataAttributes: {
      'data-status': 'Semantic status (normal | warning | error | info | disabled)',
      'data-variant': 'Surface intensity (soft | tinted)',
    },
  },
  toast: {
    description: 'Corner notification overlay with automatic stacking.',
    dataAttributes: {
      'data-position': 'Viewport anchor position (top/bottom × left/center/right)',
      'data-status': 'Semantic toast status (normal / warning / error / info / disabled / loading)',
      'data-bump': 'Scale-pulse animation marker on repeated ID trigger or status update (a / b)',
      'data-expanded': 'Present when the toast stack is expanded',
      'data-behind': 'Present on collapsed items behind the front toast',
      'data-swiping': 'Present while swiping to dismiss',
      'data-swipe-direction': 'Swipe dismiss direction (up / down / left / right)',
      'data-limited': 'Present when hidden beyond the visible stack limit',
    },
  },
  progress: {
    description: 'Linear, circular, and segmented progress indicators.',
    dataAttributes: {
      'data-complete': 'Present when progress reaches 100%',
      'data-indeterminate': 'Present in indeterminate progress state',
    },
  },
  meter: {
    description: 'Usage and quota gauge that shifts color automatically at thresholds.',
  },
  skeleton: {
    description: 'Loading placeholder block that adapts to the surrounding card tone.',
    dataAttributes: {
      'data-variant': 'Animation style (pulse | shimmer)',
      'data-shape': 'Border radius shape (pill | box | circle | tile)',
    },
  },
  'empty-state': {
    description: 'Placeholder view with prompt and actions for empty lists, tables, or chats.',
    dataAttributes: {
      'data-size': 'Size preset (sm | md | lg)',
      'data-surface': 'Surface background (transparent | soft)',
    },
  },
  confetti: {
    description: 'Throws confetti when something is worth celebrating.',
  },
  // 10. Data Display (14)
  table: {
    description: 'Base table with three row densities and optional sticky header.',
    dataAttributes: {
      'data-density': 'Table row density (compact | comfortable | spacious)',
      'data-state': 'Highlights row background when set to selected',
    },
  },
  'data-table': {
    description: 'Data table built on TanStack Table with sorting, search, filters, selection, and pagination.',
    dataAttributes: {
      'data-density': 'Table row density (compact | comfortable | spacious)',
      'data-state': 'Set to selected on checked rows',
    },
  },
  'key-value-list': {
    description: 'Key-value property list with copy and masked secrets that can load on demand.',
    dataAttributes: {
      'data-layout': 'Layout mode (list | grid)',
      'data-revealed': 'Present when a masked secret is revealed',
      'data-loading': 'Present while a masked secret loads its plaintext',
      'data-error': 'Present when loading a masked secret failed',
    },
  },
  'tree-view': {
    description: 'Hierarchical tree with expand/collapse, indent guides, and checkboxes.',
    dataAttributes: {
      'data-open': 'Present when a branch node is expanded',
      'data-selected': 'Present on the selected node',
    },
  },
  'sortable-list': {
    description: 'List people reorder by dragging or from the keyboard.',
    dataAttributes: {
      'data-dragging': 'Present on the item being moved',
      'data-disabled': 'Present on items that cannot be moved',
      'data-orientation': 'vertical or horizontal',
    },
  },
  timeline: {
    description: 'Vertical chronological event list.',
    dataAttributes: {
      'data-status': 'Event node status (normal | warning | error | info | disabled)',
    },
  },
  accordion: {
    description: 'Stack of collapsible content panels.',
    dataAttributes: {
      'data-open': 'Present when the panel is expanded',
      'data-panel-open': 'Present on the trigger when its panel is expanded',
      'data-disabled': 'Present when the item is disabled',
    },
  },
  collapsible: {
    description: 'Single expandable and collapsible content section.',
    dataAttributes: {
      'data-open': 'Present when expanded',
      'data-panel-open': 'Present on the trigger when the panel is expanded',
    },
  },
  carousel: {
    description: 'Horizontal or vertical set of slides to swipe through, built on Embla.',
    dataAttributes: {
      'data-orientation': 'Scroll direction (horizontal | vertical)',
      'data-active': 'Present on the indicator of the current position',
    },
  },
  'rolling-number': {
    description: 'Tabular numeric display that smoothly animates value transitions.',
    dataAttributes: {
      'data-trend': 'Direction of change (up | down | flat)',
    },
  },
  'json-viewer': {
    description: 'Structured JSON viewer with syntax coloring, collapse counts, and JSONPath copy.',
    dataAttributes: {
      'data-surface': 'Surface background (soft | white)',
    },
  },
  'qr-code': {
    description: 'Vector QR code with a choice of shape, color, and logo.',
    dataAttributes: {
      'data-invalid': 'Present when the content is too long to encode',
    },
  },
  barcode: {
    description: 'One-dimensional barcode in Code 128, EAN-13, and other formats.',
    dataAttributes: {
      'data-format': 'Barcode format',
      'data-invalid': 'Present when the content does not fit the format',
    },
  },
  'matrix-code': {
    description: 'Data Matrix, Aztec, and PDF417 codes.',
    dataAttributes: {
      'data-format': 'data-matrix, aztec, or pdf417',
      'data-invalid': 'Present when the content is too long or has unsupported characters',
    },
  },
  // 11. Charts & DataViz (17)
  chart: {
    description: 'Building blocks for your own Recharts charts: container, tooltip, legend, bands and markers, range slider, drag to zoom, and pattern fills.',
  },
  'line-chart': {
    description: 'Line chart with forecast dashes, bands and markers, error bars, a range slider, drag to zoom, and synced charts.',
  },
  'area-chart': {
    description: 'Area chart with stacking, streams, value ranges, colors by sign, a range slider, drag to zoom, and synced charts.',
  },
  'bar-chart': {
    description: 'Vertical and horizontal bars with grouping, stacking, negative values, floating bars, error bars, a range slider, and drag to zoom.',
  },
  'composed-chart': {
    description: 'Bars, lines, areas, and points in one chart, with dual Y axes, forecast ranges, a range slider, and drag to zoom.',
  },
  'pie-chart': {
    description: 'Pie and donut chart with two rings, half circles, slice labels, and click to select.',
  },
  'radial-chart': {
    description: 'Multi-ring radial progress chart and semi-circular gauge.',
  },
  'radar-chart': {
    description: 'Radar chart for comparing multi-dimensional series.',
  },
  'scatter-chart': {
    description: 'Scatter plot and bubble chart with fitted lines, point names, error bars, quadrants, and log axes.',
  },
  'spark-chart': {
    description: 'Axis-free sparkline chart designed to sit inside cards.',
  },
  'bullet-chart': {
    description: 'Bullet chart with three qualitative ranges and a target marker for SLOs and quotas.',
  },
  'waterfall-chart': {
    description: 'Waterfall bridge chart with cumulative totals colored by trend direction.',
  },
  'candlestick-chart': {
    description: 'Open-high-low-close candles with optional volume, moving averages, price lines, and a range slider.',
  },
  'funnel-chart': {
    description: 'Stage conversion funnel with step-to-step conversion rates.',
    dataAttributes: {
      'data-variant': 'Layout style (bars | centered)',
    },
  },
  'heatmap-chart': {
    description: '2D grid density and activity heatmap with cell tooltips.',
    dataAttributes: {
      'data-level': 'Cell intensity level (0..4)',
    },
  },
  'treemap-chart': {
    description: 'Proportional area treemap for cost, storage, and sector breakdown.',
  },
  'sunburst-chart': {
    description: 'Rings of nested categories; each ring outward splits the segments of the ring before it.',
  },
  'sankey-chart': {
    description: 'Sankey diagram visualizing node flows and proportional band widths.',
  },
  globe: {
    description: 'Dotted globe to spin, with places and routes marked on it.',
  },
  // 12. AI Elements (17)
  'ai-conversation': {
    description: 'Chat message list, bubbles, citations, and queued follow-up prompts.',
    dataAttributes: {
      'data-at-bottom': 'Present when the conversation scroll view is at the bottom',
      'data-role': 'Message sender role (user | assistant | system)',
      'data-variant': 'Message surface style (flat | bubble | tinted)',
      'data-active': 'Present when a quick message action button is active',
    },
  },
  'ai-prompt-input': {
    description: 'AI prompt composer with attachments, connector bar, send, and stop controls.',
    dataAttributes: {
      'data-surface': 'Composer background (white | soft)',
      'data-active': 'Present when a toolbar capability toggle is active',
      'data-status': 'Submit button state (ready | submitted | streaming | error)',
    },
  },
  'ai-suggestions': {
    description: 'Quick prompt suggestion chips and pending task queue.',
    dataAttributes: {
      'data-layout': 'Suggestion layout mode (wrap | scroll)',
      'data-variant': 'Suggestion style (neutral | tinted)',
      'data-status': 'Queued task status (pending | running | completed)',
    },
  },
  'ai-voice': {
    description: 'Five-state voice orb, live audio level bars, and speech captions.',
    dataAttributes: {
      'data-state': 'Voice state (idle | connecting | listening | thinking | speaking)',
    },
  },
  'ai-reasoning': {
    description: 'Collapsible AI reasoning panel with live timer and skip-to-answer action.',
    dataAttributes: {
      'data-streaming': 'Present while reasoning text is streaming',
      'data-panel-open': 'Present when the reasoning details panel is expanded',
    },
  },
  'ai-chain-of-thought': {
    description: 'Timeline view for multi-step AI retrieval and analysis.',
    dataAttributes: {
      'data-status': 'Step status (complete | active | pending | error)',
    },
  },
  'ai-plan': {
    description: 'Task breakdown and execution progress generated by an AI agent.',
    dataAttributes: {
      'data-streaming': 'Present while the plan is still generating',
      'data-status': 'Plan step status (pending | running | done | skipped | error)',
    },
  },
  'ai-tool-call': {
    description: 'Displays a tool invocation’s status, structured arguments, and output.',
    dataAttributes: {
      'data-panel-open': 'Present when tool input/output details are expanded',
      'data-tool-state': 'Invocation state (input-streaming | input-available | approval-requested | output-available | output-error)',
    },
  },
  'ai-confirmation': {
    description: 'Human-in-the-loop approval prompt before an agent runs sensitive actions.',
    dataAttributes: {
      'data-state': 'Approval state (requested | approved | rejected)',
      'data-risk': 'Action risk level (low | medium | high)',
    },
  },
  'ai-clarifying-question': {
    description: 'Follow-up prompt with quick options and custom input that collapses to a summary after answering.',
    dataAttributes: {
      'data-answered': 'Present when answered and collapsed',
      'data-selected': 'Present on the selected option',
    },
  },
  'ai-sources': {
    description: 'Reference source list and inline citation badges for AI answers.',
    dataAttributes: {
      'data-panel-open': 'Present when the sources list is expanded',
    },
  },
  'ai-code-block': {
    description: 'Code block with diff highlighting and terminal output for AI responses.',
    dataAttributes: {
      'data-variant': 'Code block surface theme (light | dark)',
      'data-status': 'Terminal execution status (running | success | error)',
    },
  },
  'ai-artifact': {
    description: 'Preview pane and checkpoints for AI-generated artifacts.',
    dataAttributes: {
      'data-view': 'Active view mode (preview | code)',
    },
  },
  'ai-diff-review': {
    description: 'Review and accept or reject AI-generated code patches hunk by hunk.',
    dataAttributes: {
      'data-decision': 'Hunk review decision (pending | accepted | rejected)',
    },
  },
  'ai-context-meter': {
    description: 'Context window token meter and model selector.',
    dataAttributes: {
      'data-popup-open': 'Present when the usage breakdown or model selector popover is open',
      'data-highlighted': 'Present on the model under the pointer or keyboard highlight',
      'data-selected': 'Present on the chosen model',
    },
  },
  'ai-trace-waterfall': {
    description: 'Waterfall timeline showing multi-agent and tool span durations and costs.',
    dataAttributes: {
      'data-kind': 'Span type (agent | llm | tool | retrieval)',
      'data-status': 'Execution status (running | complete | error)',
      'data-selected': 'Present on the selected span',
    },
  },
  'ai-guardrail': {
    description: 'Policy block alert, prompt injection warning, and monospace PII redaction.',
    dataAttributes: {
      'data-kind': 'Interception type (policy | injection | pii)',
      'data-revealed': 'Present when redacted text is temporarily revealed',
    },
  },
  // 13. Topology & Architecture (6)
  'topology-canvas': {
    description: 'Zoomable, pannable topology canvas with automatic layout and upstream/downstream highlighting.',
    dataAttributes: {
      'data-surface': 'Canvas background mode (canvas | transparent)',
      'data-direction': 'Current layout direction (LR | TB)',
    },
  },
  'topology-node': {
    description: 'Architecture node for servers, databases, and network devices.',
    dataAttributes: {
      'data-kind': 'Node semantic kind (26 types including service | database | firewall | switch)',
      'data-status': 'Current health status (normal | warning | error | info | disabled)',
      'data-selected': 'Present when the node is selected',
      'data-dimmed': 'Present when dimmed during path tracing or filtering',
    },
  },
  'topology-group': {
    description: 'Grouping container for nodes such as VPCs, availability zones, and racks.',
    dataAttributes: {
      'data-kind': 'Group type (vpc | az | subnet | cluster | vlan | rack | zone)',
      'data-status': 'Aggregated group health status',
      'data-collapsed': 'Present when the group is collapsed',
      'data-selected': 'Present when the group is selected',
      'data-dimmed': 'Present when dimmed during path tracing or filtering',
    },
  },
  'topology-edge': {
    description: 'Connection line between nodes with directional arrows, status styling, and animated traffic flow.',
    dataAttributes: {
      'data-status': 'Link health status (normal | warning | error | disabled)',
      'data-selected': 'Present when the link is selected',
    },
  },
  'topology-controls': {
    description: 'Toolbar, legend, and minimap controls for the topology canvas.',
  },
  'topology-inspector': {
    description: 'Detail panel opened when inspecting a selected node, group, or edge.',
    dataAttributes: {
      'data-kind': 'Inspected element type (edge | group | node kind)',
      'data-status': 'Current health status of the inspected element',
    },
  },

}

export const CARDS_EN = {
  // S (1×1) — 40 cards
  StatusCard: {
    enName: 'System Status',
    slots: 'Label · large status text · status dot',
  },
  MetricCard: {
    enName: 'KPI Metric',
    slots: 'Label · primary figure · unit · icon',
  },
  ProgressCard: {
    enName: 'Progress & Quota',
    slots: 'Label · percentage or used/total · linear progress bar · caption',
  },
  RingCard: {
    enName: 'Ring Progress & Score',
    slots: 'Single or multi-ring radial progress · center metric · legend',
  },
  SparkMetricCard: {
    enName: 'Sparkline Metric',
    slots: 'KPI · delta pill · area, bar, or line sparkline',
  },
  DotMatrixCard: {
    enName: 'Dot Matrix',
    slots: 'Label · 24-dot matrix · summary stat',
  },
  GaugeCard: {
    enName: 'Arc Gauge',
    slots: 'Label · arc gauge · percentage',
  },
  QuickEntryCard: {
    enName: 'Quick Entry',
    slots: 'Icon or platform badge · title · count badge · arrow',
  },
  CompareCard: {
    enName: 'Two-Item Compare',
    slots: 'Paired comparison bars · delta',
  },
  CountdownCard: {
    enName: 'Countdown',
    slots: 'Event name · days remaining · progress blocks',
  },
  SwitchCard: {
    enName: 'Quick Switch',
    slots: 'Icon · live Switch toggle',
  },
  MembersCard: {
    enName: 'Team Members',
    slots: 'Headcount · avatar group · activity note',
  },
  ClockCard: {
    enName: 'World Clock',
    slots: 'City · live time · date',
  },
  WeatherCard: {
    enName: 'Weather',
    slots: 'City · temperature · feels-like and humidity',
  },
  BatteryCard: {
    enName: 'Battery Level',
    slots: 'Device · 5-cell charge bar · remaining runtime',
  },
  TemperatureCard: {
    enName: 'Thermostat',
    slots: 'Room · interactive +/- temperature controls',
  },
  StreakCard: {
    enName: 'Daily Streak',
    slots: 'Day count · 7-day completion dots',
  },
  RatingCard: {
    enName: 'Star Rating',
    slots: 'Large score · 5-star display · review count',
  },
  SliderControlCard: {
    enName: 'Slider Control',
    slots: 'Live value · embedded Slider',
  },
  MiniCalendarDayCard: {
    enName: 'Today Date',
    slots: 'Month pill · oversized day number · event count',
  },
  HealthPulseCard: {
    enName: 'Heart Rate',
    slots: 'Large BPM value · ECG sparkline',
  },
  WaterIntakeCard: {
    enName: 'Water Intake',
    slots: 'Cup count · interactive +1 increment',
  },
  SignalStrengthCard: {
    enName: 'Signal Strength',
    slots: 'SSID · 4-bar signal indicator · latency',
  },
  DiskTempCard: {
    enName: 'Hardware Temp',
    slots: 'Temperature · vertical thermometer bar · device name',
  },
  TagCloudCard: {
    enName: 'Tag Cloud',
    slots: 'Title · multi-hue HueTag cluster',
  },
  QuickActionGridCard: {
    enName: 'Quick Actions',
    slots: '4 high-density shortcut buttons',
  },
  AiTokenBudgetCard: {
    enName: 'Token Budget',
    slots: 'Radial token usage · cache hit rate · cost',
  },
  AiAgentStatusCard: {
    enName: 'Agent Status',
    slots: 'Model badge · status dot · active subagent count',
  },
  SocialFollowerCard: {
    enName: 'Followers',
    slots: 'Platform preset · follower count · growth pill · follow button',
  },
  SocialStatusCard: {
    enName: 'Social Status',
    slots: 'Platform badge · status dot · current activity',
  },
  SocialQrCard: {
    enName: 'QR Contact',
    slots: 'Brand badge · adaptive dot QR code · one-click handle copy',
  },
  SocialSupportCard: {
    enName: 'Creator Support',
    slots: 'Supporter avatars · goal progress bar · tiered tip options',
  },
  SocialCommunityInviteCard: {
    enName: 'Community Invite',
    slots: 'Online status dot · member avatars · one-click join button',
  },
  QuoteCard: {
    enName: 'Market Quote',
    slots: 'Ticker/pair · change pill · last price · intraday sparkline · high/low',
  },
  MarketSentimentCard: {
    enName: 'Market Sentiment',
    slots: 'Sentiment pill · 4-segment arc gauge with needle · prior day/week delta',
  },
  HoldActionCard: {
    enName: 'Hold to Confirm',
    slots: 'Risky action note · press-and-hold confirmation button',
  },
  SslCertExpiryCard: {
    enName: 'SSL Certificate',
    slots: 'Domain · days left · auto-renew status · expiry bar',
  },
  SavingsGoalCard: {
    enName: 'Savings Goal',
    slots: 'Saved amount · target percentage · progress bar · monthly contribution',
  },
  PollCard: {
    enName: 'Quick Poll',
    slots: 'Question · votable option bars · live percentages and vote counts',
  },
  BrandColorCard: {
    enName: 'Brand Color',
    slots: 'Color sample · contrast ratio · color picker',
  },

  // W (2×1) — 57 cards
  AreaTrendCard: {
    enName: 'Area Trend',
    slots: 'Single or stacked area chart · current value · legend',
  },
  LineTrendCard: {
    enName: 'Line Trend & Target',
    slots: 'Dual-line comparison or target reference line · status pill',
  },
  AppLauncherCard: {
    enName: 'App Launcher',
    slots: '8-tile colorful app shortcut grid',
  },
  StepsCard: {
    enName: 'Step Flow',
    slots: 'Numbered progress steps · active step indicator',
  },
  ObjectDetailCard: {
    enName: 'Object Details',
    slots: 'Icon · title · key-value attributes',
  },
  MultiMetricCard: {
    enName: 'Multi-Metric',
    slots: '3-column metrics · optional deltas and mini bars',
  },
  HeatmapCard: {
    enName: 'Activity Heatmap',
    slots: '7×24 intensity matrix grid',
  },
  AlertBannerCard: {
    enName: 'Alert Banner',
    slots: 'Title · description · action button',
  },
  DistributionBarCard: {
    enName: 'Distribution Bar',
    slots: 'Stacked proportional color bar · horizontal legend or vertical breakdown',
  },
  MediaPlayerCard: {
    enName: 'Media Player',
    slots: 'Cover art · play/pause/skip · scrubber bar · compact S mode',
  },
  UptimeStripCard: {
    enName: '30-Day Uptime',
    slots: '30 daily availability bars · hover tooltip',
  },
  ProfileCard: {
    enName: 'Profile Bio',
    slots: 'Verified avatar · bio/role · follow/share actions or 3-column stats',
  },
  CommandLauncherCard: {
    enName: 'Command Search',
    slots: 'Inline fuzzy command filtering and execution',
  },
  FlightRouteCard: {
    enName: 'Flight Route',
    slots: 'Airport codes · dashed flight path · gate info',
  },
  WeatherForecastCard: {
    enName: '5-Day Forecast',
    slots: '5-day high/low temperatures and precipitation chance',
  },
  ServerResourceCard: {
    enName: 'Server Resources',
    slots: 'Node name · status · resource usage rings',
  },
  BudgetMeterCard: {
    enName: 'Budget Meter',
    slots: 'Threshold-aware semantic Meter · category tags',
  },
  PomodoroCard: {
    enName: 'Pomodoro Timer',
    slots: 'Live countdown timer · start/reset controls',
  },
  QuickNoteCard: {
    enName: 'Quick Note',
    slots: 'Editable note area · character count',
  },
  DeviceControlStripCard: {
    enName: 'Device Switches',
    slots: '3 toggleable smart device switches',
  },
  MilestoneBannerCard: {
    enName: 'Milestone',
    slots: 'Version tag · progress bar · owner avatars',
  },
  CodeDeployCard: {
    enName: 'Deployment Status',
    slots: 'Repository · branch · commit SHA · build duration',
  },
  NotificationDigestCard: {
    enName: 'Notification Digest',
    slots: 'Unread count · category tags · latest preview',
  },
  HorizontalBarRankCard: {
    enName: 'Horizontal Bar Rank',
    slots: 'Rounded horizontal bar chart · hover tooltips',
  },
  AiPromptBarCard: {
    enName: 'AI Prompt Bar',
    slots: 'Model selector · reasoning and web-search toggles · quick suggestions',
  },
  AiApprovalCard: {
    enName: 'Agent Approval',
    slots: 'Risk level · command preview · approve/reject buttons',
  },
  DateRangeCard: {
    enName: 'Date Range',
    slots: 'Cross-month range selection and quick preset switcher',
  },
  OtpVerifyCard: {
    enName: 'Two-Factor Verify',
    slots: '6-digit verification code input with live validation',
  },
  NodeHealthChainCard: {
    enName: 'Service Chain',
    slots: 'Upstream dependency chain with hop latency',
  },
  SocialPlatformRowCard: {
    enName: 'Platform Followers',
    slots: 'Total audience · 4-platform follower counts and growth rates',
  },
  SocialPostHighlightCard: {
    enName: 'Pinned Post',
    slots: 'Account handle · pinned post body · interactive like and engagement counts',
  },
  SocialNewsletterCard: {
    enName: 'Newsletter Signup',
    slots: 'Reader avatars · latest issue · pill email input and subscribe button',
  },
  SocialVideoDropCard: {
    enName: 'Latest Video',
    slots: 'Pastel thumbnail · subscribe and watch-later controls · view metrics',
  },
  SocialGithubContribCard: {
    enName: 'GitHub Contributions',
    slots: '7×18 contribution heatmap · streak · language bar and follow button',
  },
  SocialAppDownloadCard: {
    enName: 'App Download',
    slots: 'App icon · star rating · interactive install/download button',
  },
  PortfolioSummaryCard: {
    enName: 'Portfolio Summary',
    slots: 'Total equity · PnL pill and return rate · timeframe switcher · NAV area chart',
  },
  SectorHeatmapCard: {
    enName: 'Sector Heatmap',
    slots: 'Trend legend bar · sector grid tiles · name and percentage change',
  },
  CurrencyConverterCard: {
    enName: 'Currency Converter',
    slots: 'Amount input · source/target currency selects · swap button · converted output',
  },
  BankCardCard: {
    enName: 'Bank Card',
    slots: 'Bank and network · chip · masked number with reveal toggle · available balance',
  },
  PowerFlowCard: {
    enName: 'Energy Flow',
    slots: 'Solar, battery, grid, and load nodes with animated power flow dots',
  },
  SinceLastVisitCard: {
    enName: 'Since Last Visit',
    slots: 'Delta event pill · trend area chart with last-visit reference line',
  },
  ForecastAlertCard: {
    enName: 'Quota Forecast Alert',
    slots: 'Usage summary · alert pill · dashed forecast curve and quota threshold line',
  },
  WebhookRetryCard: {
    enName: 'Webhook Retry',
    slots: 'Endpoint URL · backoff retry timeline · error code and retry button',
  },
  FileDropzoneCard: {
    enName: 'File Dropzone',
    slots: 'Drag-and-drop area · format limit note · queued file list',
  },
  BulletTargetCard: {
    enName: 'Target Bullet Chart',
    slots: 'Actual vs target markers across multiple metrics with range bands',
  },
  AiVoiceCard: {
    enName: 'AI Voice',
    slots: 'Animated voice orb and audio bars · state switcher · live captions',
  },
  AiGuardrailCard: {
    enName: 'AI Guardrail',
    slots: 'Matched policy type · redacted excerpt · allow/block controls',
  },
  AiClarifyCard: {
    enName: 'AI Clarify',
    slots: 'Shortcut-enabled option picker · custom follow-up input',
  },
  SubscriptionPlanCard: {
    enName: 'Current Plan',
    slots: 'Plan tier · renewal date · seat usage bar · upgrade action',
  },
  OrderTrackingCard: {
    enName: 'Order Tracking',
    slots: 'Order ID · carrier · horizontal milestone track · ETA',
  },
  ExperimentCard: {
    enName: 'A/B Experiment',
    slots: 'Variant vs control conversion rates · confidence · rollout button',
  },
  ApiKeyCard: {
    enName: 'API Key',
    slots: 'Masked key reveal · one-click copy · scopes · rotate button',
  },
  OnCallCard: {
    enName: 'On-Call Rotation',
    slots: 'Primary/backup responder avatars · handoff countdown · page button',
  },
  ApprovalRequestCard: {
    enName: 'Approval Request',
    slots: 'Requester avatar · summary · amount/scope · approve/reject actions',
  },
  NpsScoreCard: {
    enName: 'NPS Score',
    slots: 'NPS figure · promoter/passive/detractor 3-segment distribution bar',
  },
  MemberCodeCard: {
    enName: 'Membership Barcode',
    slots: 'Brand and level · points · barcode',
  },
  AirQualityCard: {
    enName: 'Air Quality',
    slots: 'Location · AQI and level · six-level scale · pollutant readings',
  },
  MedicationCard: {
    enName: 'Medication Reminder',
    slots: 'Medicine and dosage · doses of the day · take button',
  },
  BloodPressureCard: {
    enName: 'Blood Pressure',
    slots: 'Systolic and diastolic · normal range scale · pulse and time',
  },
  ReadingProgressCard: {
    enName: 'Reading Progress',
    slots: 'Cover · title and author · page progress · time left',
  },
  FlashcardCard: {
    enName: 'Flashcard',
    slots: 'Word and pronunciation · reveal meaning · known or not',
  },
  ParkingCard: {
    enName: 'Parking',
    slots: 'Space and car park · time parked · fee · pay button',
  },
  LeaveBalanceCard: {
    enName: 'Leave Balance',
    slots: 'Kinds of leave · days left and granted · progress bars',
  },
  SleepStagesCard: {
    enName: 'Sleep Stages',
    slots: 'Time asleep · awake, REM, light, and deep stages over the night',
  },
  CourseProgressCard: {
    enName: 'Course Progress',
    slots: 'Course and current chapter · progress per chapter · continue button',
  },
  HotelStayCard: {
    enName: 'Hotel Stay',
    slots: 'Hotel and address · check-in and check-out · room type · directions and call',
  },
  RideTripCard: {
    enName: 'Ride Trip',
    slots: 'Status and arrival · car position · driver and plate · contact buttons',
  },
  EvChargingCard: {
    enName: 'EV Charging',
    slots: 'Battery level and time left · target level · power, energy, and cost · stop button',
  },
  CouponCard: {
    enName: 'Coupon',
    slots: 'Amount and condition · scope · expiry date · claim button',
  },
  SupportTicketCard: {
    enName: 'Support Ticket',
    slots: 'Number and subject · priority · response deadline · customer · accept button',
  },
  MeetingRoomCard: {
    enName: 'Meeting Room',
    slots: 'Room and capacity · current status · bookings of the day · book button',
  },
  FeatureFlagCard: {
    enName: 'Feature Flag',
    slots: 'Key and environment · on or off · rollout percentage · segments always on',
  },
  LoanRepaymentCard: {
    enName: 'Loan Repayment',
    slots: 'Principal left · installments paid · next payment · repay early',
  },
  LiveStreamCard: {
    enName: 'Live Stream',
    slots: 'Time on air · current viewers · viewer trend · likes and sales',
  },
  NutritionCard: {
    enName: 'Nutrition',
    slots: 'Calories left · protein, carbs, and fat · meals of the day',
  },
  QuizCard: {
    enName: 'Quiz',
    slots: 'Question progress · options with right or wrong · score',
  },
  TransitBoardCard: {
    enName: 'Transit Board',
    slots: 'Stop · lines and directions · minutes to arrival · next departure',
  },
  ProductCard: {
    enName: 'Product',
    slots: 'Picture · color options · price and rating · favorite · add to cart',
  },
  CartSummaryCard: {
    enName: 'Cart Summary',
    slots: 'Products and quantities · shipping · total · checkout button',
  },
  ReviewSummaryCard: {
    enName: 'Review Summary',
    slots: 'Average score · distribution of five ratings · frequent keywords',
  },
  SplitBillCard: {
    enName: 'Split Bill',
    slots: 'Total and received · amount per person · payment status · remind button',
  },
  CandidateCard: {
    enName: 'Candidate',
    slots: 'Name and position · hiring stage · key facts · skills · advance or reject',
  },
  AiMemoryCard: {
    enName: 'AI Memory',
    slots: 'Remembered facts with dates · main switch · delete each one',
  },
  RunSplitsCard: {
    enName: 'Run Splits',
    slots: 'Distance, time, pace, and heart rate · pace bar per kilometer',
  },
  TripItineraryCard: {
    enName: 'Trip Itinerary',
    slots: 'Trip and dates · one tab per day · times, places, and transport',
  },
  StockLevelCard: {
    enName: 'Stock Levels',
    slots: 'Products and stock · safety stock marker · days of cover · reorder button',
  },
  SeatMapCard: {
    enName: 'Seat Map',
    slots: 'Show and time · seat map · selected seats · confirm with price',
  },
  ErrorGroupCard: {
    enName: 'Error Groups',
    slots: 'Error and source · trend of events · affected users · mark as resolved',
  },
  ShiftRosterCard: {
    enName: 'Shift Roster',
    slots: 'Staff · shifts of the week · color and hours per shift',
  },
  SwipeTransferCard: {
    enName: 'Transfer Confirmation',
    slots: 'Recipient and account · amount · slide to confirm',
  },

  // T (1×2) — 24 cards
  BarListCard: {
    enName: 'Ranked Bar List',
    slots: 'Total metric · ranked horizontal progress rows',
  },
  EventTimelineCard: {
    enName: 'Event Timeline',
    slots: 'Timestamps · status dots · event descriptions',
  },
  BarTrendCard: {
    enName: 'Bar Trend',
    slots: 'Headline number · single or stacked vertical bar chart',
  },
  ChecklistCard: {
    enName: 'Checklist',
    slots: 'Checkboxes · completion count · category tags',
  },
  LeaderboardCard: {
    enName: 'Leaderboard',
    slots: 'Rank badges · avatars · scores',
  },
  FileListCard: {
    enName: 'Recent Files',
    slots: 'File type icons · file sizes and timestamps',
  },
  ScheduleAgendaCard: {
    enName: 'Daily Agenda',
    slots: 'Color markers · time slots · meeting locations',
  },
  DiskPartitionsCard: {
    enName: 'Disk Partitions',
    slots: 'Per-volume Meters · mount paths',
  },
  ContactListCard: {
    enName: 'Contacts',
    slots: 'Avatars · roles · online status dots',
  },
  HabitTrackerCard: {
    enName: 'Habit Tracker',
    slots: 'Multiple habits × 7-day pill completion grid',
  },
  QuickSettingsCard: {
    enName: 'Quick Settings',
    slots: 'Multiple live Switch preference rows',
  },
  FunnelCard: {
    enName: 'Conversion Funnel',
    slots: '4 tapered stage bars · conversion percentages',
  },
  RadialGoalsCard: {
    enName: 'Radial Goals',
    slots: '3-ring radial progress · goal breakdown rows',
  },
  AiPlanQueueCard: {
    enName: 'AI Plan & Queue',
    slots: 'Stage progress bar · execution steps · pending task queue',
  },
  AiSourcesCard: {
    enName: 'Reference Sources',
    slots: 'Matched documents · relevance scores · snippet links',
  },
  SocialLinksStackCard: {
    enName: 'Link Stack',
    slots: 'Avatar header · stacked pill links · social icon footer',
  },
  SocialPresenceListCard: {
    enName: 'Multi-Platform Presence',
    slots: 'Overall availability status · live platform activity and follower rows',
  },
  SocialMilestoneFeedCard: {
    enName: 'Follower Milestones',
    slots: 'Cross-platform achievement timeline · platform icons and stat pills',
  },
  MarketMoversCard: {
    enName: 'Market Movers',
    slots: 'List switcher · ranked rows with ticker, price, and percent change',
  },
  OrderBookCard: {
    enName: 'Order Book',
    slots: '5 ask depth levels · last price and spread · 5 bid depth levels',
  },
  TransactionListCard: {
    enName: 'Transactions',
    slots: 'Type icon · title/memo · signed amount · timestamp',
  },
  InvoiceHistoryCard: {
    enName: 'Invoice History',
    slots: 'Billing period · amount · payment status pill · invoice download',
  },
  EventTicketCard: {
    enName: 'Event Ticket',
    slots: 'Event and venue · date and seat · entry QR code',
  },
  PhotoAdjustCard: {
    enName: 'Photo Adjustments',
    slots: 'Photo preview · exposure, contrast, and saturation · reset',
  },

  // L (2×2) — 35 cards
  HeroMetricCard: {
    enName: 'Hero Metric',
    slots: 'Dark surface · trend line · 3 secondary metrics',
  },
  DonutChartCard: {
    enName: 'Donut Chart',
    slots: 'Multi-segment donut · center total · legend',
  },
  ItemListCard: {
    enName: 'Item List',
    slots: 'Icons · titles · status pill rows',
  },
  CalendarCard: {
    enName: 'Calendar',
    slots: 'Month switcher · event dots · date selection',
  },
  GroupedBarChartCard: {
    enName: 'Grouped Bar Chart',
    slots: 'Two-tone side-by-side grouped bars',
  },
  KanbanMiniCard: {
    enName: 'Mini Kanban',
    slots: 'Column counters · stacked task cards',
  },
  ActivityFeedCard: {
    enName: 'Activity Feed',
    slots: 'Avatars · action targets · timestamps',
  },
  ServerRackCard: {
    enName: 'Server Rack',
    slots: 'Dark rack bay · status LEDs · load bars',
  },
  FloorPlanSensorCard: {
    enName: 'Room Sensors',
    slots: '4-room temperature, humidity, and lighting status',
  },
  ChatPreviewCard: {
    enName: 'Chat Preview',
    slots: 'Team message thread · quick reply input',
  },
  GalleryShowcaseCard: {
    enName: 'Gallery Showcase',
    slots: '2×2 media tiles or interactive portfolio gallery',
  },
  IncidentLogCard: {
    enName: 'Incident Log',
    slots: 'Incident IDs · affected services · status badges',
  },
  ComposedChartCard: {
    enName: 'Dual-Axis Composed Chart',
    slots: 'Bar, area, and line series with dual Y-axes · supports L/F sizes',
  },
  ScatterBubbleCard: {
    enName: 'Scatter & Bubble Chart',
    slots: 'Multi-series X/Y points · Z-axis bubble sizing',
  },
  MultiRadarCompareCard: {
    enName: 'Radar Compare',
    slots: 'Single/dual series radar · polygon or circular grid toggle',
  },
  AiAssistantCard: {
    enName: 'AI Assistant',
    slots: 'Collapsible streaming reasoning · message stream · live composer',
  },
  AiTraceInspectorCard: {
    enName: 'AI Trace Inspector',
    slots: 'Chain-of-thought steps · retrieval chips · tool inputs and outputs',
  },
  ServiceMeshCard: {
    enName: 'Service Mesh',
    slots: 'Core KPI strip · compact interactive topology preview',
  },
  QuickFormCard: {
    enName: 'Quick Form',
    slots: 'Lightweight ticket submission with live validation',
  },
  SocialAudienceTrendCard: {
    enName: 'Audience Trend',
    slots: 'Platform segmented switcher · area trend · engagement rate and daily net gain',
  },
  CandlestickChartCard: {
    enName: 'Candlestick Chart',
    slots: 'Timeframe switcher · OHLC candles + MA5 + volume bars · hover crosshair',
  },
  AssetAllocationCard: {
    enName: 'Asset Allocation',
    slots: 'Donut chart with center total · legend rows with weight, value, and delta',
  },
  WatchlistCard: {
    enName: 'Watchlist',
    slots: 'Group switcher · sparklines · last price · percent change · star toggle',
  },
  TradeTicketCard: {
    enName: 'Trade Ticket',
    slots: 'Buy/sell toggle · order type · stepped quantity · position presets · fee summary',
  },
  WaterfallChartCard: {
    enName: 'Waterfall Chart',
    slots: 'Positive/negative step bars and total columns for financial attribution',
  },
  SankeyFlowCard: {
    enName: 'Sankey Flow',
    slots: 'Multi-level nodes and proportional flow bands for funnels and cost allocation',
  },
  TreemapCard: {
    enName: 'Treemap',
    slots: 'Proportional area blocks for storage, market cap, or cost share',
  },
  AiTraceWaterfallCard: {
    enName: 'AI Trace Waterfall',
    slots: 'Multi-stage span latency waterfall · click to inspect details',
  },
  JsonInspectorCard: {
    enName: 'JSON Inspector',
    slots: 'Collapsible structured JSON tree · one-click payload copy',
  },
  LiveLogCard: {
    enName: 'Live Log Stream',
    slots: 'Dark monospace log stream · level filter · pause and clear controls',
  },
  PnlCalendarCard: {
    enName: 'PnL Calendar',
    slots: 'Monthly daily profit/loss heatmap · win rate and net monthly return',
  },
  HoldingsCard: {
    enName: 'Holdings',
    slots: 'Share quantity · cost vs market price · unrealized PnL · weight bars',
  },
  OnboardingChecklistCard: {
    enName: 'Onboarding Checklist',
    slots: 'Activation progress bar · interactive step checklist and quick actions',
  },
  GeoRegionCard: {
    enName: 'Regional Distribution',
    slots: 'Region code badges · proportional bars · values and YoY change',
  },
  GlobeVisitorsCard: {
    enName: 'Live Visitors',
    slots: 'People online · list of cities · draggable globe',
  },

  // F (4×auto) — 21 cards
  DataTableCard: {
    enName: 'Data Table',
    slots: 'Full-width table with sorting, search, filters, and column visibility',
  },
  HierarchyCard: {
    enName: 'Hierarchy Tree',
    slots: 'Root node · branching child node tree',
  },
  PhaseTimelineCard: {
    enName: 'Phase Timeline',
    slots: 'Horizontal milestone nodes with connecting track',
  },
  KpiStripCard: {
    enName: 'KPI Strip',
    slots: '4-column full-width headline numbers and period deltas',
  },
  PricingPlansCard: {
    enName: 'Pricing Plans',
    slots: '3-column plan comparison · highlighted recommended tier',
  },
  ServiceStatusMatrixCard: {
    enName: 'Service Status Matrix',
    slots: 'Per-service uptime strips and status pills',
  },
  GanttScheduleCard: {
    enName: 'Gantt Schedule',
    slots: 'Multi-lane timeline bars · assignees',
  },
  ReleaseChangelogCard: {
    enName: 'Release Changelog',
    slots: '3-column release cards · highlight lists',
  },
  ResourceAllocationCard: {
    enName: 'Resource Allocation',
    slots: 'Stacked share bar · 4 department quotas and avatars',
  },
  CommandPaletteBarCard: {
    enName: 'Command Bar',
    slots: 'Dark command trigger bar · ⌘K palette dialog',
  },
  MetricComparisonTableCard: {
    enName: 'Metric Comparison Table',
    slots: 'Horizontal metric matrix · best-value highlights',
  },
  InteractiveAnalyticsCard: {
    enName: 'Multi-View Analytics',
    slots: 'Instant area/line/bar switcher · 3-KPI summary strip',
  },
  AiWorkspaceConsoleCard: {
    enName: 'AI Code Workspace',
    slots: 'Changed file tree · code/diff review · terminal output',
  },
  AiModelEvalCard: {
    enName: 'Model Evaluation',
    slots: 'Latency, throughput, and reasoning score table · one-click primary route switch',
  },
  TopologyMapCard: {
    enName: 'Network Topology',
    slots: 'Live traffic edges · upstream/downstream path trace · zoom toolbar',
  },
  SplitCompareCard: {
    enName: 'Split Compare',
    slots: 'Side-by-side canary configuration and metric comparison with draggable divider',
  },
  SocialHubBannerCard: {
    enName: 'Social Hub Banner',
    slots: 'Creator profile · total followers · 4-column platform grid · featured bar',
  },
  StockScreenerCard: {
    enName: 'Stock Screener',
    slots: 'Search + sector filter · multi-metric columns · 7-day sparklines · pagination',
  },
  TickerTapeCard: {
    enName: 'Ticker Tape',
    slots: 'Live label pill + status dot · continuous marquee quote strip',
  },
  CohortRetentionCard: {
    enName: 'Cohort Retention',
    slots: 'Weekly/monthly cohort retention heatmap table',
  },
  PipelineRunCard: {
    enName: 'CI/CD Pipeline',
    slots: 'Multi-stage build and deploy chain · durations, statuses, and retry action',
  },
  VinylCard: {
    enName: 'Vinyl Record',
    slots: 'Record label cover · track and artist · spins while playing',
  },
  MoonPhaseCard: {
    enName: 'Moon Phase',
    slots: 'Moon shape · phase name · moonrise and moonset',
  },
  WindCompassCard: {
    enName: 'Wind Compass',
    slots: 'Compass · wind direction and speed · gusts',
  },
  MoodCard: {
    enName: 'Mood',
    slots: 'Face · mood slider · color that follows the mood',
  },
  TypeSpecimenCard: {
    enName: 'Type Specimen',
    slots: 'Large letters · typeface name · weights',
  },
  BookQuoteCard: {
    enName: 'Book Quote',
    slots: 'Quote with a highlight · book and author · copy and like',
  },
  VoiceMemoCard: {
    enName: 'Voice Memo',
    slots: 'Draggable waveform · playback position · length',
  },
  StampRewardCard: {
    enName: 'Stamp Card',
    slots: 'Shop · stamps · how many are left for the reward',
  },
  ScoreboardCard: {
    enName: 'Scoreboard',
    slots: 'Score of both teams · match clock · goals',
  },
  PostcardCard: {
    enName: 'Postcard',
    slots: 'Picture · stamp and postmark · message · address',
  },
  SunPathCard: {
    enName: 'Sunrise and Sunset',
    slots: 'Day length · path of the sun · sunrise and sunset times',
  },
  TruckLoadCard: {
    enName: 'Truck Load',
    slots: 'Plate and dock · pallet spaces · pallets per stop',
  },
  AssetLabelCard: {
    enName: 'Asset Label',
    slots: 'Part number · Data Matrix code · fields · warning stripe',
  },
  PaletteStripCard: {
    enName: 'Color Palette',
    slots: 'Five color strips · lock and shuffle · click to copy',
  },
  DestinationCard: {
    enName: 'Destination',
    slots: 'Full-bleed picture · place and region · price · save',
  },
  StoryCard: {
    enName: 'Story',
    slots: 'Full-bleed picture · segmented progress · moves on by itself',
  },
  LyricsCard: {
    enName: 'Lyrics',
    slots: 'Lyrics lit line by line · track · play button',
  },
  ReceiptCard: {
    enName: 'Receipt',
    slots: 'Store · items · total and payment · barcode',
  },
  RecipeCard: {
    enName: 'Recipe',
    slots: 'Picture · servings that scale amounts · ingredients',
  },
  KeypadCard: {
    enName: 'Door Keypad',
    slots: 'Code dots · number keys · opened and wrong states',
  },
  ReadingStackCard: {
    enName: 'Reading Stack',
    slots: 'Pile of articles · swipe to keep or skip · progress',
  },
  FloorDirectoryCard: {
    enName: 'Floor Directory',
    slots: 'Building section · shops · lift position',
  },
  PhotoCarouselCard: {
    enName: 'Photo Carousel',
    slots: 'Edge-to-edge pictures · album name · click to enlarge',
  },
  CameraFeedCard: {
    enName: 'Camera Feed',
    slots: 'Live picture · pan and tilt pad · zoom',
  },
  PrizeWheelCard: {
    enName: 'Prize Wheel',
    slots: 'Wheel of prizes · spins left · result',
  },
  SunburstCard: {
    enName: 'Sunburst',
    slots: 'Two rings of shares · items per group',
  },
  YearPixelsCard: {
    enName: 'Year in Pixels',
    slots: 'One pixel per day · year picker · filter by level',
  },
  WarehouseMapCard: {
    enName: 'Warehouse Map',
    slots: 'Shelves from above · how full each bin is · docks',
  },
  DepartureBoardCard: {
    enName: 'Departure Board',
    slots: 'Time and flight · destination · gate · remark',
  },
  TournamentBracketCard: {
    enName: 'Tournament Bracket',
    slots: 'Matches and scores by round · lines to the next round · champion',
  },
  StepSequencerCard: {
    enName: 'Step Sequencer',
    slots: 'Tracks · 16 steps · tempo · playback',
  },
  MenuBoardCard: {
    enName: 'Menu Board',
    slots: 'Restaurant · dishes by section · prices · spicy and vegetarian marks',
  },
}

export const BLOCKS_EN = {
  'auth-login-block': {
    description: 'Split-screen sign-in form supporting password, verification code, and Passkey.',
    highlights: [
      'Switch between password and 2FA verification code modes',
      'Live form validation with TanStack Form',
      'Dark brand panel paired with a white form card',
    ],
  },
  'dashboard-kpi-overview-block': {
    description: 'Top-of-dashboard KPI card row with synchronized date range switching.',
    highlights: [
      'One-click 7/30/90-day window refresh across all cards',
      'Embedded date range picker inside a Popover',
      'Drops cleanly into the top of any analytics dashboard',
    ],
  },
  'data-management-block': {
    description: 'Full CRUD interface with KPI summary, data table, detail drawer, create modal, and delete confirmation.',
    highlights: [
      'Sorting, search, faceted filters, column toggles, and row selection',
      'Right-side Drawer inspection with one-click approval',
      'Validated creation form and two-step delete confirmation',
    ],
  },
  'pricing-comparison-block': {
    description: 'Three-tier pricing comparison with billing cycle toggle, seat calculator, and FAQ.',
    highlights: [
      'Dynamic pricing synced to monthly/annual billing and seat count',
      'Dark highlight treatment for the recommended tier',
      'Built-in collapsible billing FAQ accordion',
    ],
  },
  'settings-account-block': {
    description: 'Account profile, two-factor authentication, and notification preferences.',
    highlights: [
      'Tabbed layout separating profile, security, and alerts',
      'Interactive MFA binding powered by OTPField',
      'Integrates QuickSettingsCard and destructive AlertDialog',
    ],
  },
  'calendar-booking-block': {
    description: 'End-to-end scheduling flow to pick a date, select a time slot, and confirm details.',
    highlights: [
      'Date selection built on react-day-picker v10',
      'Scrollable time-slot pills with locked selection state',
      'Instant booking receipt upon submission',
    ],
  },
  'ai-chat-workbench-block': {
    description: 'Split AI chat and artifact preview workbench with a draggable divider.',
    highlights: [
      'Resizable left chat pane and right preview pane',
      'Collapsible reasoning panel and quick prompt pills',
      'Toggle between live artifact preview and dark source code',
    ],
  },
  'team-members-block': {
    description: 'Workspace member directory with inline role updates and member invitations.',
    highlights: [
      'Header avatar stack and seat quota summary cards',
      'Live member search with inline RBAC role switching',
      'Validated invite dialog for adding new members',
    ],
  },
  'split-inbox-block': {
    description: 'Resizable split inbox with thread list on the left and message viewer/reply on the right.',
    highlights: [
      'Draggable divider between message list and reading pane',
      'Instant unread clearing and starred filtering',
      'Embeds directly into collaboration or support pages',
    ],
  },
  'topology-health-panel-block': {
    description: 'Service topology map paired with health metrics and fault simulation.',
    highlights: [
      'Fault drill toggle updates both topology and health cards live',
      'ELK auto-layout with animated traffic edges',
      'Paired with a 30-day SLA uptime strip',
    ],
  },
  'kanban-board-block': {
    description: 'Drag-and-drop multi-column task board.',
    highlights: [
      'Cross-column card dragging and whole-lane reordering',
      'WIP limit warnings and story point totals',
      'Keyboard-accessible drag with cancel and rollback',
    ],
  },
  'gantt-block': {
    description: 'Project schedule with a task tree, dependency lines and milestones.',
    highlights: [
      'Move and resize bars by dragging or with the arrow keys',
      'Day, week, month and quarter scales',
      'Conflicts between linked tasks turn red and can be pushed back in one click',
    ],
  },
  'sortable-list-block': {
    description: 'Drag-to-prioritize backlog list with automatic capacity cutoff line.',
    highlights: [
      'Drag-handle reordering with live rank updates',
      'Capacity utilization with committed vs. stretch cutoff line',
      'Sort by impact, reset, and save actions',
    ],
  },
  'dashboard-arrange-block': {
    description: 'Editable dashboard grid supporting card drag-reordering and width resizing.',
    highlights: [
      'Freely reorder mixed-width cards inside the grid',
      'Edit mode for toggling card width and visibility',
      'One-click card restoration from the widget tray',
    ],
  },
  'schedule-assign-block': {
    description: 'Drag-to-assign shift roster mapping team members to time slots.',
    highlights: [
      'Drag members from the pool directly onto shift slots',
      'Immediate validation against full shifts and duplicate assignments',
      'Auto-rotation fill and shift coverage stats',
    ],
  },
  'stock-trading-block': {
    description: 'Linked trading workspace combining watchlist, candlestick chart, order book, and order ticket.',
    highlights: [
      'Watchlist selection syncs chart, order book, and trade ticket',
      'Order placement updates buying power and positions immediately',
      'Deterministic simulated quotes matching across SSR and client',
    ],
  },
  'market-overview-block': {
    description: 'Indices, sector heatmap, top movers, and capital flow with market switching.',
    highlights: [
      'Switch datasets across three markets in one click',
      'Sector heatmap, capital flow, and advance/decline distribution',
      'Click callbacks on mover rows and ticker tape items',
    ],
  },
  'portfolio-overview-block': {
    description: 'Multi-account equity trend, allocation breakdown, holdings, and transaction history.',
    highlights: [
      'Switch between CNY and HK/US brokerage accounts',
      'Holdings table with position weight bars and PnL coloring',
      'Statement export and holding row click callbacks',
    ],
  },
  'ai-agent-ops-block': {
    description: 'Operations console for active agents, approval queue, trace waterfall, and cache metrics.',
    highlights: [
      'Risk-tiered approval queue with high-risk safeguards',
      'Running agent status and token budget summary',
      'Execution trace waterfall and SLO bullet chart',
    ],
  },
  'roles-permissions-block': {
    description: 'Role switcher, grouped permission toggles, and floating container save bar.',
    highlights: [
      'Permission toggle matrix grouped by business domain',
      'Tracks pending edits and floats an ActionBar automatically',
      'One-click save or discard for uncommitted changes',
    ],
  },
  'audit-log-block': {
    description: 'Searchable security audit table with row-click payload inspection drawer.',
    highlights: [
      'Multi-facet filtering by category and outcome',
      'Row click opens a drawer with metadata and JSON payload',
      'Quick copy for resource IDs and source IPs',
    ],
  },
  'billing-usage-block': {
    description: 'Active plan card, quota forecast alert, resource bullet charts, and invoice history.',
    highlights: [
      'RollingNumber display for monthly spend and billing cycle',
      'Dashed forecast alert warning before quota exhaustion',
      'Resource utilization comparison with invoice downloads',
    ],
  },
  'file-browser-block': {
    description: 'Directory tree, breadcrumb path, grid/list toggle, drag upload, and bulk actions.',
    highlights: [
      'TreeView folders synchronized with Breadcrumb path',
      'Toggle between grid and list file views',
      'Multi-selection triggers a floating container ActionBar',
    ],
  },
  'csv-import-block': {
    description: 'Three-step CSV import wizard covering upload, column mapping, and row validation.',
    highlights: [
      'Stepper-guided upload and schema mapping flow',
      'Per-column dropdown mapping to target fields',
      'Invalid row highlighting with automatic skip option',
    ],
  },
  'notifications-inbox-block': {
    description: 'All, mentions, and unread inbox filter with inline approvals and do-not-disturb toggle.',
    highlights: [
      'Segmented filter for All, Mentions, and Unread',
      'Approve or reject workflow items directly inline',
      'Do-not-disturb switch and mark-all-read action',
    ],
  },
  'devops-release-gate-block': {
    description: 'DORA metrics, SLO error budget, canary rollout, hold-to-rollback, and webhook retries.',
    highlights: [
      'SLO error budget monitoring with bullet charts',
      'Canary traffic ramp and HoldButton rollback safeguard',
      'Integrated Webhook exponential backoff retry card',
    ],
  },
  'auth-onboarding-wizard-block': {
    description: 'Four-step workspace setup wizard: account, team size, member invites, and activation pass.',
    highlights: [
      'Four-step Stepper flow with form validation',
      'Quick presets for team size and role preferences',
      'Multi-member invitations and workspace activation summary',
    ],
  },
  'auth-security-recovery-block': {
    description: 'OTP verification, Passkey credentials, and active device session revocation.',
    highlights: [
      '6-digit OTP verification and password reset flow',
      'Add and remove registered Passkey devices',
      'One-click sign-out for active device sessions',
    ],
  },
  'analytics-growth-block': {
    description: 'Time-window switcher driving cohort retention, A/B experiments, funnel, and regional breakdown.',
    highlights: [
      '30/90/180-day timeframe selector syncs every card',
      'Cohort retention heatmap and experiment rollout trigger',
      'Conversion funnel paired with regional growth table',
    ],
  },
  'analytics-financial-report-block': {
    description: 'Quarterly P&L waterfall, revenue Sankey flow, and cost treemap breakdown.',
    highlights: [
      'Quarter selector updates all four financial views',
      'Revenue-to-net-income waterfall bridge and Sankey flow',
      'Cost structure treemap with one-click export',
    ],
  },
  'ai-knowledge-rag-block': {
    description: 'Drag-and-drop document ingestion, index toggles, semantic recall, and retrieval latency trace.',
    highlights: [
      'Add knowledge files via FileDropzoneCard',
      'Toggle individual document sources in the search scope',
      'Live query linked to matched sources and latency waterfall',
    ],
  },
  'ai-eval-guardrail-block': {
    description: 'Primary route benchmarks, PII/injection guardrails, clarifying prompts, and voice interaction.',
    highlights: [
      'One-click primary production model route switch',
      'Allow or block PII and prompt-injection guardrail hits',
      'Combines clarifying question and voice interaction cards',
    ],
  },
  'ops-incident-command-block': {
    description: 'On-call paging, incident log, live filtered log stream, and SSL expiry monitoring.',
    highlights: [
      'Primary/backup rotation countdown with one-click paging',
      'Dark live log stream with level filters and pause toggle',
      'Instant incident acknowledge and resolve state sync',
    ],
  },
  'ops-cicd-console-block': {
    description: 'Multi-stage build and deploy pipeline synced with a JSON payload inspector and rerun trigger.',
    highlights: [
      'Clicking a pipeline stage switches the inspected JSON payload',
      'Paired with deployment status and build duration metrics',
      'One-click pipeline rerun trigger',
    ],
  },
  'commerce-checkout-flow-block': {
    description: 'Cart quantity steppers, promo code redemption, invoicing, and multi-method payment.',
    highlights: [
      'Live total calculation on item quantity and promo code changes',
      'Supports card, QR code, and bank transfer payment methods',
      'Generates an order confirmation receipt on submission',
    ],
  },
  'commerce-order-fulfillment-block': {
    description: 'Multi-status order list synced with horizontal shipment tracking and a refund detail drawer.',
    highlights: [
      'Segmented filter for shipping, transit, delivered, and after-sales',
      'Selecting an order syncs the shipment milestone tracker',
      'Drawer for order inspection and refund processing',
    ],
  },
  'social-creator-hub-block': {
    description: 'Creator bio card, multi-platform follower grid, portfolio gallery, audience trend, and tipping.',
    highlights: [
      'Cross-platform follower grid with category filtering',
      '2×2 interactive design gallery paired with growth chart',
      'Includes newsletter signup and tiered creator support',
    ],
  },
  'workspace-approval-center-block': {
    description: 'Pending approval queue with category filters, detail drawer, and batch approval.',
    highlights: [
      'Switch between Pending, Processed, and All views',
      'Approve or reject directly on cards or open details',
      'One-click batch approval for the current pending queue',
    ],
  },
  'workspace-onboarding-hub-block': {
    description: 'Activation checklist, quick team poll, NPS sentiment score, and key workspace links.',
    highlights: [
      'Checking off tasks updates overall activation progress live',
      'Displays team poll alongside NPS score distribution',
      'Pairs member overview with quick documentation shortcuts',
    ],
  },
  'workspace-roadmap-block': {
    description: 'Quarter-filtered phase timeline, Gantt schedule, milestone banner, and activity feed.',
    highlights: [
      'Quarter switcher updates milestones and schedule bars together',
      'Dual PhaseTimeline and Gantt lane views',
      'Accompanied by a live team activity feed',
    ],
  },
  'workspace-review-comments-block': {
    description: 'Threaded document review comments with open/resolved filter, likes, and inline replies.',
    highlights: [
      'Toggle between Open and Resolved comment threads',
      'Supports nested replies, @mention tags, and likes',
      'Top composer for posting new review comments',
    ],
  },
  'settings-integrations-block': {
    description: 'Searchable third-party integrations directory with enable toggles and config modal.',
    highlights: [
      'Live filtering by keyword and integration category',
      'One-click connect/disconnect switches with active count',
      'Modal dialog to configure Webhook URLs and event scopes',
    ],
  },
  'settings-api-webhooks-block': {
    description: 'API key reveal and rotation, key creation modal, backoff retry track, and delivery payloads.',
    highlights: [
      'Issue scoped API keys from a creation dialog',
      'Reveal, copy, and rotate keys while invalidating old ones',
      'Webhook retry states synced with JSON delivery logs',
    ],
  },
  'finance-transfer-fx-block': {
    description: 'Source bank card, live FX converter, recipient selector, fee breakdown, and receipt.',
    highlights: [
      'BankCard linked with multi-currency FX conversion',
      'Recipient switcher with transparent fee and arrival estimate',
      'Generates a transfer reference receipt on submission',
    ],
  },
  'finance-pnl-journal-block': {
    description: 'Monthly profit/loss calendar, holdings breakdown, savings goal, and win-rate summary.',
    highlights: [
      'Month switcher updates PnL heatmap and win-rate metrics',
      'Follows trend color conventions for daily profit and loss',
      'Combines position weights with savings goal progress',
    ],
  },
  'commerce-product-catalog-block': {
    description: 'Dual grid/table product catalog with inline price editing, publish toggles, and bulk actions.',
    highlights: [
      'Switch between card grid and table layouts',
      'Edit product prices in place using InlineEdit',
      'Multi-selection opens a floating container bulk ActionBar',
    ],
  },
  'social-feed-composer-block': {
    description: 'Post composer with topic tags and visibility selector synced to a live community feed.',
    highlights: [
      'Pick topics and audience visibility to publish immediately',
      'Interactive like and engagement counters on feed cards',
      'Sidebar with top creators leaderboard and community invite',
    ],
  },
  'social-landing-showcase-block': {
    description: 'Bento hero header, four feature tiles, customer review wall, and bottom CTA banner.',
    highlights: [
      'High-contrast dark hero paired with soft pastel feature cards',
      'Combines Glaze feature icons with a customer testimonial wall',
      'Primary and secondary action buttons with conversion callbacks',
    ],
  },
  'ai-prompt-playground-block': {
    description: 'Side-by-side dual-model prompt runner with system prompt, temperature, latency, and cost comparison.',
    highlights: [
      'Run and compare any two selected models in parallel',
      'Adjust System Prompt and Temperature in real time',
      'Displays TTFT latency, throughput, and estimated cost',
    ],
  },
  'dashboard-command-search-block': {
    description: 'Dark command bar, resource type filters, grouped results, and live right-side preview.',
    highlights: [
      'Live fuzzy keyword matching with resource category filters',
      'Result items show shortcut hints and metadata previews',
      'Integrates CommandPaletteBarCard modal trigger',
    ],
  },
  'commerce-product-detail-block': {
    description: 'Gallery, color and size pickers, and add to cart.',
    highlights: [
      'Switching color swaps the gallery',
      'Stock and sold-out states per size',
      'Collapsible specs, shipping, and returns',
    ],
  },
  'commerce-product-reviews-block': {
    description: 'Rating distribution and a list of reviews.',
    highlights: [
      'Click a rating bar to filter by stars',
      'Sort by helpfulness or score',
      'Rate and post a review in a dialog',
    ],
  },
  'commerce-food-menu-block': {
    description: 'Dishes by category with a running order.',
    highlights: [
      'Item counts on each category',
      'Steppers shared by the menu and the order',
      'Sold-out dishes cannot be added',
    ],
  },
  'finance-transaction-list-block': {
    description: 'Income and spending by day with a category breakdown.',
    highlights: [
      'Combine direction, keyword, and category filters',
      'Totals follow the filters',
      'Click a category to see only its spending',
    ],
  },
  'finance-invoice-block': {
    description: 'An invoice with its payment actions.',
    highlights: [
      'Tax and total computed from the lines',
      'Copy the payment account in one click',
      'Record payment, send a reminder, or print',
    ],
  },
  'finance-expense-claim-block': {
    description: 'Enter expenses line by line and submit them for approval.',
    highlights: [
      'Add and remove lines with a live total',
      'Flags amounts over the limit',
      'Upload receipts and withdraw after submitting',
    ],
  },
  'workspace-customer-profile-block': {
    description: 'Contact details, open deals, and follow-ups.',
    highlights: [
      'Copy contact details in one click',
      'Deal progress by stage',
      'New notes go straight to the timeline',
    ],
  },
  'workspace-leave-request-block': {
    description: 'Pick a type and dates to request leave.',
    highlights: [
      'Counts working days only',
      'Blocks requests over the balance',
      'Lists teammates away at the same time',
    ],
  },
  'ops-status-page-block': {
    description: 'Public uptime and incident updates.',
    highlights: [
      'Overall status derived from the services',
      'Uptime history with one bar per day',
      'Incident timelines and email subscription',
    ],
  },
  'ops-log-search-block': {
    description: 'Log search with a volume histogram.',
    highlights: [
      'Combine keyword, service, and level filters',
      'Stacked bars reveal the bad minutes',
      'Expand a row to see its fields',
    ],
  },
  'ops-feature-flags-block': {
    description: 'Flags and rollout by environment.',
    highlights: [
      'Separate settings for production, staging, and development',
      'Adjust the rollout with a slider',
      'Search by name or key',
    ],
  },
  'ai-meeting-notes-block': {
    description: 'Key points, action items, and a transcript.',
    highlights: [
      'Key points jump to their moment in the recording',
      'Timeline colored by speaker',
      'Searchable transcript that follows playback',
    ],
  },
  'settings-notification-preferences-block': {
    description: 'Choose which notifications arrive through which channel.',
    highlights: [
      'Matrix of topics and channels',
      'Required notifications stay on',
      'Quiet hours',
    ],
  },
  'settings-appearance-block': {
    description: 'Theme, accent color, density, and font size.',
    highlights: [
      'Theme thumbnails follow the accent and density',
      'Nine accent colors',
      'Fires on every change so settings apply at once',
    ],
  },
  'social-help-center-block': {
    description: 'Searchable frequently asked questions.',
    highlights: [
      'Filter by topic and keyword',
      'Rate each answer',
      'Contact support when nothing matches',
    ],
  },
  'social-changelog-block': {
    description: 'Product updates by version.',
    highlights: [
      'Filter by added, improved, or fixed',
      'Version numbers stay in view while scrolling',
      'Older releases expand on demand',
    ],
  },
  'life-course-outline-block': {
    description: 'Chapters beside the current lesson.',
    highlights: [
      'Finishing a lesson opens the next one',
      'Progress by chapter',
      'Locked lessons cannot be opened',
    ],
  },
  'life-workout-session-block': {
    description: 'Log weight and reps set by set.',
    highlights: [
      'Finishing a set starts the rest timer',
      'Live count of sets and total weight',
      'Add sets or change weights at any time',
    ],
  },
  'life-flight-search-block': {
    description: 'Route search with a list of flights.',
    highlights: [
      'Swap origin and destination in one click',
      'Sort by price, duration, or departure',
      'Direct flights only',
    ],
  },
  'life-event-registration-block': {
    description: 'Event details, agenda, and tickets.',
    highlights: [
      'Choose quantities by ticket type with a total',
      'Low-stock and sold-out states',
      'Add to calendar after registering',
    ],
  },
  'site-header-block': {
    description: 'Navigation with dropdown panels above a large headline.',
    highlights: [
      'Dropdown panels with a picture',
      'Menu moves into a drawer on phones',
      'Light and dark switch',
    ],
  },
  'site-testimonials-block': {
    description: 'Customer quotes in large type, one at a time.',
    highlights: [
      'A color for each quote',
      'Company names switch quotes',
      'A result or a picture beside the quote',
    ],
  },
  'site-footer-block': {
    description: 'Dark footer with the brand name across the bottom.',
    highlights: [
      'Newsletter sign-up with validation',
      'Language picker',
      'Links to social accounts',
    ],
  },
  'media-photo-wall-block': {
    description: 'Photos of mixed heights that open full size.',
    highlights: [
      'Filter by album or favorites',
      'Select several to favorite, download, or delete',
      'Browse full-size photos',
    ],
  },
  'media-magazine-block': {
    description: 'Lead story, ranking, and articles in newspaper columns.',
    highlights: [
      'Filter stories by topic',
      'Author details on hover',
      'Pages of stories',
    ],
  },
  'media-stream-shelf-block': {
    description: 'A large still above rows of posters that scroll sideways.',
    highlights: [
      'Posters change the large picture',
      'Oversize ranking numbers',
      'Resume progress and a watchlist',
    ],
  },
  'site-survey-block': {
    description: 'A satisfaction survey with one question per screen.',
    highlights: [
      'Background changes with each question',
      'Picture answers and a 0–10 scale',
      'Works from the keyboard',
    ],
  },
  'life-stay-search-block': {
    description: 'Search by place, dates, and guests, with results on a map.',
    highlights: [
      'List and map prices highlight together',
      'Filter by amenities and price',
      'Placeholders while loading',
    ],
  },
  'life-clinic-booking-block': {
    description: 'Book a doctor by department, day, and time.',
    highlights: [
      'Every opening in one table',
      'Find a doctor by name',
      'Visit number after booking',
    ],
  },
  'auth-profile-select-block': {
    description: 'Choose a profile on a shared device and enter its PIN.',
    highlights: [
      'Four-digit PIN checked when complete',
      'Locks for 30 seconds after three wrong tries',
      'Guest mode',
    ],
  },
  'workspace-doc-editor-block': {
    description: 'A paper-style document editor with a menu bar, formatting toolbar and comments.',
    highlights: [
      'Slash menu for styles',
      '@ mentions',
      'Floating comments',
    ],
  },
  'workspace-spreadsheet-block': {
    description: 'A monthly budget sheet with working formulas and weekly spending.',
    highlights: [
      'Live formulas',
      'Range totals',
      'Context menu',
    ],
  },
  'workspace-org-chart-block': {
    description: 'A company org chart laid out by reporting line.',
    highlights: [
      'Expandable teams',
      'People search',
      'Zoom and pan',
    ],
  },
  'ai-code-review-block': {
    description: 'Go through AI changes one at a time, then merge.',
    highlights: [
      'File tree',
      'Accept or reject each change',
      'Review progress',
    ],
  },
  'workspace-locale-preview-block': {
    description: 'Source and translation side by side on two phones.',
    highlights: [
      'Right-to-left layout',
      'Length warnings',
      'Large text',
    ],
  },
  'dashboard-period-report-block': {
    description: 'A print-style revenue report by week, month, quarter or year.',
    highlights: [
      'Four period types',
      'Compared with the previous period',
      'Print',
    ],
  },
  'life-intake-form-block': {
    description: 'A three-part check-in form for clinic visits.',
    highlights: [
      'Body map',
      'Pain scale',
      'Progress by section',
    ],
  },
  'finance-chart-analysis-block': {
    description: 'A dark candlestick chart with averages, volume and price alerts.',
    highlights: [
      'Draggable alert lines',
      'Moving averages',
      'Symbol switcher',
    ],
  },
  'ops-workflow-builder-block': {
    description: 'Build an automated workflow on a canvas and test it.',
    highlights: [
      'Add steps',
      'Conditional branches',
      'Test runs',
    ],
  },
  'social-live-room-block': {
    description: 'A live stream with chat, gifts and a featured product.',
    highlights: [
      'Live chat',
      'Gifts',
      'Featured product',
    ],
  },
}

export const PAGES_EN = {
  'mail-desk': {
    badge: 'MAIL.DESK',
    description: 'Three-pane mail interface with built-in notification center and approval queue.',
    highlights: [
      'Collapsible icon Sidebar with Resizable dual-pane layout',
      'Unifies notifications and approvals with synchronized unread badges',
      'Built-in compose modal and inline quick reply',
    ],
  },
  'calendar-planner': {
    badge: 'PLAN.CAL',
    description: 'Weekly calendar, public booking page, shift roster, and project schedule.',
    highlights: [
      'Four views: Week Calendar, Booking, Shift Roster, and Roadmap',
      'Confirmed bookings write directly into the team weekly schedule',
      'Right-side Drawer form for creating team events',
    ],
  },
  'crm-pipeline': {
    badge: 'CRM.PIPE',
    description: 'Order ledger, drag-and-drop deal Kanban, fulfillment tracking, and conversion analytics.',
    highlights: [
      'Four views: Order Ledger, Deal Kanban, Fulfillment, and Analytics',
      'Modal CSV lead import wizard built in',
      'Combines funnel, dual-axis revenue, regional distribution, and NPS',
    ],
  },
  'settings-portal': {
    badge: 'SPACE.CFG',
    description: 'Account security, roles and permissions, billing, API keys, integrations, and audit log.',
    highlights: [
      '7 settings sections composing 9 workspace blocks',
      'Covers account security, RBAC permission matrix, and audit logs',
      'Includes subscription billing, API/Webhooks, and integrations directory',
    ],
  },
  'auth-onboarding': {
    badge: 'AUTH.FLOW',
    description: 'Sign-in screen, four-step workspace onboarding wizard, and session recovery.',
    highlights: [
      'Connects Sign In, 4-step Onboarding, and Security Recovery flows',
      'Supports password, 6-digit OTP, and Passkey authentication',
      'Active device session management and recovery codes',
    ],
  },
  'admin-shell': {
    badge: 'CONSOLE.OS',
    description: 'Application shell with collapsible sidebar, ⌘K command search, and core workspace modules.',
    highlights: [
      'Sub-routes wired to billing, permissions, audit, integrations, and growth blocks',
      'Toggle full-width vs. centered layout and expanded vs. icon sidebar',
      '⌘K command palette paired with global search workbench',
    ],
  },
  'ai-studio': {
    badge: 'AI.STUDIO',
    description: 'AI chat, agent operations, RAG knowledge base, evaluation guardrails, and prompt playground.',
    highlights: [
      'Five views: Chat, Agent Ops, RAG, Guardrails, and Prompt Playground',
      'Integrates voice mode, clarifying prompts, guardrails, and trace waterfall',
      'Streaming reasoning synced with artifact preview and live terminal',
    ],
  },
  'network-topology': {
    badge: 'NET.TOPO',
    description: 'Cloud architecture and datacenter topology paired with health diagnostics and live logs.',
    highlights: [
      'Cloud and physical VLAN canvases plus health and log views',
      'Clicking a node highlights upstream/downstream paths and opens the inspector',
      'Fault simulation syncs health cards, live logs, and JSON payloads',
    ],
  },
  'home-network': {
    badge: 'HOME.LAN',
    description: 'Home network wiring topology paired with solar energy flow and device diagnostics.',
    highlights: [
      'Dual WAN, soft router, 10GbE switch, and 4-VLAN topology graph',
      'Switch between network topology and energy/device diagnostic views',
      'Includes solar power flow, signal strength, SSL certs, and device switches',
    ],
  },
  homelab: {
    badge: 'HOME.LOCAL',
    description: 'Self-hosted servers, NAS storage, container logs, certificates, and app launcher.',
    highlights: [
      'NAS storage treemap, TLS cert expiry, and live container logs',
      'JSON cluster config inspector and hold-to-confirm reboot guard',
      '4-column dense grid with a modal dialog to add services',
    ],
  },
  workspace: {
    badge: 'TEAM.DEV',
    description: 'Three-view engineering workspace for project overview, approvals, onboarding, and file reviews.',
    highlights: [
      'Three views: Project Overview, Approvals & Onboarding, and Files & Reviews',
      'Includes CI/CD pipeline runs, approval cards, and team polls',
      'Integrates file browser, onboarding checklist, and review threads',
    ],
  },
  'smart-home': {
    badge: 'LIVING.OS',
    description: 'Room sensors, climate and lighting controls, solar power flow, and home scenes.',
    highlights: [
      'Home, Cinema, Sleep, and Away scenes sync devices and power draw live',
      'Animated solar, battery, and grid power flow card',
      'Hold-to-confirm away power-off guard and multi-track media player',
    ],
  },
  analytics: {
    badge: 'FINOPS.HQ',
    description: 'Revenue overview, growth cohorts, P&L flow reports, and product billing analytics.',
    highlights: [
      'Four views: Overview, Growth & Cohorts, P&L Flow, and Product & Billing',
      'Quarter selector dynamically updates KPIs, bullet charts, and NPS',
      'Includes cohort retention, A/B experiments, waterfall, and Sankey flow',
    ],
  },
  'personal-os': {
    badge: 'DAILY.ME',
    description: 'Daily focus dashboard, multi-platform creator profile, and community feed.',
    highlights: [
      'Three views: Today, Creator Hub, and Community Feed',
      'Daily dashboard includes savings goal, weekend poll, and playlist switcher',
      'Creator view aggregates platform followers, portfolio gallery, and tipping',
    ],
  },
  'cloud-ops': {
    badge: 'K8S.PROD',
    description: 'Cluster observability, incident on-call command, release pipelines, and service topology.',
    highlights: [
      'Four views: Cluster Overview, Incident Command, Release Pipeline, and Topology',
      'Overview includes on-call rotation, TLS certs, and dark live log stream',
      'Integrates SLO error budgets, hold-to-rollback, and CI/CD console',
    ],
  },
  'project-kanban': {
    badge: 'BOARD.DND',
    description: 'Kanban board, priority backlog, shift roster, roadmap, document reviews, and approvals.',
    highlights: [
      'Six views: Kanban, Priority, Roster, Roadmap, Reviews, and Approvals',
      'Dragging cards updates sprint metrics and opens task detail Drawer',
      'Covers the delivery workflow from planning to review and approval',
    ],
  },
  'dashboard-builder': {
    badge: 'DASH.DND',
    description: 'Card assembler, drag-and-drop grid editor, and global command search console.',
    highlights: [
      'Add, remove, and reorder 21 mixed-size cards from the widget library',
      'Switch between editable grid mode and global command search view',
      'Persists layout locally with one-click reset to defaults',
    ],
  },
  'stock-terminal': {
    badge: 'TRADE.DESK',
    description: 'Linked trading desk, market overview, stock screener, and PnL journal.',
    highlights: [
      'Four views: Trading, Market Overview, Screener, and PnL Journal',
      'Clicking any symbol jumps directly to the order ticket',
      'Journal view combines PnL calendar, holdings, and trade notes',
    ],
  },
  'wealth-dashboard': {
    badge: 'WEALTH.HOME',
    description: 'Multi-account net worth, savings goals, PnL calendar, and cross-border FX transfers.',
    highlights: [
      'Three views: Portfolio Overview, PnL Calendar, and Transfer & FX',
      'Goal progress cards, holdings breakdown, and recurring contribution plans',
      'Live multi-currency FX estimate and transfer receipt generation',
    ],
  },
  'landing': {
    badge: 'SITE.HOME',
    description: 'Single-page product site with hero, features, pricing, and FAQ.',
    highlights: [
      'Hero shows the product interface',
      'Monthly and yearly prices',
      'Trial sign-up by phone number',
    ],
  },
  'article-reader': {
    badge: 'READ.POST',
    description: 'Long-form article with table of contents and reading progress.',
    highlights: [
      'Contents follow the scroll position',
      'Three text sizes',
      'Charts and tables inside the text',
    ],
  },
  'product-detail': {
    badge: 'SHOP.ITEM',
    description: 'Product pictures, variants, reviews, and related items.',
    highlights: [
      'Stock follows color and size',
      'Reviews filtered by stars',
      'Cart drawer with a live count',
    ],
  },
  'checkout': {
    badge: 'SHOP.PAY',
    description: 'Address, shipping, payment, and order summary.',
    highlights: [
      'Shipping and coupons update the total',
      'Bank card validation',
      'Delivery progress after payment',
    ],
  },
  'pos-register': {
    badge: 'POS.DESK',
    description: 'Ring up by tap or barcode, with member pricing and cash change.',
    highlights: [
      'Barcode scans add the item',
      'Hold and resume a ticket',
      'Cash keypad works out the change',
    ],
  },
  'inventory': {
    badge: 'STOCK.OPS',
    description: 'Stock across warehouses, movements, and restocking.',
    highlights: [
      'Filter by warehouse and stock level',
      'Safety stock line and days left',
      'Orders count as incoming stock',
    ],
  },
  'support-inbox': {
    badge: 'CHAT.CARE',
    description: 'Queue, conversation, and customer details side by side.',
    highlights: [
      'Waiting time on every queued chat',
      'Quick replies and internal notes',
      'Profile and orders on the same screen',
    ],
  },
  'recruiting': {
    badge: 'HR.HIRE',
    description: 'Candidates by stage with feedback and interview scores.',
    highlights: [
      'Head count per stage',
      'Radar chart of five interview scores',
      'Advance to the next stage',
    ],
  },
  'course-player': {
    badge: 'LEARN.PLAY',
    description: 'Course outline, notes, questions, and a quiz.',
    highlights: [
      'Moves on when a lesson is finished',
      'Notes linked to lesson and time',
      'Downloads and a quiz',
    ],
  },
  'trip-planner': {
    badge: 'TRIP.PLAN',
    description: 'Day-by-day plan with hotel, flight, and budget.',
    highlights: [
      'One column per day, sorted by time',
      'Add and remove stops',
      'Copy the plan as text',
    ],
  },
  'health-report': {
    badge: 'BODY.WEEK',
    description: 'A week of steps, sleep, heart rate, and exercise.',
    highlights: [
      'Compared with the week before',
      'Stacked sleep stages',
      'Run splits and habits',
    ],
  },
  'sql-console': {
    badge: 'DATA.SQL',
    description: 'Schema tree, SQL editor, result table, and chart.',
    highlights: [
      'Run with ⌘↵ and keep a history',
      'Switch the result to a chart',
      'Export as CSV',
    ],
  },
  'music-player': {
    badge: 'PLAY.NOW',
    description: 'A spinning record, synced lyrics, and an album shelf.',
    highlights: [
      'Lyrics follow the song; click a line to jump there',
      'Shuffle, repeat, and volume',
      'Switch between lyrics and queue',
    ],
  },
  'magazine': {
    badge: 'READ.ISSUE',
    description: 'Masthead, lead story, feature band, and an article index.',
    highlights: [
      'Hover a byline to see the writer',
      'Filter by topic, then page through',
      'Read summaries and save them in a drawer',
    ],
  },
  'stay-booking': {
    badge: 'STAY.BOOK',
    description: 'Photo mosaic, rooms, a map of the area, and booking.',
    highlights: [
      'Five-photo mosaic that opens full screen',
      'Dates, guests, and room update the total',
      '10% off from five nights',
    ],
  },
  'portfolio': {
    badge: 'WORK.SHOW',
    description: 'Poster-size opener, stacked full-screen projects, and a contact form.',
    highlights: [
      'Each project slides over the last as you scroll',
      'Four projects, four picture layouts',
      'Contact form with a budget',
    ],
  },
  'event-invite': {
    badge: 'SAVE.DATE',
    description: 'Cover, countdown, schedule, dress colors, and RSVP.',
    highlights: [
      'Countdown updates every second',
      'Tap a color for outfit ideas',
      'Confetti when you say yes',
    ],
  },
  'kiosk-order': {
    badge: 'KIOSK.FOOD',
    description: 'Touchscreen ordering in a restaurant, from menu to pickup number.',
    highlights: [
      'A color per category, photos for signature dishes',
      'Large buttons for size and extras',
      'Pickup number that counts down to the next guest',
    ],
  },
  'design-editor': {
    badge: 'DRAW.POSTER',
    description: 'A poster artboard with floating layer and property panels.',
    highlights: [
      'Drag, resize, and right-click shapes',
      'Panels that move and collapse',
      'Undo, redo, and SVG export',
    ],
  },
  'factory-board': {
    badge: 'LINE.LIVE',
    description: 'A wall display beside the line: output, stations, and help calls.',
    highlights: [
      'Output and gap in type you can read from afar',
      'Touch a station to call for help and stop the belt',
      'Hourly output against the target line',
    ],
  },
  'learning-path': {
    badge: 'LEARN.PATH',
    description: 'A language course you follow lesson by lesson along a trail.',
    highlights: [
      'Every unit is terrain in its own color',
      'Choice and sentence exercises, with missed ones repeated',
      'Streak, XP, and hearts',
    ],
  },
  'dispatch-map': {
    badge: 'CITY.DISPATCH',
    description: 'A full-screen map for tracking couriers and assigning orders.',
    highlights: [
      'Couriers moving along the streets',
      'Nearest couriers first, assigned in one press',
      'Pan and zoom under floating panels',
    ],
  },
}
