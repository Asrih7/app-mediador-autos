# Componentes Helvetia DS 0.2.0 (generado)

Fuente: `node_modules/@helvetia-design/core/docs/components.json` y `@helvetia-design/angular` .d.ts. Regenerar tras cambiar la versión (ver SKILL.md). Una etiqueta `ds-x-y` se importa como `DsXY` desde `@helvetia-design/angular`.

## `<ds-accordion>` → `DsAccordion`

Accordion displays collapsible content sections with open/close toggle buttons and optional animations. Perfect for organizing large amounts of content into logical, expandable groups.

**Props**: `button: boolean = false`, `buttonColor: "danger" | "primary" | "secondary" | "success" | "warning" = 'primary'`, `buttonIconClose: string = ''`, `buttonIconOpen: string = ''`, `buttonLabelClose: string = ''`, `buttonLabelOpen: string = ''`, `buttonSize: "lg" | "sm" | "xl" | undefined`, `buttonWide: boolean = false`, `disabled: boolean = false`, `group: string = ''`, `marker: "none" | "plus" | "plus-minus" | undefined`, `markerPosition: "left" | "right" | undefined`, `open: boolean = false`, `summaryLevel: "h1" | "h2" | "h3" | "h4" | "h5" = 'h3'`, `summaryTitle: boolean = false`, `summaryVisualLevel: "h1" | "h2" | "h3" | "h4" | "h5" | undefined`

**Eventos**: `(dsClosed)`→`{ group?: string | undefined; id: string; open: b…`, `(dsOpened)`→`{ group?: string | undefined; id: string; open: b…`, `(dsToggle)`→`{ group?: string | undefined; id: string; open: b…`

**Slots**: `default`, `content`, `summary`

## `<ds-alert-container>` → `DsAlertContainer` (no usado aún)

Alert Container manages and displays a queue of toast or snackbar notifications with automatic dismissal and deduplication.

**Props**: `animated: boolean = false`, `container: "blog-page" | "compact" | "detail-page" | "fluid" | "wide" …`, `type: "snackbar" | "toast" = 'toast'`

## `<ds-badge>` → `DsBadge` (no usado aún)

Badge displays a small indicator or counter on a child component to highlight notifications, counts, or status information.

**Props**: `color: "danger" | "disabled" | "info" | "success" | "warning" | un…`, `icon: string = ''`, `position: "button" | "card" | "tabs" | undefined`, `pulse: boolean = false`, `size: "lg" | "sm" | undefined`

**Slots**: `default`

## `<ds-button>` → `DsButton`

Button provides a clickable element for triggering actions, submitting forms, or navigating — supporting text, icons, or both.

**Props**: `a11yControls: string = ''`, `a11yCurrent: string = ''`, `a11yHaspopup: string = ''`, `a11yLabel: string = ''`, `a11yTitle: string = ''`, `brandIcon: string = ''`, `brandSize: "lg" | undefined`, `color: "brand-green" | "brand-purple" | "brand-red" | "brand-yello… = 'primary'`, `disabled: boolean = false`, `download: string | undefined`, `elementType: "button" | "reset" | "submit" = 'button'`, `flat: boolean = false`, `href: string = ''`, `icon: string = ''`, `iconRight: string = ''`, `iconTurn: boolean = false`, `inverted: boolean = false`, `loading: boolean = false`, `name: string = ''`, `noWrap: boolean = false`, `rel: string = ''`, `shadow: boolean = false`, `size: "lg" | "sm" | undefined`, `square: boolean = false`, `target: "_blank" | "_parent" | "_self" | "_top" = '_self'`, `tooltipPlacement: "bottom" | "left" | "right" | "top" = 'bottom'`, `value: string = ''`, `wide: boolean = false`

**Eventos**: `(dsBlur)`→`void`, `(dsClick)`→`MouseEvent`, `(dsDidRender)`→`void`, `(dsFocus)`→`void`, `(dsNavigate)`→`MouseEvent`

**Slots**: `default`

## `<ds-button-group>` → `DsButtonGroup`

Button group groups multiple buttons together with layout control for alignment and direction.

**Props**: `align: "center" | "left" | "right" | undefined`, `direction: "auto" | "column" | "row" = 'auto'`, `reverse: boolean = false`, `wide: boolean = false`

**Slots**: `default`

## `<ds-card>` → `DsCard`

Card groups related content together in a contained, visually distinct container with optional header and footer.

**Props**: `a11yLabel: string = ''`, `align: "center" | "left" | undefined`, `clickable: boolean = false`, `color: "dashed" | "green" | "green-dark" | "grey" | "primary" | "p…`, `dense: boolean = false`, `flat: boolean = false`, `fullheight: boolean = false`, `href: string = ''`, `imageTeaser: "wide-center" | "wide-left" | "wide-right" | undefined`, `inverted: boolean = false`, `rel: string = ''`, `selected: boolean = false`, `space: "lg" | "sm" | undefined`, `target: "_blank" | "_parent" | "_self" | "_top" | undefined`, `tile: boolean = false`

**Slots**: `default`, `footer`, `header`, `picture`

## `<ds-card-content>` → `DsCardContent`

Card content renders the main content area of a card for grouping body text and media.

**Slots**: `default`

## `<ds-card-header>` → `DsCardHeader`

Card header renders the header section of a card with optional layout direction for title and image/icon.

**Props**: `direction: "column" | "row" = 'row'`

**Slots**: `default`

## `<ds-card-title>` → `DsCardTitle`

Card title renders a semantic heading for card titles with flexible visual styling independent of heading level.

**Props**: `inverted: boolean = false`, `level: "display" | "display-2" | "h1" | "h2" | "h3" | "h4" | "h5" … = 'h3'`, `visualLevel: "2xl" | "3xl" | "4xl" | "5xl" | "base" | "display" | "displ…`

**Slots**: `default`

## `<ds-carousel>` → `DsCarousel`

Carousel coordinates ds-carousel-item children into a scrollable, accessible slide interface. Supports an image slider and a product tile strip.

**Props**: `controls: "dots" | "large" | "large-below" | "none" = 'dots'`, `itemsPerView: number | string = 'auto'`, `label: string = ''`, `steps: number = 1`, `value: null | string | undefined`, `variant: "slide" | "tile" = 'slide'`

**Eventos**: `(dsChange)`→`{ value: string; }`

**Slots**: `default`

## `<ds-carousel-item>` → `DsCarouselItem`

Carousel Item is a single slide or product tile inside a ds-carousel.

**Props**: `alt: string | undefined`, `name*: string`, `navigation: boolean = false`, `selected: boolean = false`, `src: string = ''`

**Eventos**: `(dsCarouselItemSelect)`→`{ name: string; }`

**Slots**: `default`

## `<ds-checkbox>` → `DsCheckbox`

Checkbox renders a checkbox form control for selecting multiple options from a group with optional label and help text.

**Props**: `autoInvalidOff: boolean = false`, `checked: boolean = false`, `disabled: boolean = false`, `hideTrigger: boolean = false`, `invalid: boolean = false`, `label: string = ''`, `labelPosition: "left" | "right" | "top" = 'right'`, `name: string = this.inputId`, `readonly: boolean = false`, `required: boolean = false`, `tile: boolean = false`, `tileColor: "green" | "purple" | "red" | "yellow" | undefined`, `value: number | string = 'on'`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`boolean`, `(dsFocus)`→`FocusEvent`

**Slots**: `default`, `hint`

## `<ds-checkbox-group>` → `DsCheckboxGroup`

Checkbox Group groups multiple checkboxes so multiple options can be selected within a form field.

**Props**: `autoInvalidOff: boolean = false`, `color: "danger" | "primary" | "success" | "warning" = 'primary'`, `cols: 1 | 2 | 3 | 4 = 1`, `colsMobile: 1 | 2 | 3 | 4 = 1`, `colsTablet: 1 | 2 | 3 | 4 = 1`, `control: boolean = false`, `description: string = ''`, `disabled: boolean = false`, `hideTrigger: boolean = false`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = ''`, `labelPosition: "left" | "right" | "top" = 'right'`, `loading: boolean = false`, `name: string = this.inputId`, `readonly: boolean = false`, `required: boolean = true`, `tile: boolean = false`, `tileColor: "green" | "purple" | "red" | "yellow" | undefined`, `value: any[] = []`, `vertical: boolean = false`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`any[]`, `(dsFocus)`→`FocusEvent`

**Slots**: `default`, `invalid-text`

## `<ds-content>` → `DsContent`

Content arranges content with flexible layout, alignment, and spacing options for structural layouts.

**Props**: `align: "center" | "end" | "start" | undefined`, `direction: "column" | "column-reverse" | "row" | "row-reverse" | undef…`, `layout: "horizontal" | "horizontal-reverse" | "vertical" | "vertica…`, `space: "2xs" | "3xs" | "base" | "none" | "sm" | "xs" = '2xs'`, `textAlign: "center" | "left" | "right" | undefined`

**Slots**: `default`

## `<ds-datepicker>` → `DsDatepicker`

Datepicker renders a masked date input field with an interactive calendar popup for date selection.

**Props**: `allowedDates: ((dateString: string) => boolean) | undefined`, `autoInvalidOff: boolean = false`, `autocomplete: "additional-name" | "address-level1" | "address-level2" | "… = 'off'`, `autofocus: boolean = false`, `color: "danger" | "primary" | "success" | "warning" = 'primary'`, `debounce: number = 0`, `defaultDate: string | undefined`, `description: string = ''`, `disabled: boolean = false`, `freeSolo: boolean = false`, `inline: boolean = false`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = ''`, `loading: boolean = false`, `max: string | undefined`, `maxYearProp: number | undefined`, `min: string | undefined`, `minYearProp: number | undefined`, `name: string = this.dateId`, `placeholder: string = ''`, `readonly: boolean = false`, `required: boolean = true`, `value: null | string = null`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`null | string`, `(dsClick)`→`MouseEvent`, `(dsFocus)`→`FocusEvent`, `(dsInput)`→`null | string`, `(dsKeyPress)`→`KeyboardEvent`

**Slots**: `invalid-text`

## `<ds-divider>` → `DsDivider`

Divider renders a visual separator line for grouping or distinguishing content sections.

**Props**: `color: "default" | "primary" | "secondary" = 'default'`, `dashed: boolean = false`, `inverted: boolean = false`, `layout: "horizontal" | "vertical" = 'horizontal'`, `space: "2xl" | "2xs" | "3xl" | "base" | "lg" | "md" | "none" | "sm… = 'none'`

## `<ds-drawer>` → `DsDrawer` (no usado aún)

Drawer displays a panel that slides up from the bottom of the screen. Uses the native dialog element for accessible top-layer rendering, built-in focus management, and Escape-key handling.

**Props**: `backdropDismiss: boolean = true`, `closable: boolean = true`, `container: "compact" | "default" | "fluid" = 'default'`, `label: string = ''`, `open: boolean = false`

**Eventos**: `(dsDidDismiss)`→`void`, `(dsDidPresent)`→`void`, `(dsWillDismiss)`→`void`, `(dsWillPresent)`→`void`

**Slots**: `default`

## `<ds-file-upload>` → `DsFileUpload` (no usado aún)

FileUpload renders a drag-drop file upload area with optional file list, validation, and form field integration.

**Props**: `accept: string = ''`, `autoInvalidOff: boolean = false`, `color: "danger" | "primary" | "success" | "warning" = 'primary'`, `description: string = ''`, `disabled: boolean = false`, `dropZoneLabel: string = ''`, `hasFileList: boolean = true`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = 'Choose or drop a f…`, `loading: boolean = false`, `maxBundleSize: number | undefined`, `maxFileSize: number | undefined`, `maxFiles: number | undefined`, `multiple: boolean = true`, `name: string = this.fileUploadId`, `readonly: boolean = false`, `required: boolean = false`, `value: File[] = []`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`File[]`, `(dsFilesAdded)`→`File[]`, `(dsFilesRemoved)`→`File[]`, `(dsFocus)`→`FocusEvent`, `(dsInputClick)`→`MouseEvent`, `(dsRejectedFile)`→`FileUploadRejectedFile`

**Slots**: `default`, `invalid-text`

## `<ds-heading>` → `DsHeading`

Heading renders semantic HTML heading elements (h1–h6) with flexible styling options for visual hierarchy independent of markup level.

**Props**: `autoLevel: "2xl" | "3xl" | "4xl" | "5xl" | "base" | "display" | "displ…`, `inverted: boolean = false`, `level: "display" | "display-2" | "h1" | "h2" | "h3" | "h4" | "h5" … = 'h1'`, `noWrap: boolean = false`, `shadow: boolean = false`, `space: "all" | "bottom" | "none" | "top" | undefined`, `subtitle: boolean = false`, `visualLevel: "2xl" | "3xl" | "4xl" | "5xl" | "base" | "display" | "displ…`

**Slots**: `default`

## `<ds-hint>` → `DsHint` (no usado aún)

Hint displays contextual help via an info-circle trigger button. On touch viewports (< 1024 px) it opens a ds-drawer (bottom sheet); on desktop it opens a ds-popup (floating panel).

**Props**: `closeLabel: string | undefined`, `label: string | undefined`, `placement: "bottom" | "bottom-end" | "bottom-start" | "left" | "left-e… = 'right'`, `triggerLabel: string | undefined`

**Slots**: `default`, `title`

## `<ds-icon>` → `DsIcon`

Icon displays SVG icons with customizable color, size, rotation, and optional tile background.

**Props**: `color: "danger" | "grey" | "info" | "primary" | "success" | "warni…`, `disabled: boolean = false`, `inline: boolean = false`, `invalid: boolean = false`, `inverted: boolean = false`, `name: string = ''`, `shadow: boolean = false`, `size: "lg" | "md" | "sm" | "xl" | undefined`, `src: string = ''`, `svg: string = ''`, `turn: boolean = false`

## `<ds-input>` → `DsInput`

Input renders a text input field with validation, masking, autocomplete, and optional help/error messaging.

**Props**: `accept: string = ''`, `allowedKeyPress: string = ''`, `autoInvalidOff: boolean = false`, `autocapitalize: string = 'off'`, `autocomplete: "additional-name" | "address-level1" | "address-level2" | "… = 'off'`, `autocorrect: "off" | "on" = 'off'`, `autofocus: boolean = false`, `color: "danger" | "primary" | "success" | "warning" = 'primary'`, `debounce: number = 0`, `description: string = ''`, `disabled: boolean = false`, `inputmode: "decimal" | "email" | "none" | "numeric" | "search" | "tel"…`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = ''`, `loading: boolean = false`, `mask: "basic-contract-number" | "be-enterprise-number" | "be-iban…`, `max: string = ''`, `maxLength: number | undefined`, `min: string = ''`, `minLength: number | undefined`, `multiple: boolean | undefined`, `name: string = this.inputId`, `pattern: string = ''`, `placeholder: string = ''`, `readonly: boolean = false`, `required: boolean = true`, `spellcheck: boolean = false`, `suffix: string = ''`, `type: "color" | "date" | "datetime-local" | "email" | "file" | "i… = 'text'`, `value: null | string = null`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`null | string`, `(dsClick)`→`MouseEvent`, `(dsFocus)`→`FocusEvent`, `(dsInput)`→`null | string`, `(dsKeyPress)`→`KeyboardEvent`

**Slots**: `end`, `invalid-text`, `start`

## `<ds-item>` → `DsItem`

Item displays a list entry that supports plain content, accordion, link, and button variants with optional icon, label, and description slots.

**Props**: `accordionGroup: string = ''`, `accordionMarker: "none" | "plus" | "plus-minus" | undefined`, `accordionMarkerPosition: "left" | "right" | undefined`, `accordionOpen: boolean = false`, `actionIcon: "default" | "download" | "link" | "link-external" | undefin…`, `description: string = ''`, `disabled: boolean = false`, `download: string | undefined`, `href: string = ''`, `inverted: boolean = false`, `label: string = ''`, `labelLevel: "h1" | "h2" | "h3" | "h4" | "h5" | undefined`, `labelSize: "2xl" | "3xl" | "base" | "h1" | "h2" | "h3" | "h4" | "h5" |…`, `rel: string = ''`, `size: "lg" | undefined`, `target: "_blank" | "_parent" | "_self" | "_top" | undefined`, `variant: "accordion" | "button" | "default" | "link" = 'default'`

**Eventos**: `(dsAccordionClosed)`→`{ group?: string | undefined; id: string; open: b…`, `(dsAccordionOpened)`→`{ group?: string | undefined; id: string; open: b…`, `(dsAccordionToggle)`→`{ group?: string | undefined; id: string; open: b…`, `(dsClick)`→`MouseEvent`

**Slots**: `default`, `accordion-content`, `content`, `icon`

## `<ds-label>` → `DsLabel`

Label renders a semantic HTML label element for form inputs with optional required indicator and customizable styling.

**Props**: `disabled: boolean = false`, `htmlFor: string = ''`, `htmlId: string = `ds-lbl-${labelIds+…`, `invalid: boolean = false`, `noWrap: boolean = false`, `required: boolean = true`, `size: "2xl" | "3xl" | "lg" | "sm" | "xl" | undefined`, `valid: boolean = false`

**Slots**: `default`

## `<ds-list>` → `DsList`

List renders semantic HTML list elements (ordered or unordered) for grouping related items.

**Props**: `inverted: boolean = false`, `ordered: boolean = false`, `size: "lg" | undefined`

**Slots**: `default`

## `<ds-modal>` → `DsModal` (no usado aún)

Modal displays content in a dialog overlay using the native dialog element.

**Props**: `closable: boolean = true`, `fullscreen: boolean = false`, `label: string = ''`, `modalWidth: number | undefined`, `open: boolean = false`

**Eventos**: `(dsDidDismiss)`→`ModalDismissDetail`, `(dsDidPresent)`→`void`, `(dsWillDismiss)`→`ModalDismissDetail`, `(dsWillPresent)`→`void`

**Slots**: `actions`, `body`, `header`

## `<ds-modal-body>` → `DsModalBody`

Modal Body renders the content area of a ds-modal. Place it as a direct child of ds-modal.

**Slots**: `default`

## `<ds-modal-header>` → `DsModalHeader`

Modal Header renders the title area of a ds-modal. Place it as a direct child of ds-modal. Intentionally uses light DOM (no shadow) so that ds-modal's aria-labelledby can resolve the heading text through the slot chain …

**Slots**: `default`

## `<ds-notification>` → `DsNotification`

Notification presents inline feedback messages for success, warning, error, or informational states with optional close action.

**Props**: `alert: boolean = false`, `closable: boolean = false`, `color: "danger" | "default" | "info" | "outline-default" | "outlin…`, `heading: string = ''`, `noIcon: boolean = false`, `size: "sm" | undefined`

**Eventos**: `(dsCloseClick)`→`MouseEvent`, `(dsDidLoad)`→`void`

**Slots**: `default`

## `<ds-number-input>` → `DsNumberInput` (no usado aún)

Number input renders a specialized text input for numeric values with increment/decrement buttons, formatting, and validation.

**Props**: `autoInvalidOff: boolean = false`, `color: "danger" | "primary" | "success" | "warning" = 'primary'`, `debounce: number = 0`, `decimal: number = 0`, `description: string = ''`, `disabled: boolean = false`, `exactNumber: boolean = false`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = ''`, `max: string = ''`, `min: string = ''`, `name: string = this.numberInputId`, `onlyPositive: boolean = false`, `pattern: string = ''`, `placeholder: string = ''`, `readonly: boolean = false`, `required: boolean = true`, `suffix: string = ''`, `value: null | number = null`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`null | number`, `(dsClick)`→`MouseEvent`, `(dsFocus)`→`FocusEvent`, `(dsInput)`→`null | number`, `(dsKeyPress)`→`KeyboardEvent`

**Slots**: `default`, `invalid-text`

## `<ds-pagination>` → `DsPagination`

Pagination provides navigation controls for moving between pages of content with customizable size, alignment, and layout.

**Props**: `align: "end" | "start" | undefined`, `disabled: boolean = false`, `label: string = ''`, `pageRange: number = 2`, `size: "sm" | undefined`, `sticky: boolean = false`, `textNext: string = ''`, `textPrevious: string = ''`, `top: number = 0`, `totalPages: number = 1`, `value: number = 1`, `variant: "dots" | undefined`

**Eventos**: `(dsChange)`→`number`

**Slots**: `default`

## `<ds-phone-input>` → `DsPhoneInput` (no usado aún)

Phone input renders an international phone number field with a country picker (flag + calling code) and a national-number input that live-formats as the user types.

**Props**: `autoInvalidOff: boolean = false`, `color: "danger" | "primary" | "success" | "warning" = 'primary'`, `countries: string | string[] | undefined`, `country: string | undefined`, `description: string = ''`, `disabled: boolean = false`, `initialCountry: string | undefined`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = ''`, `name: string = this.inputId`, `placeholder: string = ''`, `readonly: boolean = false`, `required: boolean = true`, `value: null | string = null`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`{ value: string | null; country: string; national…`, `(dsCountryChange)`→`{ country: string; }`, `(dsFocus)`→`FocusEvent`, `(dsInput)`→`{ value: string | null; country: string; national…`

**Slots**: `invalid-text`

## `<ds-popup>` → `DsPopup`

Popup displays anchored overlay content positioned relative to a trigger element. Serves as a primitive for dropdowns, hints, menus, datepickers, and autocompletes. Trigger wiring: Programmatic — set the `trigger` prope…

**Props**: `arrow: boolean = false`, `backdrop: boolean = false`, `backdropDismiss: boolean = false`, `closable: boolean = false`, `group: string | undefined`, `label: string = ''`, `offset: number = 8`, `open: boolean = false`, `panelRole: "dialog" | "grid" | "listbox" | "menu" | "tree" = 'dialog'`, `placement: "bottom" | "bottom-end" | "bottom-start" | "left" | "left-e… = 'bottom'`, `trapFocus: boolean | undefined`, `trigger: HTMLElement | undefined`

**Eventos**: `(dsDidDismiss)`→`{ trigger: HTMLElement | undefined; }`, `(dsDidPresent)`→`{ trigger: HTMLElement | undefined; }`, `(dsWillDismiss)`→`{ trigger: HTMLElement | undefined; }`, `(dsWillPresent)`→`{ trigger: HTMLElement | undefined; }`

**Slots**: `default`

## `<ds-radio>` → `DsRadio`

Radio renders a radio button form control for selecting one option from a group with optional label and help text.

**Props**: `autoInvalidOff: boolean = false`, `checked: boolean = false`, `disabled: boolean = false`, `hideTrigger: boolean = false`, `invalid: boolean = false`, `label: string = ''`, `labelPosition: "left" | "right" | "top" = 'right'`, `name: string = this.inputId`, `readonly: boolean = false`, `required: boolean = false`, `tile: boolean = false`, `tileColor: "green" | "purple" | "red" | "yellow" | undefined`, `value: any`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`boolean`, `(dsFocus)`→`FocusEvent`

**Slots**: `default`, `helper`, `hint`

## `<ds-radio-group>` → `DsRadioGroup`

Radio Group groups multiple radio inputs so only one option can be selected at a time within a form field.

**Props**: `allowEmptySelection: boolean = false`, `autoInvalidOff: boolean = false`, `color: "danger" | "primary" | "success" | "warning" = 'primary'`, `cols: 1 | 2 | 3 | 4 = 1`, `colsMobile: 1 | 2 | 3 | 4 = 1`, `colsTablet: 1 | 2 | 3 | 4 = 1`, `description: string = ''`, `disabled: boolean = false`, `hideTrigger: boolean = false`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = ''`, `labelPosition: "left" | "right" | "top" = 'right'`, `loading: boolean = false`, `name: string = this.inputId`, `readonly: boolean = false`, `required: boolean = true`, `tile: boolean = false`, `tileColor: "green" | "purple" | "red" | "yellow" | undefined`, `value: any`, `vertical: boolean = false`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`any`, `(dsFocus)`→`FocusEvent`

**Slots**: `default`, `invalid-text`

## `<ds-segment>` → `DsSegment` (no usado aún)

Segment renders a group of button-like controls for selecting a single option from multiple choices with toggle behavior.

**Props**: `allowEmptySelection: boolean = false`, `autoInvalidOff: boolean = false`, `description: string = ''`, `disabled: boolean = false`, `iconOnly: boolean = false`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = ''`, `loading: boolean = false`, `name: string = this.inputId`, `readonly: boolean = false`, `required: boolean = true`, `value: any`, `vertical: boolean = false`, `verticalOnMobile: boolean = false`, `wide: boolean = false`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`any`, `(dsFocus)`→`FocusEvent`

**Slots**: `default`, `invalid-text`

## `<ds-select>` → `DsSelect`

Select renders an accessible single- or multi-select dropdown backed by Slim Select, with full form association and the standard DS field wrapper (label, description, validation).

**Props**: `autoInvalidOff: boolean = false`, `clearable: boolean = false`, `color: "danger" | "primary" | "success" | "warning" = 'primary'`, `description: string = ''`, `disabled: boolean = false`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = ''`, `multiple: boolean = false`, `name: string = this.selectId`, `optionGroups: SelectOptionGroup[] = []`, `options: SelectOption[] = []`, `placeholder: string = ''`, `readonly: boolean = false`, `required: boolean = true`, `searchable: boolean = false`, `value: null | string | string[] = null`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`null | string | string[]`, `(dsClick)`→`MouseEvent`, `(dsFocus)`→`FocusEvent`

**Slots**: `default`, `invalid-text`

## `<ds-select-option>` → `DsSelectOption`

Select option declares a single selectable option as HTML markup, as an alternative to the `options` / `optionGroups` props on `ds-select` — useful for backend-only apps and easier migration, where the consumer would ra…

**Props**: `disabled: boolean = false`, `value: string = ''`

**Slots**: `default`

## `<ds-sheet>` → `DsSheet`

Sheet displays a fixed panel anchored to the bottom of the viewport. Use it to surface persistent actions or contextual information without blocking the main content.

**Props**: `containerSize: "compact" | "fluid" | undefined`

**Slots**: `default`

## `<ds-snackbar>` → `DsSnackbar`

Snackbar displays brief feedback messages at the bottom of the screen with optional action buttons and dismissal control.

**Props**: `action: string = ''`, `actionHref: string = ''`, `actionIcon: string = ''`, `actionTarget: "_blank" | "_parent" | "_self" | "_top" = '_blank'`, `closable: boolean = false`, `color: "danger" | "info" | "primary" | "success" | "warning" | und…`, `heading: string = ''`, `icon: string = ''`, `message: string = ''`, `svg: string = ''`

**Eventos**: `(dsActionClick)`→`MouseEvent`, `(dsCloseClick)`→`MouseEvent`

**Slots**: `default`, `action`

## `<ds-spinner>` → `DsSpinner`

Spinner displays an animated loading indicator with customizable color, size, and variation.

**Props**: `deactivated: boolean = false`, `inverted: boolean = false`, `label: string = ''`, `labelPosition: "bottom" | "right" = 'right'`, `size: "sm" | undefined`, `variation: "circle" | "logo" = 'logo'`

## `<ds-stack>` → `DsStack`

Stack arranges child elements in a vertical or horizontal layout with customizable spacing and alignment options.

**Props**: `align: "bottom center" | "bottom end" | "bottom start" | "center" …`, `direction: "column" | "column-reverse" | "row" | "row-reverse" | undef…`, `fitContent: boolean = false`, `p: "2xl" | "2xs" | "base" | "lg" | "md" | "none" | "sm" | "xl"…`, `px: "2xl" | "2xs" | "base" | "lg" | "md" | "none" | "sm" | "xl"…`, `py: "2xl" | "2xs" | "base" | "lg" | "md" | "none" | "sm" | "xl"…`, `space: "2xl" | "2xs" | "auto" | "base" | "lg" | "md" | "none" | "s… = 'base'`, `spaceColumn: "2xl" | "2xs" | "auto" | "base" | "lg" | "md" | "none" | "s…`, `spaceRow: "2xl" | "2xs" | "auto" | "base" | "lg" | "md" | "none" | "s…`, `useWrap: boolean = false`

**Slots**: `default`

## `<ds-step>` → `DsStep`

Step renders a single step button inside a ds-steps group, showing a numbered circle, label, and connector line.

**Props**: `disabled: boolean = false`, `done: boolean = false`, `hidden: boolean = false`, `invalid: boolean = false`, `label: string = ''`, `name*: string`

**Eventos**: `(dsStepSelect)`→`{ name: string; }`

**Slots**: `default`

## `<ds-step-panel>` → `DsStepPanel`

Step Panel displays the content area associated with a ds-step, visible when its controlling step is selected.

**Props**: `for*: string`, `selected: boolean = false`

**Slots**: `default`

## `<ds-steps>` → `DsSteps`

Steps coordinates ds-step and ds-step-panel children into an accessible stepped interface, supporting panels and navigation variants.

**Props**: `color: "green" | "purple" | "red" | "yellow" | undefined`, `label: string = ''`, `value: null | string | undefined`, `vertical: boolean = false`

**Eventos**: `(dsChange)`→`{ value: string; }`

**Slots**: `default`, `step`

## `<ds-tab>` → `DsTab`

Tab renders a single tab button inside a ds-tabs group, supporting both the panels and navigation variants.

**Props**: `name*: string`, `selected: boolean = false`

**Eventos**: `(dsTabSelect)`→`{ name: string; }`

**Slots**: `default`

## `<ds-tab-panel>` → `DsTabPanel`

Tab Panel displays the content area associated with a ds-tab, visible when its controlling tab is selected.

**Props**: `for*: string`, `selected: boolean = false`

**Slots**: `default`

## `<ds-tabs>` → `DsTabs`

Tabs coordinates ds-tab and ds-tab-panel children into an accessible tabbed interface, supporting panels and navigation variants.

**Props**: `color: "green" | "purple" | "red" | "yellow" | undefined`, `fullwidth: boolean = false`, `inverted: boolean = false`, `label: string = ''`, `value: null | string | undefined`, `vertical: boolean = false`, `verticalColSize: "full" | "half" | "one-quarter" | "one-third" | "three-quar… = 'one-third'`

**Eventos**: `(dsChange)`→`{ value: string; }`

**Slots**: `default`, `tab`

## `<ds-tag>` → `DsTag`

Tag renders a compact label element for categorizing, filtering, or marking content with optional close button.

**Props**: `closable: boolean = false`, `color: "danger" | "disabled" | "green" | "green-dark" | "green-lig…`, `disabled: boolean = false`, `position: "center" | "left" | "right" | undefined`, `size: "lg" | "md" | "sm" | undefined`

**Eventos**: `(dsCloseClick)`→`MouseEvent`

**Slots**: `default`

## `<ds-text>` → `DsText`

Text renders paragraph and article content with flexible sizing, styling, and semantic emphasis options.

**Props**: `align: "center" | "justify" | "left" | "right" | undefined`, `bold: boolean = false`, `color: "danger" | "grey" | "info" | "placeholder" | "primary" | "s…`, `disabled: boolean = false`, `heading: boolean = false`, `inline: boolean = false`, `invalid: boolean = false`, `inverted: boolean = false`, `noWrap: boolean = false`, `shadow: boolean = false`, `size: "2xl" | "3xl" | "4xl" | "5xl" | "base" | "block" | "lead" |…`, `space: "all" | "bottom" | "none" | "top" | undefined`, `subtitle: boolean = false`

**Slots**: `default`

## `<ds-textarea>` → `DsTextarea`

Textarea renders a multi-line text input field with validation, resizing, and optional help/error messaging.

**Props**: `autoInvalidOff: boolean = false`, `autocapitalize: string = 'off'`, `autocomplete: "additional-name" | "address-level1" | "address-level2" | "… = 'off'`, `autofocus: boolean = false`, `color: "danger" | "primary" | "success" | "warning" = 'primary'`, `cols: number | undefined`, `debounce: number = 0`, `description: string = ''`, `disabled: boolean = false`, `inputmode: "decimal" | "email" | "none" | "numeric" | "search" | "tel"…`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = ''`, `maxLength: number | undefined`, `minLength: number | undefined`, `name: string = this.inputId`, `placeholder: string = ''`, `readonly: boolean = false`, `required: boolean = true`, `rows: number | undefined`, `value: null | string = null`, `wrap: "hard" | "off" | "soft" | undefined`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`null | string`, `(dsClick)`→`MouseEvent`, `(dsFocus)`→`FocusEvent`, `(dsInput)`→`null | string`, `(dsKeyPress)`→`KeyboardEvent`

**Slots**: `default`, `invalid-text`

## `<ds-toggle>` → `DsToggle` (no usado aún)

Toggle renders a switch-like form control for toggling between on/off states with optional label and help text.

**Props**: `autoInvalidOff: boolean = false`, `checked: boolean = false`, `dense: boolean = false`, `disabled: boolean = false`, `invalid: boolean = false`, `invalidText: string = ''`, `label: string = ''`, `labelPosition: "left" | "right" | "top" = 'right'`, `name: string = this.inputId`, `readonly: boolean = false`, `required: boolean = false`, `value: number | string = 'on'`

**Eventos**: `(dsBlur)`→`FocusEvent`, `(dsChange)`→`boolean`, `(dsFocus)`→`FocusEvent`

**Slots**: `default`, `helper`, `invalid-text`

