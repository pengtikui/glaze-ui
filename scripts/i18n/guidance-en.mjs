/**
 * English translations for component guidance, selection groups,
 * and runtime accessibility / reduced-motion contracts.
 *
 * Mirrors scripts/component-guidance.mjs.
 */

const CHART_KEY_NAV_EN = {
  '← / ↑': 'Move to and announce the previous data point',
  '→ / ↓': 'Move to and announce the next data point',
  'Home / End': 'Jump to the first or last data point',
  Esc: 'Clear the active data point and keep focus on the chart',
}

const TOPOLOGY_SEARCH_KEYS_EN = {
  Enter: 'In the search field, jump to the next matching node',
  'Shift + Enter': 'In the search field, jump to the previous matching node',
  Esc: 'Clear the selection. In a nonempty search field, clear the query first',
}

const CHART_REDUCED_MOTION_EN =
  'useChartAnimate disables Recharts transitions when reduced motion is enabled'
const CSS_REDUCED_MOTION_EN =
  'Automatically disables transitions and pulse animations when reduced motion is enabled'

export const COMPONENT_GUIDANCE_EN = {
  // ── Layout ─────────────────────────────────────────────────────────────────
  tile: {
    whenToUse: [
      'Surface container for dashboard and application cards, separated from the page canvas by background color',
      'Automatically adapts inner text and glass-layer contrast to the card tone (useTileTheme)',
    ],
    alternatives: {
      grid: '4-column responsive dense grid for arranging multiple Tile cards',
      dialog: 'Centered modal overlay that interrupts the current flow',
      popover: 'Local floating panel anchored next to a trigger button',
    },
  },
  'aspect-ratio': {
    whenToUse: [
      'Cover images, video, maps, or embeds that follow the layout width at a constant ratio',
      'Keeps cards aligned and the page still while images load or come in different sizes',
    ],
    alternatives: {
      avatar: 'User or organization avatars',
      skeleton: 'Loading placeholders whose height comes from the content',
    },
  },
  resizable: {
    whenToUse: [
      'Workbenches, IDEs, split mail views, or log viewers where users drag handles to resize panes',
    ],
    alternatives: {
      grid: 'Responsive Bento card layouts without manual drag resizing',
    },
    accessibility: {
      keys: {
        '← / →': 'Resize side-by-side panels with the handle focused',
        '↑ / ↓': 'Resize stacked panels with the handle focused',
        'Home / End': 'Move the handle to its minimum or maximum position',
        Enter: 'Collapse or restore the panel before the handle if it is collapsible',
      },
    },
  },
  'overflow-list': {
    whenToUse: [
      'Tags, filters, or collaborators of varying number that have to stay on one row',
      'Paths or action buttons in a narrowing container, with the rest available under +N',
    ],
    alternatives: {
      'scroll-area': 'Nothing folds and users scroll to see everything',
      carousel: 'Swiping through cards or images one by one',
      tooltip: 'A single piece of text is cut off and shows in full on hover',
    },
    accessibility: {
      keys: {
        'Tab / Shift + Tab': 'Move focus between visible items and the +N button, skipping folded items',
        'Enter / Space': 'Open the folded items from the +N button',
        Esc: 'Close the popup and return focus to the +N button',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  // ── Buttons & Actions ──────────────────────────────────────────────────────
  button: {
    whenToUse: [
      'Trigger page actions, submit forms, or open overlays',
      'Join adjacent related actions with ButtonGroup',
    ],
    alternatives: {
      'hold-button': 'High-risk irreversible actions (drop prod DB, reset keys) requiring hold-to-confirm',
      'copy-button': 'One-click text copy with built-in copied feedback',
      toggle: 'Buttons that persist pressed/unpressed state',
    },
    accessibility: {
      keys: {
        'Enter / Space': 'Activate the button',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'copy-button': {
    whenToUse: [
      'Copy code, tokens, invite links, or IDs with automatic copied or failed feedback',
      'Text that has to be fetched from the server on click (pass an async function as value)',
    ],
    alternatives: {
      button: 'General non-copy actions',
      'key-value-list': 'Displaying and copying multiple key-value fields together',
    },
  },
  toggle: {
    whenToUse: [
      'Standalone two-state button inside toolbars or cards (favorite, mute, filter active)',
    ],
    alternatives: {
      switch: 'On/off sliders in settings pages',
      'toggle-group': 'Multiple related toggle buttons grouped together (alignment, text formatting)',
      button: 'One-shot actions without a persistent pressed state',
    },
    accessibility: {
      keys: {
        'Space / Enter': 'Toggle pressed / unpressed state',
      },
    },
  },
  'toggle-group': {
    whenToUse: [
      'Closely grouped toolbar icon or short-label toggles (left/center/right align, bold/italic/underline)',
    ],
    alternatives: {
      'segmented-control': 'Single-select view switcher with a sliding pill indicator',
      'checkbox-group': 'Multi-select text list inside a form',
    },
    accessibility: {
      keys: {
        '← / →': 'Move focus between buttons in a horizontal group',
        '↑ / ↓': 'Move focus between buttons in a vertical group',
        'Space / Enter': 'Toggle the focused item',
      },
    },
  },
  'action-bar': {
    whenToUse: [
      'Floating bottom bulk-action bar after multi-selecting table rows, files, or cards (page- or container-scoped)',
    ],
    alternatives: {
      toolbar: 'Fixed persistent toolbar at the top of a region',
      'context-menu': 'Right-click shortcuts for a single record',
    },
    accessibility: {
      keys: {
        Esc: 'Bind to clear selection and dismiss the action bar',
      },
      reducedMotion: 'Toggles visibility immediately without slide motion when useReducedMotion is active',
    },
  },
  'hold-button': {
    whenToUse: [
      'High-risk or irreversible actions (purge environment, rollback production, revoke keys) with press-and-hold confirmation',
      'Replaces a confirmation modal when you want to avoid interrupting flow',
    ],
    alternatives: {
      'alert-dialog': 'When consequences require explanation or typing a confirmation phrase',
      'swipe-to-confirm': 'Payments, transfers, and similar actions on phones',
      button: 'Standard reversible actions',
    },
    accessibility: {
      keys: {
        'Space / Enter': 'Hold to confirm. Release early to cancel',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'swipe-to-confirm': {
    whenToUse: [
      'Payments, transfers, and orders on phones that must not happen by accident',
      'Actions that wait for a server and show pending, done, or failed in place',
    ],
    alternatives: {
      'hold-button': 'On desktop, or where only a button fits',
      'alert-dialog': 'The consequences need explaining first',
      button: 'The action can be undone',
    },
    accessibility: {
      keys: {
        'Enter / Space': 'Confirm',
      },
      reducedMotion: 'The knob jumps into place instead of gliding',
    },
  },
  // ── Labels & Icons ─────────────────────────────────────────────────────────
  'hue-tag': {
    whenToUse: [
      'Distinguish categories, departments, environments, or content labels across the 9 pastel hues',
      'Display read-only metadata without status semantics',
    ],
    alternatives: {
      'status-pill': 'Semantic states (normal, warning, error, info, inactive)',
      toggle: 'Interactive filter chips that toggle selected state on click',
      combobox: 'Typing to add or remove multiple tags (ComboboxTagInput)',
      'overflow-list': 'There are too many tags for one row',
    },
  },
  'status-pill': {
    whenToUse: [
      'Represent 5 fixed semantic states: normal, warning, error, info, and inactive',
      'Inline semantic status badge for list rows, table status columns, or card headers',
    ],
    alternatives: {
      'hue-tag': 'Categories, tags, or brand themes without alert/success semantics',
      'status-dot': 'Compact spaces where a single dot indicates online or alert state',
      'count-badge': 'Displaying numeric counters or unread counts only',
    },
  },
  'status-dot': {
    whenToUse: [
      'Compact online, alert, or offline indicator next to avatars, nodes, or device names',
      'Subtle breathing pulse to signal live activity',
    ],
    alternatives: {
      'status-pill': 'When text is needed to state the status explicitly',
      'count-badge': 'When displaying an exact numeric count',
    },
    accessibility: {
      reducedMotion: 'Stops the breathing pulse animation when reduced motion is enabled',
    },
  },
  'count-badge': {
    whenToUse: [
      'Display unread counts or item totals next to menu items, tabs, or inbox triggers',
    ],
    alternatives: {
      'status-pill': 'Text-based status labels rather than bare numbers',
      'rolling-number': 'Smooth animated transitions for large KPI values',
    },
  },
  'item-icon': {
    whenToUse: [
      '14–20px icon container for list rows, settings items, or secondary card titles (with Phosphor icons)',
    ],
    alternatives: {
      'feature-icon': '24px+ primary card icons, feature entries, or empty states (with Kubai icons)',
      avatar: 'User portraits or team logos',
    },
  },
  'feature-icon': {
    whenToUse: [
      'Primary card visuals, feature entries, app icons, empty states, and result pages (24px+)',
      'Takes Kubai icons in layered, duotone, or line style, follows the 9 pastel hues, and plays their motion on hover',
    ],
    alternatives: {
      'item-icon': '14–20px inline icons inside controls or list rows',
      avatar: 'Real user or organization avatars',
    },
  },
  // ── Inputs & Forms ─────────────────────────────────────────────────────────
  input: {
    whenToUse: [
      'Single-line text, email, search queries, or prefix/suffix compositions (InputGroup)',
    ],
    alternatives: {
      textarea: 'Multi-line notes, long descriptions, or text requiring line breaks',
      'number-field': 'Numeric values with min/max bounds, steps, or increment/decrement buttons',
      'inline-edit': 'Read-first text that switches to inline editing on click',
      autocomplete: 'Free-text input with live dropdown suggestions',
      'password-field': 'Passwords or tokens that need a show / hide button',
      'time-field': 'Entering a time of day',
      'phone-field': 'Phone numbers with a country or region select',
      'credit-card-field': 'Card number, expiry date, and security code',
      'iban-field': 'International bank account numbers',
    },
  },
  textarea: {
    whenToUse: [
      'Multi-line descriptions, comments, reasons, or long-form text fields',
    ],
    alternatives: {
      input: 'Single-line text entry',
      'ai-prompt-input': 'Composite AI chat composer with attachments, mode switches, and send button',
      'trigger-menu': 'Suggestions should open when @, #, or / is typed',
    },
  },
  form: {
    whenToUse: [
      'Coordinate form submission, field-level error aggregation, and validation state alongside Field and FieldSet',
    ],
    alternatives: {
      field: 'Wrapping a single control with a label and error message',
      questionnaire: 'Showing one question at a time, each answered before the next',
    },
  },
  'number-field': {
    whenToUse: [
      'Numeric inputs with step and boundary constraints such as quantities, quotas, thresholds, or amounts',
      'Supports arrow-key stepping, +/- buttons, and pointer scrubbing (ScrubArea)',
    ],
    alternatives: {
      slider: 'Dragging within a relative range without digit-by-digit precision',
      input: 'Digit strings like postal codes or reference numbers',
      'phone-field': 'Phone numbers',
      'credit-card-field': 'Card number, expiry date, and security code',
      'time-field': 'Entering a time of day instead of an amount',
    },
    accessibility: {
      keys: {
        '↑ / ↓': 'Increment or decrement by one step',
        'Shift + ↑ / Shift + ↓': 'Increment or decrement by the large step',
        'Home / End': 'Jump to min or max if the corresponding bound is set',
      },
    },
  },
  'password-field': {
    whenToUse: [
      'Sign-in, sign-up, and change-password fields, or API tokens that should be masked',
      'Set autoComplete="new-password" for sign-up and password changes, and autoComplete="off" for tokens',
    ],
    alternatives: {
      'otp-field': 'Fixed-length SMS codes or one-time passcodes',
      input: 'Single-line text that does not need masking',
      'key-value-list': 'Displaying an existing secret without editing it',
    },
    accessibility: {
      keys: {
        Tab: 'Move from the input to the show password button',
        'Space / Enter': 'Show or hide the password while the button is focused',
      },
    },
  },
  'otp-field': {
    whenToUse: [
      'Fixed-length segmented entry for SMS codes, TOTP passcodes, or invite codes',
    ],
    alternatives: {
      'password-field': 'Sign-in passwords and other variable-length secrets',
      input: 'Plain variable-length text',
    },
    accessibility: {
      keys: {
        '← / →': 'Move the cursor between slots',
        Backspace: 'Delete the current digit and move back. In an empty slot, delete the previous digit. The remaining digits shift left',
        '⌘V / Ctrl+V': 'Paste a code across the slots',
      },
    },
  },
  'phone-field': {
    whenToUse: [
      'Sign-up, delivery, and contact forms that ask for a phone number',
      'People from several countries, with every number stored as +86…',
    ],
    alternatives: {
      'otp-field': 'Entering the code from a text message',
      input: 'Extensions and other numbers without a country format',
    },
    accessibility: {
      keys: {
        'Enter / ↓': 'Open the list while the country button has focus',
        '↑ / ↓': 'Move through the country list',
        Enter: 'Pick a country and return to the input',
        Esc: 'Close the list',
      },
    },
  },
  'credit-card-field': {
    whenToUse: [
      'Paying with or saving a credit card',
      'Number, expiry, and security code in separate fields with their own labels',
    ],
    alternatives: {
      'iban-field': 'The bank account that receives money, not the card that pays',
      'otp-field': 'Entering a code or payment PIN',
    },
    accessibility: {
      keys: {
        Backspace: 'Go back to the previous part when this one is empty',
      },
    },
  },
  'iban-field': {
    whenToUse: [
      'Paying bank accounts in Europe, the Middle East, and other IBAN regions',
      'Saving payout accounts for suppliers or staff abroad',
    ],
    alternatives: {
      'credit-card-field': 'Entering the credit card that pays',
      input: 'Account numbers that are not IBANs',
    },
  },
  slider: {
    whenToUse: [
      'Adjusting volume, budget, temperature, or thresholds along a continuous range or marked ticks (SliderMarks)',
      'Supports single-value and dual-thumb range selection',
    ],
    alternatives: {
      'number-field': 'Exact numeric entry or very wide numeric ranges',
      'scrub-slider': 'Rows of values in a parameter panel, with the label and value inside the track',
      rating: 'Discrete 1–5 star ratings',
    },
    accessibility: {
      keys: {
        '← / → / ↑ / ↓': 'Adjust the value by one step',
        'PageUp / PageDown': 'Adjust the value by the large step',
        'Home / End': 'Move the thumb to its lowest or highest allowed value',
      },
    },
  },
  'scrub-slider': {
    whenToUse: [
      'Rows of numbers in a settings panel, with the name, value, and slider on one line',
      'Values tuned by watching the result, with an exact number typed now and then',
    ],
    alternatives: {
      slider: 'You need tick labels, a two-ended range, or a label on its own line',
      'number-field': 'Exact numbers are typed most of the time',
    },
    accessibility: {
      keys: {
        '← / →': 'Lower or raise the value by one step',
        'Shift + ← / →': 'Move ten steps at a time',
        'Home / End': 'Go to the lowest or highest value',
        Enter: 'Start typing in ScrubSliderInput; Enter again saves and Esc cancels',
      },
      reducedMotion: 'The row no longer stretches when dragged past its ends',
    },
  },
  'file-upload': {
    whenToUse: [
      'Drag-and-drop file upload with type/size validation and queue management in forms or import flows',
    ],
    alternatives: {
      'ai-prompt-input': 'Attaching context files directly to AI chat messages',
    },
    accessibility: {
      keys: {
        'Enter / Space': 'Open the system file picker',
      },
    },
  },
  'inline-edit': {
    whenToUse: [
      'Titles, labels, or notes that are primarily read and edited in place occasionally',
    ],
    alternatives: {
      input: 'Always-editable form fields where an input box should stay visible',
    },
    accessibility: {
      keys: {
        Enter: 'Start editing or commit changes',
        Esc: 'Discard changes and restore the previous value',
      },
    },
  },
  questionnaire: {
    whenToUse: [
      'Onboarding, requirement gathering, and satisfaction surveys that ask one question at a time',
      'Mixes single choice, multiple choice, and free text; optional questions can be skipped, and all answers are submitted together',
    ],
    alternatives: {
      form: 'All fields should be visible at once, or each field needs async validation',
      'radio-group': 'A single one-choice question',
      stepper: 'Only showing which step a flow has reached, without collecting answers',
      'ai-clarifying-question': 'One follow-up question in an AI chat that collapses to a line once answered',
    },
    accessibility: {
      keys: {
        '↑ / ↓': 'Move to the previous or next answer; single choice questions also select it',
        Space: 'Select a radio or toggle a checkbox',
        Enter: 'On a selected answer or a filled input, go to the next question, or submit on the last one',
        '⌘Enter / Ctrl+Enter': 'Go to the next question from anywhere, or submit on the last one',
        '← / →': 'Outside radios and text inputs, go back one question, or forward once it is answered',
        'A–Z / 1–9': 'With shortcuts set, pick the matching answer; ignored while typing in an input',
      },
      reducedMotion: 'The progress bar jumps to its new width when reduced motion is on',
    },
  },
  // ── Selection ──────────────────────────────────────────────────────────────
  checkbox: {
    whenToUse: [
      'Single form opt-ins (accept terms) or multi-row selection in tables and lists',
      'Parent-child hierarchies requiring an indeterminate state',
    ],
    alternatives: {
      switch: 'System settings that take effect immediately',
      'checkbox-group': 'Related multi-select options with shared state and select-all syncing',
      'radio-group': 'Choosing exactly one option from a set',
    },
    accessibility: {
      keys: {
        Space: 'Toggle checked / unchecked state',
      },
    },
  },
  'checkbox-group': {
    whenToUse: [
      'Multiple simultaneously selectable preferences, permissions, or filters with select-all / indeterminate support',
    ],
    alternatives: {
      'radio-group': 'Mutually exclusive choices where only one can be selected',
      combobox: 'More than 8 options needing search filtering or tag chips',
    },
  },
  'radio-group': {
    whenToUse: [
      '2–6 mutually exclusive form options that should remain visible with optional descriptions',
    ],
    alternatives: {
      select: 'More than 6 options that should collapse into a dropdown',
      'segmented-control': 'Compact instant switching in toolbars or card headers',
      'checkbox-group': 'Allowing multiple options to be checked at once',
      questionnaire: 'Several questions in a row, shown one at a time',
    },
    accessibility: {
      keys: {
        '↑ / ↓ / ← / →': 'Move between radio options in the group',
        Space: 'Select the focused option',
      },
    },
  },
  switch: {
    whenToUse: [
      'Immediate binary settings (notifications, dark mode, feature toggles)',
    ],
    alternatives: {
      checkbox: 'Changes that require clicking Save/Submit, or multi-selecting list rows',
      toggle: 'Toolbar icon or label toggle buttons (bold, pin)',
    },
    accessibility: {
      keys: {
        'Space / Enter': 'Toggle switch state',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'segmented-control': {
    whenToUse: [
      'Instant switching between 2–5 mutually exclusive views, ranges, or filters (e.g. Day / Week / Month)',
      'Compact mode switcher for toolbars or card headers',
    ],
    alternatives: {
      tabs: 'When each option owns a dedicated content panel (TabPanel)',
      'radio-group': 'Form submission choices with multi-line descriptions',
      select: 'More than 5 options or long labels that do not fit in a horizontal pill bar',
    },
    accessibility: {
      keys: {
        '← / →': 'Move focus to the adjacent segment without changing the selection',
        'Home / End': 'Focus the first or last segment',
        'Enter / Space': 'Select the focused segment',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  select: {
    whenToUse: [
      'Single or multiple selection from fixed options, collapsed afterward with the result shown on the trigger',
      'Form fields such as status, country, role, or sort order',
      'Longer lists: wrap it in SelectFilterProvider to add a search box at the top of the dropdown',
    ],
    alternatives: {
      combobox: 'Typing directly into the field to find an option, or multi-select tags (ComboboxTagInput)',
      listbox: 'Options that stay visible on the page and are not submitted with a form',
      autocomplete: 'Allowing arbitrary user text outside the suggestion list',
      'segmented-control': '2–4 short options that are faster to click inline',
      menu: 'Items execute actions or commands instead of selecting a form value',
    },
    accessibility: {
      keys: {
        'Space / Enter / ↓': 'Open the option list',
        '↑ / ↓': 'Highlight the previous or next option',
        Enter: 'Select the highlighted option and close the list. In multiple mode, toggle the option and keep the list open',
        Esc: 'Close the list and keep the current selection',
        'A–Z': 'Filter the open list inside SelectFilterProvider',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  combobox: {
    whenToUse: [
      'Finding an option mainly by typing, where the input itself is the entry point and values stay constrained to the list',
      'Multi-select chip input (ComboboxTagInput)',
    ],
    alternatives: {
      select: 'Opening a list first, with search only as an aid (SelectFilterProvider)',
      autocomplete: 'Free-text entry where suggestions are optional hints',
      command: 'Global search, page navigation, or command execution',
    },
    accessibility: {
      keys: {
        '↑ / ↓': 'Move the highlight through filtered results',
        Enter: 'Select the highlighted item or toggle it in multiple mode. ComboboxTagInput adds the typed text as a tag',
        Backspace: 'When the input is empty, remove the last chip. In ComboboxTagInput, press once to mark the last tag and again to remove it',
        Esc: 'Close the dropdown list',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  autocomplete: {
    whenToUse: [
      'Search boxes, email inputs, or custom tags where users can keep any typed text',
      'Dropdown suggestions assist typing without restricting the final value',
    ],
    alternatives: {
      combobox: 'Values must come from a predefined set, disallowing arbitrary text',
      select: 'Few options where keyboard filtering is unnecessary',
      'trigger-menu': 'Suggestions only for the part typed after @ or / inside longer text',
    },
    accessibility: {
      keys: {
        '↑ / ↓': 'Move the highlight through suggestions',
        Enter: 'Fill the input with the highlighted suggestion',
        Esc: 'Dismiss the suggestion list',
      },
    },
  },
  listbox: {
    whenToUse: [
      'Options that stay visible in a card, sidebar, or settings page and are picked with one click',
      'Range selection, modifier-key multi-select, or arrow-key switching like a file list',
    ],
    alternatives: {
      select: 'Values submitted with a form, or lists that should collapse to save space',
      'radio-group': '2–6 mutually exclusive options in a form',
      'checkbox-group': 'Options in a form that can be checked together',
      menu: 'Items that run an action instead of selecting a value',
      'sortable-list': 'Changing the order of the items',
    },
    accessibility: {
      keys: {
        '↑ / ↓': 'Move focus. Use ← / → in a horizontal list',
        'Home / End': 'Jump to the first or last option',
        'Space / Enter': 'Select the focused option, or toggle it in multiple mode',
        'Shift + ↑ / Shift + ↓': 'Grow or shrink the selected range in multiple mode',
        'A–Z': 'Jump to the option starting with the typed text',
      },
    },
  },
  rating: {
    whenToUse: [
      'Reviews, satisfaction, or priority scoring with half-star and read-only support',
    ],
    alternatives: {
      slider: 'Continuous values or fine-grained scales (e.g. 0–100)',
      'radio-group': 'When each level needs an explicit text label',
    },
    accessibility: {
      keys: {
        '← / ↓': 'Decrease the rating',
        '→ / ↑': 'Increase the rating',
        'Home / End': 'Set the lowest or highest rating',
      },
    },
  },
  'color-swatch': {
    whenToUse: [
      'Pick a theme or tag color from a preset palette (default 9 Glaze hues or custom colors)',
    ],
    alternatives: {
      'color-picker': 'Any color is allowed',
      'radio-group': 'When options are text descriptions rather than visual color swatches',
    },
    accessibility: {
      keys: {
        Tab: 'Move focus to the selected color',
        '← / → / ↑ / ↓': 'Select the previous or next color',
        Space: 'Select the focused color',
      },
    },
  },
  'color-picker': {
    whenToUse: [
      'Theme, brand, or annotation colors where any color is allowed',
      'Pasting a color value or picking one from the screen',
    ],
    alternatives: {
      'color-swatch': 'Only a few fixed colors are allowed',
    },
    accessibility: {
      keys: {
        '← / →': 'Change saturation on the area, or hue and opacity on the sliders',
        '↑ / ↓': 'Change brightness on the area',
        'Shift + ← → ↑ ↓': 'Move ten steps at a time',
        Enter: 'Apply the typed color',
      },
    },
  },
  'emoji-picker': {
    whenToUse: [
      'Adding emoji to chat and comments, or reacting to messages',
      'Choosing an icon for a page, group, or status',
    ],
    alternatives: {
      'trigger-menu': 'Suggesting emoji at the caret after typing :',
      'toggle-group': 'Only a few fixed reactions are offered',
    },
    accessibility: {
      keys: {
        '← → ↑ ↓': 'Move between emoji',
        Enter: 'Pick the emoji',
        Space: 'Open skin tones when the emoji has them',
        'A–Z': 'Return to the search box and filter',
      },
    },
  },
  // ── Date & Time ────────────────────────────────────────────────────────────
  calendar: {
    whenToUse: [
      'Always-visible month grid for booking pages, schedule panels, or sidebars',
    ],
    alternatives: {
      'date-picker': 'Form input that opens the calendar on demand',
    },
    accessibility: {
      keys: {
        '← / →': 'Move focus by one day',
        '↑ / ↓': 'Move focus by one week',
        'PageUp / PageDown': 'Go to the previous or next month',
      },
    },
  },
  'date-picker': {
    whenToUse: [
      'Form field that opens a calendar for a day or a range of days',
      'The calendar comes with shortcuts such as Today or Last 7 days',
    ],
    alternatives: {
      'week-picker': 'Whole weeks',
      'month-picker': 'Whole months',
      'quarter-picker': 'Quarters',
      'year-picker': 'Years',
      calendar: 'Just the month grid, without a popup, clearing, or shortcuts',
      select: 'Picking from fixed presets (Last 7 days / Last 30 days)',
      'time-field': 'Entering a time of day',
    },
    accessibility: {
      keys: {
        '↑ / ↓ / ← / →': 'Move between dates',
        'Enter / Space': 'Select',
        Esc: 'Close the popup',
      },
    },
  },
  'week-picker': {
    whenToUse: [
      'Weekly reports, shift plans, and timesheets',
    ],
    alternatives: {
      'date-picker': 'One day, or a range with any start and end',
      'month-picker': 'Whole months',
    },
    accessibility: {
      keys: {
        '↑ / ↓': 'Move to the previous or next week',
        'Enter / Space': 'Select the week',
        Esc: 'Close the popup',
      },
    },
  },
  'month-picker': {
    whenToUse: [
      'Bills, budgets, and payslips by month',
      'Dates that stop at the month, such as a start month or best-before date',
    ],
    alternatives: {
      'date-picker': 'One day',
      'quarter-picker': 'Quarters',
      'credit-card-field': 'The expiry date of a credit card',
    },
    accessibility: {
      keys: {
        '← → ↑ ↓': 'Move to the next cell in that direction',
        'Home / End': 'Go to the start or end of the row',
        'PageUp / PageDown': 'Go back or forward one page',
        'Enter / Space': 'Select',
        Esc: 'Close the popup',
      },
    },
  },
  'quarter-picker': {
    whenToUse: [
      'Financial reports and OKRs by quarter',
    ],
    alternatives: {
      'month-picker': 'Whole months',
      'year-picker': 'Years',
    },
    accessibility: {
      keys: {
        '← → ↑ ↓': 'Move to the next cell in that direction',
        'Home / End': 'Go to the start or end of the row',
        'PageUp / PageDown': 'Go back or forward one page',
        'Enter / Space': 'Select',
        Esc: 'Close the popup',
      },
    },
  },
  'year-picker': {
    whenToUse: [
      'Annual reports and yearly goals',
      'Fields that take only a year, such as graduation or manufacture',
    ],
    alternatives: {
      'quarter-picker': 'Quarters',
      'number-field': 'The span of years is so wide that typing is faster',
    },
    accessibility: {
      keys: {
        '← → ↑ ↓': 'Move to the next cell in that direction',
        'Home / End': 'Go to the start or end of the row',
        'PageUp / PageDown': 'Go back or forward one page',
        'Enter / Space': 'Select',
        Esc: 'Close the popup',
      },
    },
  },
  'time-field': {
    whenToUse: [
      'Opening hours, reminders, shifts, and other times of day typed on the keyboard',
      'The value is a 24-hour HH:mm string, and null until every part is filled',
    ],
    alternatives: {
      'date-picker': 'Picking a date or a date range',
      select: 'Choosing from fixed time slots',
      'number-field': 'Entering a duration instead of a time of day',
    },
    accessibility: {
      keys: {
        '0–9': 'Fill the current part, then move to the next one',
        '← / →': 'Move to the previous or next part',
        '↑ / ↓': 'Raise or lower the current part by one',
        'PageUp / PageDown': 'Change the hour by 2, or minutes and seconds by 15',
        'Home / End': 'Set the lowest or highest value of the part',
        'A / P': 'Set AM or PM while that part has focus',
        Backspace: 'Clear the current part, or move back when it is already empty',
      },
    },
  },
  // ── Navigation & Menus ─────────────────────────────────────────────────────
  tabs: {
    whenToUse: [
      'Switch between mutually exclusive content panels (TabPanel) within the same page',
    ],
    alternatives: {
      'segmented-control': 'Switching filters or chart timeframes without dedicated TabPanels',
      accordion: 'Vertically stacked sections that can be expanded together for comparison',
      sidebar: 'App-level multi-page route navigation',
      carousel: 'Swiping through a set of similar items',
    },
    accessibility: {
      keys: {
        '← / →': 'Move focus between horizontal tabs',
        'Home / End': 'Jump to the first or last tab',
        'Enter / Space': 'Activate the focused tab (in manual activation mode)',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  breadcrumb: {
    whenToUse: [
      'Hierarchies 3+ levels deep (folders, file browsers, nested settings) to show location and jump back up',
    ],
    alternatives: {
      tabs: 'Sibling views at the same hierarchy level',
      stepper: 'Sequential multi-step workflows',
      'overflow-list': 'The path is too long and its middle levels should fold',
    },
  },
  pagination: {
    whenToUse: [
      'Server-paginated lists, search results, or card grids with explicit page numbers and navigation',
    ],
    alternatives: {
      'data-table': 'Full-featured data table with built-in sorting, filtering, pagination, and bulk actions',
    },
  },
  stepper: {
    whenToUse: [
      'Multi-step wizards, approval pipelines, or import flows showing current step and completion status',
    ],
    alternatives: {
      timeline: 'Historical event logs rather than workflow progress',
      tabs: 'Independent panels that can be visited in any order',
      questionnaire: 'Each step is a question that collects an answer',
    },
  },
  'navigation-menu': {
    whenToUse: [
      'Site header navigation with hover or click multi-column link panels and product entries',
    ],
    alternatives: {
      sidebar: 'Persistent multi-level app navigation on the left edge',
      tabs: 'Switching views within the same page',
      menubar: 'Desktop-style command dropdown bar',
    },
    accessibility: {
      keys: {
        'Tab / ← / →': 'Move between top-level navigation items',
        'Enter / Space': 'Open the panel when its trigger button has focus',
        Enter: 'Follow the focused link',
        Esc: 'Collapse the navigation panel',
      },
    },
  },
  sidebar: {
    whenToUse: [
      'Persistent app-level left navigation with desktop collapse and automatic mobile drawer behavior',
    ],
    alternatives: {
      drawer: 'Temporary detail or filter panels dismissed after use',
      'navigation-menu': 'Horizontal top-level site navigation',
    },
    accessibility: {
      keys: {
        'Enter / Space': 'Toggle the sidebar when its trigger has focus',
        '⌘B / Ctrl+B': 'Toggle the sidebar. Use shortcut to change the key. Set it to false or enable contained to disable the shortcut',
      },
    },
  },
  menu: {
    whenToUse: [
      'Button-triggered dropdown of actions (edit, duplicate, export, delete) and submenus',
      'Items run commands or toggle settings rather than acting as a form value picker',
      'Longer menus: wrap it in MenuFilterProvider to add a search box at the top',
      'MenuShortcut displays the key combination. Bind the shortcut in your app',
    ],
    alternatives: {
      select: 'Picking a value and displaying it on the trigger button',
      'context-menu': 'Right-click menu on canvas items, rows, or cards',
      command: 'Searching pages and commands across the whole app',
      popover: 'Floating panel containing forms, sliders, or custom rich content',
    },
    accessibility: {
      keys: {
        'Enter / Space / ↓': 'Open the menu',
        '↑ / ↓': 'Move between menu items',
        '→ / ←': 'Open or close a submenu',
        Esc: 'Close menu and restore focus',
        'A–Z': 'Filter the open menu inside MenuFilterProvider',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'context-menu': {
    whenToUse: [
      'Right-click shortcuts on table rows, file tree nodes, canvas elements, or chat messages',
      'Tucks frequent secondary actions into right-click to avoid cluttering every row with icon buttons',
      'Long submenus: wrap ContextMenuSub in MenuFilterProvider to add a search box. The context menu itself is not searchable',
      'ContextMenuShortcut displays the key combination. Bind the shortcut in your app',
    ],
    alternatives: {
      menu: 'Visible "More" trigger button on the page (better for touch devices)',
      'action-bar': 'Bulk actions across multiple selected records',
    },
    accessibility: {
      keys: {
        Tab: 'Focus the trigger. Set tabIndex={0} on the default div',
        'Menu / Shift + F10': 'Open the context menu for the focused trigger. Key support varies by system and browser',
        '↑ / ↓': 'Move between menu items',
        Enter: 'Activate the focused item',
        Esc: 'Close the context menu',
      },
    },
  },
  menubar: {
    whenToUse: [
      'Horizontal top command bar with multiple menus (File / Edit / View) in desktop editors, IDEs, or workbenches',
      'Long menus: wrap MenubarMenu or MenubarSub in MenuFilterProvider to add a search box',
      'MenubarShortcut displays the key combination. Bind the shortcut in your app',
    ],
    alternatives: {
      'navigation-menu': 'Top-level site navigation with rich multi-column dropdowns',
      toolbar: 'Direct icon buttons and toggles for quick actions',
    },
    accessibility: {
      keys: {
        '← / →': 'Switch between top-level menus',
        '↑ / ↓': 'Move between items in the open menu',
        Esc: 'Close the active menu',
      },
    },
  },
  command: {
    whenToUse: [
      'Search pages, navigate, and run commands from one palette',
      'CommandShortcut displays the key combination. Bind the shortcut in your app',
    ],
    alternatives: {
      combobox: 'Dropdown search for a single form field',
      menu: 'One group of actions behind a single button, not a search across pages',
      'trigger-menu': 'Picking a command by typing / inside a text field',
    },
    accessibility: {
      keys: {
        '⌘K / Ctrl+K': 'Bind this shortcut in your app to open CommandDialog',
        '↑ / ↓': 'Move between matching commands',
        Enter: 'Run the highlighted command',
        Esc: 'Dismiss CommandDialog',
      },
    },
  },
  'trigger-menu': {
    whenToUse: [
      'Comments and chat where @ mentions people, # links an item, or / picks a command',
      'One input with several trigger characters, each with its own suggestions',
    ],
    alternatives: {
      autocomplete: 'Suggestions for the whole input instead of a part of its text',
      command: 'Global search, page navigation, or running commands',
      menu: 'A list of actions opened from a button',
    },
    accessibility: {
      keys: {
        '↑ / ↓': 'Move the highlight while focus stays in the input',
        'Enter / Tab': 'Replace the trigger and the text after it with the highlighted suggestion',
        Esc: 'Close the suggestions and keep the typed text',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  // ── Overlays ───────────────────────────────────────────────────────────────
  tooltip: {
    whenToUse: [
      'One-line label or shortcut hint for icon-only buttons or truncated text',
      'Strictly read-only; never place links or buttons inside',
    ],
    alternatives: {
      popover: 'Interactive content with buttons, links, or form controls',
      'preview-card': 'Rich hover preview cards',
    },
    accessibility: {
      keys: {
        Tab: 'Show tooltip when the trigger receives focus',
        Esc: 'Hide tooltip immediately',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  popover: {
    whenToUse: [
      'Click-triggered floating card anchored near its trigger for forms, filters, quick settings, or interactive content',
    ],
    alternatives: {
      tooltip: 'Short read-only text hints with no interactive controls',
      'preview-card': 'Hover previews over links or usernames',
      menu: 'Vertical list of command items only',
      'floating-panel': 'Staying open and moving to another spot on the page',
    },
    accessibility: {
      keys: {
        'Enter / Space': 'Open or close the popover from its trigger button',
        'Tab / Shift + Tab': 'Move through controls. By default the popover closes when focus leaves',
        Esc: 'Close and return focus to the trigger',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'preview-card': {
    whenToUse: [
      'Read-only summary card shown when hovering or focusing links, usernames, or ticket IDs',
    ],
    alternatives: {
      popover: 'Click-opened floating panels containing buttons or forms',
      tooltip: 'Single-line plain text explanation',
      lightbox: 'Viewing the full image on click',
    },
    accessibility: {
      keys: {
        Esc: 'Dismiss the hover preview card',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  dialog: {
    whenToUse: [
      'Focused standalone tasks (create project, edit form, inspect details)',
      'Allows dismissing anytime via backdrop click or Esc',
    ],
    alternatives: {
      'alert-dialog': 'Irreversible deletions or critical confirmations that must not close on backdrop click',
      drawer: 'Longer content (logs, approval details, filters) or keeping main page context visible',
      popover: 'Lightweight inline settings without a full-page backdrop',
      'floating-panel': 'A window people drag and resize while they keep working on the page',
      lightbox: 'Only enlarging an image',
    },
    accessibility: {
      keys: {
        'Tab / Shift + Tab': 'Cycle focus within the dialog',
        Esc: 'Close the dialog and return focus to the trigger',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'alert-dialog': {
    whenToUse: [
      'Confirm before deleting data, disabling an account, or discarding unsaved changes',
      'Esc closes the dialog. Clicking the backdrop leaves it open',
    ],
    alternatives: {
      dialog: 'Standard forms or informational modals',
      'hold-button': 'In-place hold-to-confirm without opening a modal',
    },
    accessibility: {
      keys: {
        'Tab / Shift + Tab': 'Cycle through focusable controls in the dialog',
        Esc: 'Dismiss the dialog without clicking the Cancel button',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  drawer: {
    whenToUse: [
      'Detail side panels, multi-filter drawers, configuration forms, or mobile bottom sheets',
      'Control edge and size with side (right / left / bottom / top) and DrawerContent className',
    ],
    alternatives: {
      dialog: 'Short centered tasks requiring full attention',
      sidebar: 'Persistent side navigation that does not cover the main canvas',
    },
    accessibility: {
      keys: {
        'Tab / Shift + Tab': 'Keep focus trapped inside the drawer',
        Esc: 'Close the drawer and restore focus',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  lightbox: {
    whenToUse: [
      'Enlarging photos from albums, product galleries, chat messages, or delivery records',
    ],
    alternatives: {
      dialog: 'The image sits next to a form or longer text',
      'preview-card': 'A small preview on hover is enough',
    },
    accessibility: {
      keys: {
        Enter: 'Open the image from a focused thumbnail',
        '← / →': 'Previous or next image',
        Esc: 'Close the image and return focus to the trigger',
        'Tab / Shift + Tab': 'Cycle through the close, navigation, and extra buttons',
      },
      reducedMotion: 'Opens and closes without the expanding animation when reduced motion is on',
    },
  },
  'floating-panel': {
    whenToUse: [
      'Notes, calls, assistants, and inspectors used next to the page',
      'People choose where the window sits and how big it is',
    ],
    alternatives: {
      dialog: 'It must be dealt with before going on',
      drawer: 'It stays docked to one side of the screen',
      popover: 'It belongs to a button and closes after use',
    },
    accessibility: {
      keys: {
        '← → ↑ ↓': 'Move the panel while the handle has focus; hold Shift for bigger steps',
        'Home / End': 'Dock to the left or right edge',
        'PageUp / PageDown': 'Dock to the top or bottom edge',
        Esc: 'Close the panel',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  // ── Feedback ───────────────────────────────────────────────────────────────
  alert: {
    whenToUse: [
      'Persistent banners for system notices, quota warnings, validation summaries, or upgrade prompts',
    ],
    alternatives: {
      toast: 'Brief floating action feedback that does not occupy layout space',
      'status-pill': 'Compact inline one-word status badge',
      'empty-state': 'Full-area placeholder when no data exists',
    },
  },
  toast: {
    whenToUse: [
      'Lightweight transient feedback after an action (saved, sent, copied, undo) that auto-dismisses',
    ],
    alternatives: {
      alert: 'Persistent page-level messages that stay visible until resolved',
      'alert-dialog': 'Blocking confirmation required before proceeding',
    },
    accessibility: {
      keys: {
        Esc: 'Dismiss the focused toast',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  progress: {
    whenToUse: [
      'In-flight task progress with a clear start and end (upload, build, sync, export), including indeterminate mode',
    ],
    alternatives: {
      meter: 'Static quota, capacity usage, or health score rather than an active task',
      'radial-chart': 'Circular progress rings or gauge visuals',
      skeleton: 'Initial page loading placeholders where percentages are not emphasized',
    },
    accessibility: {
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  meter: {
    whenToUse: [
      'Static utilization or gauge readings within a known range (storage, CPU level, token quota, risk score)',
    ],
    alternatives: {
      progress: 'Ongoing async tasks progressing toward completion',
      'bullet-chart': 'Comparing actuals against a target marker and qualitative range bands',
      'ai-context-meter': 'AI chat context-window meter with model switching and token breakdown',
    },
  },
  skeleton: {
    whenToUse: [
      'Async loading placeholder matching a known layout to prevent layout shift',
      'Automatically adapts placeholder tone inside any pastel or dark Tile',
    ],
    alternatives: {
      progress: 'Tasks with measurable completion percentage (upload, import, export)',
      'empty-state': 'Loading has finished and returned no results',
      'aspect-ratio': 'Images or video only need space reserved at a fixed ratio',
    },
    accessibility: {
      reducedMotion: 'Disables shimmer/pulse animations and renders static blocks when reduced motion is enabled',
    },
  },
  'empty-state': {
    whenToUse: [
      'Placeholder message and next-step actions when lists, tables, searches, or chats are empty',
      'Consistent replacement for ad-hoc centered empty blocks',
    ],
    alternatives: {
      alert: 'Top-level warning or error notice when primary page content is still present',
      skeleton: 'Data is still loading and not yet confirmed empty',
    },
  },
  'confetti': {
    whenToUse: [
      'Finishing onboarding, reaching a goal, or completing a purchase',
    ],
    alternatives: {
      toast: 'People only need to know that it worked',
    },
    accessibility: {
      reducedMotion: 'Nothing is played',
    },
  },
  // ── Data Display ───────────────────────────────────────────────────────────
  table: {
    whenToUse: [
      'Lightweight static tables, structured comparisons, or externally managed tabular data',
    ],
    alternatives: {
      'data-table': 'Column sorting, search filtering, column visibility, pagination, or bulk selection',
      'key-value-list': 'Attributes of a single object',
    },
  },
  'data-table': {
    whenToUse: [
      'Admin and operational tables powered by TanStack Table with sorting, search, column visibility, pagination, and ActionBar',
    ],
    alternatives: {
      table: 'Simple static tables without TanStack Table overhead',
      'tree-view': 'Parent-child hierarchies of irregular depth',
    },
  },
  'key-value-list': {
    whenToUse: [
      'Read-only property lists for object details, ticket metadata, environment configs, or secrets',
      'Built-in copy action and masked secret reveal (KeyValueSecret), with the plaintext fetched only when revealed',
    ],
    alternatives: {
      table: 'Comparing multiple homogeneous records across rows and columns',
      'json-viewer': 'Inspecting raw JSON payloads with arbitrary nesting depth',
    },
  },
  'tree-view': {
    whenToUse: [
      'Browsing and selecting hierarchical structures such as file directories, org charts, nested categories, or code repos',
    ],
    alternatives: {
      sidebar: 'Fixed 1–2 level app navigation',
      'json-viewer': 'Read-only JSON objects with value-type syntax highlighting',
    },
    accessibility: {
      keys: {
        'Tab / Shift + Tab': 'Move focus between visible controls',
        '→ / ←': 'Press → to expand the focused branch or ← to collapse it',
        'Enter / Space': 'Toggle a branch or select a leaf',
      },
    },
  },
  'sortable-list': {
    whenToUse: [
      'Changing the order of priorities, steps, photos, or table columns',
    ],
    alternatives: {
      'data-table': 'Rows are sorted by a column',
      listbox: 'Items are picked, not reordered',
    },
    accessibility: {
      keys: {
        'Space / Enter': 'Pick up or drop the item',
        '← → ↑ ↓': 'Move the item',
        Esc: 'Put it back',
      },
    },
  },
  timeline: {
    whenToUse: [
      'Chronological feeds of past events: shipping updates, release history, ticket activity, or audit logs',
    ],
    alternatives: {
      stepper: 'Guiding users sequentially through upcoming steps (wizards, checkout, imports)',
      'ai-trace-waterfall': 'Millisecond timeline bars for nested execution spans',
    },
  },
  accordion: {
    whenToUse: [
      'Uniform groups of FAQs, settings categories, or detail sections supporting single or multiple expansion',
    ],
    alternatives: {
      collapsible: 'A single standalone expand/collapse section',
      tabs: 'Peer sections viewed one at a time',
    },
    accessibility: {
      keys: {
        'Enter / Space': 'Expand or collapse the focused panel',
        'Tab / Shift + Tab': 'Follow the page tab order, including controls in expanded panels',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  collapsible: {
    whenToUse: [
      'Single show/hide disclosure such as "Advanced settings", "More filters", or "Show details"',
    ],
    alternatives: {
      accordion: 'Multiple peer collapsible sections coordinated together',
    },
    accessibility: {
      keys: {
        'Enter / Space': 'Toggle expanded / collapsed state',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  carousel: {
    whenToUse: [
      'Browsing a set of similar items in limited space: recommended products, promotions, reviews, or onboarding screens',
    ],
    alternatives: {
      grid: 'There is room to show every card at once',
      tabs: 'Panels have names and users jump straight to one of them',
      'scroll-area': 'Content scrolls freely, without snapping or paging buttons',
      stepper: 'Ordered steps that need to show completion status',
    },
    accessibility: {
      keys: {
        'Tab / Shift + Tab': 'Move focus between buttons, indicators, and slide content; focusing an off-screen slide scrolls to it',
        '← / →': 'Go to the previous or next slide while focus is inside the carousel; swapped in right-to-left layouts',
        '↑ / ↓': 'Go to the previous or next slide in a vertical carousel',
      },
      reducedMotion: 'Paging jumps straight to the target slide when the system prefers reduced motion',
    },
  },
  'rolling-number': {
    whenToUse: [
      'Smooth rolling digit transitions for live dashboards, prices, counters, and KPI values',
      'Infers decimal precision automatically with tabular numerals to avoid jitter',
    ],
    alternatives: {
      'count-badge': 'Small static numeric badges next to nav items or tabs',
    },
    accessibility: {
      reducedMotion: 'Jumps directly to the target value without interpolation when useReducedMotion is active',
    },
  },
  'json-viewer': {
    whenToUse: [
      'Inspecting webhook payloads, API responses, debug panels, or raw tool-call arguments',
      'Collapsible tree nodes with one-click JSONPath copy',
    ],
    alternatives: {
      'key-value-list': 'Flat, user-facing property lists',
      'ai-code-block': 'Full source code snippets or CLI output',
    },
  },
  'qr-code': {
    whenToUse: [
      'Scan to sign in, join, pay, or connect to Wi-Fi',
      'Codes to print or download; save them with downloadCodeImage',
    ],
    alternatives: {
      barcode: 'Shipping labels and product numbers read by a scanner',
      'matrix-code': 'Parts, medicine, or tickets that require another format',
      'copy-button': 'People open the link on this device',
    },
  },
  'barcode': {
    whenToUse: [
      'Shipping labels, stock tags, and member cards read by a scanner',
      'EAN and UPC codes on product packaging',
    ],
    alternatives: {
      'qr-code': 'People scan it with a phone, or it holds a link',
      'matrix-code': 'There is little room for a lot of content',
    },
  },
  'matrix-code': {
    whenToUse: [
      'Marks on parts and medicine (Data Matrix)',
      'Transit tickets (Aztec), boarding passes and IDs (PDF417)',
    ],
    alternatives: {
      'qr-code': 'No format is required and people scan it with a phone',
      barcode: 'Short numbers read by a scanner',
    },
  },
  // ── Charts & DataViz ───────────────────────────────────────────────────────
  chart: {
    whenToUse: [
      'Shared wrapper (ChartContainer), palette mapping, legends, and tooltips for all Recharts visualizations',
      'Pass a nonempty a11ySummary array to ChartContainer to focus the chart and read each point with the arrow keys',
    ],
    alternatives: {
      'line-chart': 'Ready-to-use time-series line chart without wiring Recharts manually',
      'bar-chart': 'Ready-to-use categorical comparison bar chart',
    },
    accessibility: {
      keys: CHART_KEY_NAV_EN,
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'line-chart': {
    whenToUse: [
      'Continuous time-series trends, multi-metric line comparisons, and event markers (annotations)',
    ],
    alternatives: {
      'area-chart': 'Emphasizing cumulative volume or stacked part-to-whole trends',
      'bar-chart': 'Discrete categories rather than continuous time',
      'spark-chart': 'Minimal axis-free trend sparkline inside KPI cards',
    },
    accessibility: {
      keys: CHART_KEY_NAV_EN,
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'area-chart': {
    whenToUse: [
      'Cumulative totals, traffic volume, or stacked composition over time with optional event annotations',
    ],
    alternatives: {
      'line-chart': 'Frequently crossing series where filled areas would obscure values',
      'bar-chart': 'Comparing standalone values for each discrete period',
    },
    accessibility: {
      keys: CHART_KEY_NAV_EN,
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'bar-chart': {
    whenToUse: [
      'Discrete category comparisons, grouped/stacked bars, or horizontal rankings (layout="vertical")',
    ],
    alternatives: {
      'line-chart': 'Dense time series (> 20 points) focused on continuous slope',
      'waterfall-chart': 'Positive and negative step changes from opening to closing totals',
      'bullet-chart': 'Single metric compared against a target line and threshold bands',
    },
    accessibility: {
      keys: CHART_KEY_NAV_EN,
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'composed-chart': {
    whenToUse: [
      'Combining mixed series types or dual-axis scales in one chart (e.g. revenue bars + margin line)',
    ],
    alternatives: {
      'bar-chart': 'All series share the same unit and bar representation',
      'line-chart': 'All series share the same unit as trend lines',
    },
    accessibility: {
      keys: CHART_KEY_NAV_EN,
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'pie-chart': {
    whenToUse: [
      'Part-to-whole proportions across 2–6 categories (donut style with centered total recommended)',
    ],
    alternatives: {
      'bar-chart': 'More than 6 categories or precise comparison of close values',
      'treemap-chart': 'Many categories or hierarchical part-to-whole proportions',
      'radial-chart': 'Completion percentage toward a single goal rather than a full category split',
    },
    accessibility: {
      keys: CHART_KEY_NAV_EN,
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'radial-chart': {
    whenToUse: [
      'Circular goal-completion rings or semi-circular gauges (GaugeChart) for one or more targets',
    ],
    alternatives: {
      'pie-chart': 'Category shares summing to 100%',
      progress: 'Simple linear progress bar inside lists or forms',
      'bullet-chart': 'Compact single-row target marker with qualitative performance bands',
    },
    accessibility: {
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'radar-chart': {
    whenToUse: [
      'Multi-dimensional profiles or comparisons across 3–8 fixed dimensions (model benchmarks, skill profiles)',
    ],
    alternatives: {
      'bar-chart': 'More than 8 dimensions or when exact per-dimension readings matter',
    },
    accessibility: {
      keys: CHART_KEY_NAV_EN,
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'scatter-chart': {
    whenToUse: [
      'Correlation, clustering, or bubble sizing (third dimension zKey) across two continuous variables',
    ],
    alternatives: {
      'heatmap-chart': 'Discrete grids (day × hour) focused on density hotspots',
      'line-chart': 'Strictly ordered time data connected to show progression',
    },
    accessibility: {
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'spark-chart': {
    whenToUse: [
      'Minimal axis-free trend sparkline inside metric cards, table rows, or lists',
    ],
    alternatives: {
      'line-chart': 'Axis ticks, legends, and interactive point tooltips',
    },
    accessibility: {
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'bullet-chart': {
    whenToUse: [
      'Compact single-row KPI tracking showing actual value, target benchmark line, and threshold bands together',
    ],
    alternatives: {
      meter: 'Simple single utilization bar without target markers or background bands',
      'radial-chart': 'Standalone large gauge visual occupying its own tile',
    },
    accessibility: {
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'waterfall-chart': {
    whenToUse: [
      'Profit bridges, ARR movements, or budget breakdowns showing opening balance, positive/negative deltas, and closing total',
    ],
    alternatives: {
      'bar-chart': 'Independent categories without cumulative bridging',
    },
    accessibility: {
      keys: CHART_KEY_NAV_EN,
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'candlestick-chart': {
    whenToUse: [
      'Market data with open, high, low, and close prices, such as stocks, funds, or currencies',
    ],
    alternatives: {
      'line-chart': 'Closing prices only, or the overall trend',
      'bar-chart': 'Just a start and an end value; draw floating bars with [start, end]',
    },
  },
  'funnel-chart': {
    whenToUse: [
      'Strictly monotonic stage conversion analysis (Visit → Sign up → Trial → Paid) with automatic step conversion rates',
    ],
    alternatives: {
      'sankey-chart': 'Flows with branching, loops, or multiple converging sources',
      'bar-chart': 'Independent categories without sequential drop-off',
    },
    accessibility: {
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'heatmap-chart': {
    whenToUse: [
      'Activity calendars, time-slot load matrices, or correlation matrices highlighting peaks and troughs by color intensity',
    ],
    alternatives: {
      'scatter-chart': 'Continuous numeric X/Y coordinates instead of discrete cells',
      'bar-chart': 'Comparing a single dimension of categories',
    },
    accessibility: {
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'treemap-chart': {
    whenToUse: [
      'Comparing proportional volume across many categories in a compact rectangle (disk usage, budget breakdown, category revenue)',
    ],
    alternatives: {
      'pie-chart': '6 or fewer categories where a donut chart is easier to scan',
      'bar-chart': 'Exact rankings and direct length comparisons',
    },
    accessibility: {
      reducedMotion: CHART_REDUCED_MOTION_EN,
    },
  },
  'sunburst-chart': {
    whenToUse: [
      'Two or three levels of categories where the whole and each breakdown matter (expenses, organizations, product lines)',
    ],
    alternatives: {
      'pie-chart': 'A single level, or just an inner and an outer ring',
      'treemap-chart': 'Many categories, or a need to open the next level',
    },
  },
  'sankey-chart': {
    whenToUse: [
      'Multi-stage, multi-branch traffic, funds, or energy flows where volume is conserved across nodes',
    ],
    alternatives: {
      'funnel-chart': 'Single linear conversion pipeline without branching',
      'topology-canvas': 'Zoomable, draggable system architecture graph rather than proportional flows',
    },
    accessibility: {
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'globe': {
    whenToUse: [
      'Showing offices, data centers, or users around the world',
      'Drawing routes between two places',
    ],
    alternatives: {
      'bar-chart': 'Comparing exact numbers by region',
      'topology-canvas': 'Showing how systems connect',
    },
    accessibility: {
      reducedMotion: 'It does not spin by itself and jumps to a new place',
    },
  },
  // ── AI Elements ────────────────────────────────────────────────────────────
  'ai-conversation': {
    whenToUse: [
      'Primary message stream for AI chat or agent workspaces with auto-stick scrolling, scroll-to-bottom button, and branch switching',
    ],
    alternatives: {
      'ai-trace-waterfall': 'Inspecting millisecond latency across multi-agent and tool-call spans',
    },
  },
  'ai-prompt-input': {
    whenToUse: [
      'Composite chat composer combining multi-line input, attachments, mode switches, and send/stop controls',
    ],
    alternatives: {
      textarea: 'Plain multi-line text field inside a regular form',
    },
    accessibility: {
      keys: {
        Enter: 'Submit the form by default, except during IME composition. When submitOnEnter is false, insert a line break',
        'Shift + Enter': 'Insert a line break',
      },
    },
  },
  'ai-suggestions': {
    whenToUse: [
      'Empty-chat starter prompts, quick follow-up chips after a reply, or queued upcoming tasks',
    ],
    alternatives: {
      'ai-clarifying-question': 'Blocking structured choices required before the agent can proceed',
    },
  },
  'ai-voice': {
    whenToUse: [
      'Recording waveform bars, live status badge, and mic controls for voice input or real-time voice chat',
    ],
    alternatives: {
      'ai-prompt-input': 'Keyboard text and file-attachment chat composer',
    },
    accessibility: {
      reducedMotion: 'Stops waveform animation and pulse rings, showing static level bars when useReducedMotion is active',
    },
  },
  'ai-reasoning': {
    whenToUse: [
      'Single streaming thought block (e.g. DeepSeek / Claude Thinking) that auto-collapses with elapsed time once finished',
    ],
    alternatives: {
      'ai-chain-of-thought': 'Structured multi-step stages (search, analyze, conclude)',
      'ai-trace-waterfall': 'Exact timelines and parent-child span latency breakdowns',
    },
    accessibility: {
      keys: {
        'Enter / Space': 'Expand or collapse reasoning details',
      },
      reducedMotion: CSS_REDUCED_MOTION_EN,
    },
  },
  'ai-chain-of-thought': {
    whenToUse: [
      'Ordered step list presenting an agent’s retrieval, tool, and synthesis stages with per-step status',
    ],
    alternatives: {
      'ai-reasoning': 'Single continuous stream of model thinking text',
      'ai-plan': 'Upfront checklist of planned tasks updated as each step completes',
      'ai-trace-waterfall': 'Engineering-grade span waterfall with full timing data',
    },
  },
  'ai-plan': {
    whenToUse: [
      'Present a step-by-step execution plan before the agent acts and update progress live as steps finish',
    ],
    alternatives: {
      stepper: 'Fixed multi-step indicator for standard forms or wizards',
      'ai-chain-of-thought': 'Replaying or streaming the model’s reasoning and retrieval trail',
    },
  },
  'ai-tool-call': {
    whenToUse: [
      'Display status, JSON arguments, and returned output for a single tool or MCP call inside a chat turn',
    ],
    alternatives: {
      'ai-trace-waterfall': 'Reviewing an entire nested call tree with timeline offsets',
      'ai-confirmation': 'Pausing before a high-risk tool runs to request user approval',
    },
  },
  'ai-confirmation': {
    whenToUse: [
      'Human-in-the-loop approval card inside chat for approving or rejecting writes, commands, or external actions',
    ],
    alternatives: {
      'ai-diff-review': 'Code or file patches requiring line-level diff inspection and per-file accept/reject',
      'ai-clarifying-question': 'Collecting missing choices or context rather than approve/reject',
      'alert-dialog': 'Standard page-level delete confirmation modal outside chat',
    },
  },
  'ai-clarifying-question': {
    whenToUse: [
      'Structured single-select, multi-select, or free-text follow-up card when the agent needs clarification before acting',
    ],
    alternatives: {
      'ai-confirmation': 'The action is already defined and only needs approve or reject',
      'ai-suggestions': 'Non-blocking quick follow-up chips sent immediately on click',
      questionnaire: 'Asking several questions in a row and submitting the answers together',
    },
    accessibility: {
      keys: {
        'Enter / Space': 'Choose the focused option',
        '1 / 2 / 3': 'Press the key set by shortcut to choose an option. Focus must be inside the expanded question and outside text fields',
        Enter: 'Submit a nonempty answer from the text field',
      },
    },
  },
  'ai-sources': {
    whenToUse: [
      'Inline citation badges and footer source lists for RAG or web-search answers',
    ],
    alternatives: {
      'preview-card': 'General hover preview card for standard links',
    },
  },
  'ai-code-block': {
    whenToUse: [
      'Syntax-labeled code snippets and terminal output with one-click copy',
    ],
    alternatives: {
      'ai-diff-review': 'Reviewing and approving line-level code changes',
      'json-viewer': 'Collapsible JSON tree inspection with JSONPath copy',
    },
  },
  'ai-artifact': {
    whenToUse: [
      'Dedicated container for generated deliverables (documents, components, HTML) with copy and preview/source switching',
    ],
    alternatives: {
      'ai-code-block': 'Short inline code block in chat without a separate artifact header or live preview',
    },
  },
  'ai-diff-review': {
    whenToUse: [
      'Line-by-line additions/deletions across multi-file coding agent edits with per-file or global accept/reject',
    ],
    alternatives: {
      'ai-code-block': 'Read-only code snippets or terminal output without before/after diff review',
      'ai-confirmation': 'Approving shell commands or API calls rather than file patches',
    },
  },
  'ai-context-meter': {
    whenToUse: [
      'Context-window token breakdown, cost estimate, and model switcher for an active conversation',
    ],
    alternatives: {
      meter: 'Generic storage or resource meter without token breakdown or model selection',
    },
    accessibility: {
      keys: {
        '↑ / ↓': 'Open the model list, or move between models',
        Enter: 'Choose the highlighted model',
      },
    },
  },
  'ai-trace-waterfall': {
    whenToUse: [
      'Agent observability and debugging panel showing nested spans, timing offset bars, token counts, and statuses',
    ],
    alternatives: {
      'ai-chain-of-thought': 'Simplified user-facing reasoning steps',
      'ai-tool-call': 'Single tool invocation inputs and outputs inline in chat',
    },
    accessibility: {
      keys: {
        'Enter / Space': 'Select the focused span',
      },
      reducedMotion: 'With reduced motion, new rows appear immediately and the demo starts with the complete trace',
    },
  },
  'ai-guardrail': {
    whenToUse: [
      'Surface content-safety, PII redaction, permission-block, or compliance check results on inputs and outputs',
    ],
    alternatives: {
      alert: 'General business notices or system warning banners',
    },
  },
  // ── Topology & Architecture ────────────────────────────────────────────────
  'topology-canvas': {
    whenToUse: [
      'Pannable, zoomable node-and-edge topology canvas for microservice dependencies, cloud architecture, or data pipelines (with elkjs auto-layout)',
    ],
    alternatives: {
      'sankey-chart': 'Proportional flow volumes between stages rather than interactive node graphs',
      'tree-view': 'Pure hierarchical lists without a 2D connected canvas',
    },
    accessibility: {
      keys: {
        'Tab / Shift + Tab': 'Move focus between nodes, edges, and toolbar controls',
        'Enter / Space': 'Select or deselect the focused node or edge',
        ...TOPOLOGY_SEARCH_KEYS_EN,
      },
    },
  },
  'topology-controls': {
    whenToUse: [
      'Find nodes, filter by status, or adjust the topology view',
      'Pass the same query to the value prop of TopologyToolbarSearch and the searchQuery prop of TopologyCanvas',
    ],
    accessibility: {
      keys: TOPOLOGY_SEARCH_KEYS_EN,
    },
  },

}

export const SELECTION_GROUPS_EN = {
  'selection-menus': {
    items: {
      select: {
        bestFor: 'Fixed form options, with optional search inside the dropdown (SelectFilterProvider)',
        avoidWhen: 'Typing is the main way to find an option, or multi-select tags (use Combobox)',
      },
      listbox: {
        bestFor: 'Single- or multi-select lists that stay visible on the page, with range selection',
        avoidWhen: 'The value is submitted with a form (use Select, RadioGroup, or CheckboxGroup)',
      },
      combobox: {
        bestFor: 'Searchable single-select on large lists, or chip multi-select (ComboboxTagInput)',
        avoidWhen: 'Users can keep arbitrary text outside the list (use Autocomplete)',
      },
      'trigger-menu': {
        bestFor: 'Mentions, item links, and commands typed inside longer text with @, #, or /',
        avoidWhen: 'Suggestions are for the whole input (use Autocomplete)',
      },
      'emoji-picker': {
        bestFor: 'Adding emoji to chat and comments, or reacting to messages',
        avoidWhen: 'Only a few fixed reactions are offered (use ToggleGroup)',
      },
      autocomplete: {
        bestFor: 'Free-text input with live dropdown suggestions',
        avoidWhen: 'Value must be constrained to predefined options (use Combobox / Select)',
      },
      menu: {
        bestFor: 'Button-triggered action commands and nested submenus, searchable when long (MenuFilterProvider)',
        avoidWhen: 'Selecting a form value displayed on the trigger (use Select)',
      },
      'context-menu': {
        bestFor: 'Right-click actions on table rows, nodes, or canvas items',
        avoidWhen: 'Needs an always-visible button for touch devices (use Menu)',
      },
      command: {
        bestFor: 'Global search, navigation, and command execution palette',
        avoidWhen: 'Dropdown filter for a single form field (use Combobox)',
      },
      menubar: {
        bestFor: 'Horizontal desktop command bar with multiple menus',
        avoidWhen: 'Multi-column marketing or docs site navigation (use NavigationMenu)',
      },
      'navigation-menu': {
        bestFor: 'Top horizontal site navigation with multi-column dropdown panels',
        avoidWhen: 'Persistent left-side app directory (use Sidebar)',
      },
    },
  },
  'overlays-popups': {
    items: {
      dialog: {
        bestFor: 'Centered form or focused task dismissible via backdrop or Esc',
        avoidWhen: 'High-risk irreversible delete confirmation (use AlertDialog)',
      },
      'alert-dialog': {
        bestFor: 'Destructive confirmation that cannot be dismissed via backdrop click',
        avoidWhen: 'Regular dismissible form modal (use Dialog)',
      },
      drawer: {
        bestFor: 'Detail side panels, long filter panels, or mobile bottom sheets',
        avoidWhen: 'Persistent left navigation that does not overlay the canvas (use Sidebar)',
      },
      popover: {
        bestFor: 'Anchored floating card with forms, sliders, or interactive buttons',
        avoidWhen: 'Single-line read-only text hint (use Tooltip)',
      },
      'floating-panel': {
        bestFor: 'Window people move and resize while using the page',
        avoidWhen: 'It must be dealt with before going on (use Dialog)',
      },
      'preview-card': {
        bestFor: 'Read-only summary card on hovering links or usernames',
        avoidWhen: 'Overlay contains interactive buttons or inputs (use Popover)',
      },
      lightbox: {
        bestFor: 'Full-screen viewing of an image from its thumbnail, with zoom and gallery navigation',
        avoidWhen: 'The image comes with a form or a task flow (use Dialog)',
      },
      tooltip: {
        bestFor: 'One-line plain text hint for icon buttons or truncated text',
        avoidWhen: 'Contains links, buttons, or multi-line rich content (use Popover / PreviewCard)',
      },
    },
  },
  'feedback-status': {
    items: {
      alert: {
        bestFor: 'Persistent in-page system notices, warnings, and validation summaries',
        avoidWhen: 'Transient action feedback that auto-dismisses (use Toast)',
      },
      toast: {
        bestFor: 'Lightweight post-action notification with optional undo',
        avoidWhen: 'Must remain visible in page layout until addressed (use Alert)',
      },
      'action-bar': {
        bestFor: 'Floating bottom bulk-action bar after multi-selecting rows (page- or container-scoped)',
        avoidWhen: 'Persistent top-anchored toolbar (use Toolbar)',
      },
      'empty-state': {
        bestFor: 'Consistent empty placeholder and next action for lists, searches, or chats',
        avoidWhen: 'Data is still loading (use Skeleton)',
      },
      skeleton: {
        bestFor: 'Layout-matched placeholder during async loading',
        avoidWhen: 'Measurable percentage task progress (use Progress)',
      },
      progress: {
        bestFor: 'In-flight task progress with a clear start and end (upload, build, sync)',
        avoidWhen: 'Static quota, capacity usage, or score (use Meter)',
      },
      meter: {
        bestFor: 'Static utilization ratio or level within a range (disk, quota, CPU)',
        avoidWhen: 'Active task advancing toward 100% (use Progress)',
      },
      'status-pill': {
        bestFor: '5 semantic status pills (normal / warning / error / info / inactive)',
        avoidWhen: 'Non-status category tags (use HueTag)',
      },
      'hue-tag': {
        bestFor: '9-hue category, department, or content labels',
        avoidWhen: 'Warning, success, or error state (use StatusPill)',
      },
    },
  },
  'buttons-pickers': {
    items: {
      button: {
        bestFor: 'Standard action triggers and ButtonGroup compositions',
        avoidWhen: 'High-risk accidental-click guard (use HoldButton) or pure copy (use CopyButton)',
      },
      'hold-button': {
        bestFor: 'In-place press-and-hold confirmation for destructive actions',
        avoidWhen: 'Needs detailed consequence copy or typed confirmation (use AlertDialog)',
      },
      'swipe-to-confirm': {
        bestFor: 'Payments and transfers on phones that run only after a full swipe',
        avoidWhen: 'On desktop, or where only a button fits (use HoldButton)',
      },
      'copy-button': {
        bestFor: 'One-click text copy with automatic copied feedback',
        avoidWhen: 'Standard submit or navigation actions (use Button)',
      },
      switch: {
        bestFor: 'Immediate two-state settings that apply on toggle',
        avoidWhen: 'Requires form submit or table multi-select (use Checkbox)',
      },
      checkbox: {
        bestFor: 'Form opt-ins, multi-row selection, and parent-child indeterminate states',
        avoidWhen: 'Immediate system setting toggle (use Switch)',
      },
      'radio-group': {
        bestFor: '2–6 visible mutually exclusive form options',
        avoidWhen: 'Compact card-header switch (use SegmentedControl) or many options (use Select)',
      },
      'segmented-control': {
        bestFor: '2–5 short pill options for instant view or timeframe switching',
        avoidWhen: 'Each option owns a separate content panel (use Tabs)',
      },
      'toggle-group': {
        bestFor: 'Compact toolbar group of icon or short-text toggles',
        avoidWhen: 'Multi-select text list in a form (use CheckboxGroup)',
      },
    },
  },
  'inputs-forms': {
    items: {
      input: {
        bestFor: 'Single-line text, search inputs, and prefix/suffix groups (InputGroup)',
        avoidWhen: 'Multi-line text (use Textarea) or bounded stepped numbers (use NumberField)',
      },
      textarea: {
        bestFor: 'Multi-line notes and long-text form fields',
        avoidWhen: 'Composite AI chat composer (use AiPromptInput)',
      },
      'number-field': {
        bestFor: 'Exact numbers with step, min/max bounds, and stepper buttons',
        avoidWhen: 'Visual range dragging (use Slider) or digit strings like phone numbers (use Input)',
      },
      'otp-field': {
        bestFor: 'Fixed-length segmented entry for verification or TOTP codes',
        avoidWhen: 'Variable-length text (use Input) or passwords (use PasswordField)',
      },
      'time-field': {
        bestFor: 'Typing a time of day part by part, with optional limits',
        avoidWhen: 'Only fixed time slots are allowed (use Select)',
      },
      'password-field': {
        bestFor: 'Password and token entry with a show / hide button',
        avoidWhen: 'Fixed-length verification codes (use OTPField)',
      },
      'phone-field': {
        bestFor: 'Phone numbers from any country, stored as +86…',
        avoidWhen: 'Entering the code from a text message (use OTPField)',
      },
      'credit-card-field': {
        bestFor: 'Number, expiry, and security code of the card that pays',
        avoidWhen: 'Entering the bank account that receives money (use IbanField)',
      },
      'iban-field': {
        bestFor: 'Accounts that receive money in Europe, the Middle East, and other IBAN regions',
        avoidWhen: 'Entering the credit card that pays (use CreditCardField)',
      },
      'inline-edit': {
        bestFor: 'Read-first titles or notes edited in place on click',
        avoidWhen: 'Always-editable standard form fields (use Input)',
      },
      slider: {
        bestFor: 'Single or range dragging along a continuous or marked scale (SliderMarks)',
        avoidWhen: 'Exact digit entry over a wide span (use NumberField)',
      },
      'scrub-slider': {
        bestFor: 'Rows of numbers in a settings panel, dragged or typed',
        avoidWhen: 'You need tick labels or a two-ended range (use Slider)',
      },
      'date-picker': {
        bestFor: 'A day or a range of days, with clearing and shortcuts',
        avoidWhen: 'Only whole weeks, months, quarters, or years count (use WeekPicker and the like)',
      },
      'week-picker': {
        bestFor: 'Whole weeks, such as weekly reports and shift plans',
        avoidWhen: 'The range starts or ends mid-week (use DateRangePicker)',
      },
      'month-picker': {
        bestFor: 'Whole months, such as bills and budgets',
        avoidWhen: 'A specific day matters (use DatePicker)',
      },
      'quarter-picker': {
        bestFor: 'Quarters, such as financial reports and OKRs',
        avoidWhen: 'A specific day matters (use DatePicker)',
      },
      'year-picker': {
        bestFor: 'Years alone, such as annual reports and graduation years',
        avoidWhen: 'The span of years is very wide (type it in a NumberField)',
      },
      calendar: {
        bestFor: 'Inline month grid for booking pages or schedule sidebars',
        avoidWhen: 'It is a form field, or needs clearing and shortcuts (use DatePicker)',
      },
      questionnaire: {
        bestFor: 'Onboarding, requirement gathering, and surveys that ask one question at a time',
        avoidWhen: 'All fields should be visible at once (use Form) or a chat needs one follow-up (use AiClarifyingQuestion)',
      },
      'file-upload': {
        bestFor: 'Drag-and-drop uploads with type/size validation and file queue',
        avoidWhen: 'Attaching files inside an AI chat composer (use AiPromptInput)',
      },
      'color-picker': {
        bestFor: 'Any color, by eye, by value, or from the screen',
        avoidWhen: 'Only a few fixed colors are allowed (use ColorSwatch)',
      },
    },
  },
  'navigation-data': {
    items: {
      tabs: {
        bestFor: 'Switch mutually exclusive content panels within one page',
        avoidWhen: 'Parent-child path trail (use Breadcrumb) or multi-expand sections (use Accordion)',
      },
      accordion: {
        bestFor: 'Multiple peer expandable/collapsible sections',
        avoidWhen: 'Single standalone disclosure area (use Collapsible)',
      },
      collapsible: {
        bestFor: 'Single "Advanced options / Show more" disclosure',
        avoidWhen: 'Multiple coordinated collapsible sections (use Accordion)',
      },
      carousel: {
        bestFor: 'Swiping through similar items such as recommendations, promotions, or reviews in limited space',
        avoidWhen: 'Every card should be visible at once (use Grid) or panels have their own names (use Tabs)',
      },
      'overflow-list': {
        bestFor: 'Keeping tags, paths, or actions on one row, with the rest folded under +N',
        avoidWhen: 'Users should scroll through everything (use ScrollArea)',
      },
      stepper: {
        bestFor: 'Ordered steps in wizards, imports, or approval workflows',
        avoidWhen: 'Chronological log of past events (use Timeline)',
      },
      timeline: {
        bestFor: 'Chronological release history, shipment tracking, or audit feeds',
        avoidWhen: 'Guided sequential workflow steps (use Stepper)',
      },
      table: {
        bestFor: 'Lightweight static 2D tabular data',
        avoidWhen: 'Needs sorting, filtering, pagination, and bulk actions (use DataTable)',
      },
      'data-table': {
        bestFor: 'Full admin tables (sort / filter / paginate / column toggle / ActionBar)',
        avoidWhen: 'Simple non-interactive table (use Table)',
      },
      'sortable-list': {
        bestFor: 'Reordering items by dragging or from the keyboard',
        avoidWhen: 'Rows are sorted by a column (use DataTable)',
      },
      'key-value-list': {
        bestFor: 'Single-object property list with copy and secret masking',
        avoidWhen: 'Debugging nested arbitrary JSON payloads (use JsonViewer)',
      },
      'json-viewer': {
        bestFor: 'Payload debugging with type coloring, fold counts, and JSONPath copy',
        avoidWhen: 'Flat user-facing object properties (use KeyValueList)',
      },
      'tree-view': {
        bestFor: 'Irregular multi-level hierarchies like file trees or org charts',
        avoidWhen: 'Fixed 1–2 level app navigation (use Sidebar)',
      },
    },
  },
  'charts-dataviz': {
    items: {
      'line-chart': {
        bestFor: 'Continuous time trends, multi-line comparison, and event annotations',
        avoidWhen: 'Discrete category comparison (use BarChart) or minimal card sparkline (use SparkChart)',
      },
      'area-chart': {
        bestFor: 'Cumulative scale, traffic volume, or stacked area trends',
        avoidWhen: 'Multiple frequently crossing lines that obscure each other (use LineChart)',
      },
      'bar-chart': {
        bestFor: 'Discrete categories, grouped/stacked bars, and horizontal rankings',
        avoidWhen: 'Positive/negative bridge from opening to closing total (use WaterfallChart)',
      },
      'composed-chart': {
        bestFor: 'Mixed series types (bar + line) or dual-axis metrics in one chart',
        avoidWhen: 'All series share the same type and unit (use BarChart / LineChart)',
      },
      'pie-chart': {
        bestFor: 'Part-to-whole proportions across 2–6 categories (donut recommended)',
        avoidWhen: 'More than 6 categories (use BarChart / TreemapChart)',
      },
      'radial-chart': {
        bestFor: 'Circular goal completion rings or semi-circular gauges',
        avoidWhen: 'Compact single-row target marker with threshold bands (use BulletChart)',
      },
      'bullet-chart': {
        bestFor: 'Compact single-row actual vs. target line and threshold bands',
        avoidWhen: 'Simple utilization without a target line (use Meter / Progress)',
      },
      'waterfall-chart': {
        bestFor: 'Profit bridges, ARR movements, and positive/negative budget breakdowns',
        avoidWhen: 'Independent categories without cumulative bridging (use BarChart)',
      },
      'funnel-chart': {
        bestFor: 'Single-path monotonic stage conversion and step rates',
        avoidWhen: 'Multiple converging sources and branching paths (use SankeyChart)',
      },
      'sankey-chart': {
        bestFor: 'Multi-stage, multi-branch proportional traffic, funds, or energy flows',
        avoidWhen: 'Interactive system architecture node graph (use TopologyCanvas)',
      },
      'treemap-chart': {
        bestFor: 'Many categories or hierarchical proportions packed into a rectangle',
        avoidWhen: 'Very few categories (use PieChart) or exact rankings (use BarChart)',
      },
      'sunburst-chart': {
        bestFor: 'Two or three levels of categories, showing the whole and each breakdown',
        avoidWhen: 'A single level (use PieChart) or many categories (use TreemapChart)',
      },
      'candlestick-chart': {
        bestFor: 'Open-high-low-close market data with volume and moving averages',
        avoidWhen: 'Closing prices only (use LineChart)',
      },
      'heatmap-chart': {
        bestFor: 'Activity calendars, day × hour load matrices, or correlation grids',
        avoidWhen: 'Continuous numeric X/Y scatter plots (use ScatterChart)',
      },
      'scatter-chart': {
        bestFor: 'Correlation, clustering, and 3D bubble sizing for two continuous variables',
        avoidWhen: 'Discrete grid density hotspots (use HeatmapChart)',
      },
      'radar-chart': {
        bestFor: '3–8 dimensional capability profiles and multi-entity comparisons',
        avoidWhen: 'More than 8 dimensions (use BarChart)',
      },
      'spark-chart': {
        bestFor: 'Minimal axis-free trend sparkline in KPI cards or table rows',
        avoidWhen: 'Needs axes and interactive tooltips (use LineChart / AreaChart)',
      },
    },
  },
  'ai-conversation': {
    items: {
      'ai-conversation': {
        bestFor: 'AI chat stream with auto-stick scrolling and response branch switching',
        avoidWhen: 'Engineering latency analysis of nested calls (use AiTraceWaterfall)',
      },
      'ai-prompt-input': {
        bestFor: 'Composite chat input (multi-line, attachments, mode, send/stop)',
        avoidWhen: 'Regular multi-line form input (use Textarea)',
      },
      'ai-reasoning': {
        bestFor: 'Single streaming thought block that auto-collapses when complete',
        avoidWhen: 'Structured multi-stage reasoning steps (use AiChainOfThought)',
      },
      'ai-chain-of-thought': {
        bestFor: 'User-facing ordered checklist of thinking and retrieval steps',
        avoidWhen: 'Millisecond parent-child span latency waterfall (use AiTraceWaterfall)',
      },
      'ai-trace-waterfall': {
        bestFor: 'Agent debug waterfall with nested spans, offset timing bars, and statuses',
        avoidWhen: 'Single tool call input/output inside chat (use AiToolCall)',
      },
      'ai-tool-call': {
        bestFor: 'Status, arguments, and output for a single tool call in chat',
        avoidWhen: 'Requires human approval before execution (use AiConfirmation)',
      },
      'ai-plan': {
        bestFor: 'Upfront step-by-step plan updated as the agent checks off tasks',
        avoidWhen: 'Post-hoc replay of reasoning trail (use AiChainOfThought)',
      },
      'ai-sources': {
        bestFor: 'Inline citation badges and source lists for RAG or search answers',
        avoidWhen: 'General external link hover card (use PreviewCard)',
      },
      'ai-suggestions': {
        bestFor: 'Starter prompts, quick follow-up chips, and queued task strips',
        avoidWhen: 'Blocking multi-choice clarification form (use AiClarifyingQuestion)',
      },
      'ai-context-meter': {
        bestFor: 'Context-window token breakdown and model selector',
        avoidWhen: 'Generic utilization bar (use Meter)',
      },
      'ai-voice': {
        bestFor: 'Real-time voice waveform, recording status, and microphone controls',
        avoidWhen: 'Text-only chat input (use AiPromptInput)',
      },
    },
  },
  'ai-approval-artifacts': {
    items: {
      'ai-confirmation': {
        bestFor: 'In-chat approve/reject gate for high-risk commands or external actions',
        avoidWhen: 'Line-by-line review of multi-file code patches (use AiDiffReview)',
      },
      'ai-clarifying-question': {
        bestFor: 'Structured single-select, multi-select, or text prompts to resolve ambiguity',
        avoidWhen: 'Action is fixed and only needs approve or reject (use AiConfirmation)',
      },
      'ai-diff-review': {
        bestFor: 'Line-level additions/deletions with per-file accept/reject for code patches',
        avoidWhen: 'Single read-only code snippet or terminal output (use AiCodeBlock)',
      },
      'ai-artifact': {
        bestFor: 'Deliverable panel with dedicated header, preview/source toggle, and copy',
        avoidWhen: 'Short inline code snippet inside a message (use AiCodeBlock)',
      },
      'ai-code-block': {
        bestFor: 'Code snippets and CLI terminal output blocks',
        avoidWhen: 'Inspecting folded JSON payloads (use JsonViewer)',
      },
      'ai-guardrail': {
        bestFor: 'Content safety, PII redaction, permission blocks, and compliance badges',
        avoidWhen: 'Standard system notice banner (use Alert)',
      },
    },
  },
}

export const RUNTIME_CONTRACTS_EN = {
  'base-ui-overlays': {
    surface: 'Base UI Overlays & Selection',
    keyboard: 'Tab and Shift + Tab cycle within modal dialogs and drawers, including AlertDialog. Popover closes by default when focus leaves. In Menu, Select, and Combobox, ↑ / ↓ highlight an item and Enter activates it. Esc dismisses the popup',
    reducedMotion: 'Automatically disables CSS transitions under prefers-reduced-motion: reduce',
  },
  'recharts-charts': {
    surface: 'Recharts Charts',
    keyboard: 'Focus the chart. Use ← / ↑ for the previous point and → / ↓ for the next. Home and End jump to the first and last points. Esc clears the active point and keeps focus on the chart',
    reducedMotion: 'useChartAnimate disables Recharts animation; aria-live="polite" announces the active data point',
  },
  'dnd-blocks': {
    surface: 'Drag & Drop, Kanban & Gantt',
    keyboard: 'Focus a list handle or a Kanban task. Press Space or Enter to pick it up and again to drop it. Use ↑ / ↓ to reorder and ← / → to move tasks between columns. Esc cancels the move. Tab drops the item and moves focus to the next control. In the Gantt chart, focus a bar and use ← / → to move it, Shift + ← / → to change its end date, and ↑ / ↓ to go to another task',
    reducedMotion: 'An aria-live="polite" region announces pickup, movement, drop, and cancellation. Keyboard focus follows the task across columns',
  },
  'motion-components': {
    surface: 'Motion Components',
    keyboard: 'Use Tab to focus a button and Enter or Space to activate it. RollingNumber only displays a number',
    reducedMotion: 'With reduced motion, content appears immediately or stays still',
  },
}
