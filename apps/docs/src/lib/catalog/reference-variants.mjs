import { finalHamur } from './reference-hamur.mjs';
const studies = {
  reui: [
    ["carousel", "carousel", "Basic", "Vertical", "Multiple Items", "Responsive Basis", "Autoplay", "Centered Alignment", "Custom Spacing", "Image Overlays", "Thumbnail Strip", "Overlay Thumbnails", "Dots Navigation"],
    ["chart", "bar-chart", "Basic Bars", "Multi-Dataset Bars", "Diagonal Stripe Bars", "Dotted Bars", "Striped Solid Bars", "3D Gradient Bars", "Gradient Bars", "Isometric Bars", "Dotted Solid Bars", "Duotone Bars", "Animated Monochrome Bars", "Horizontal Bars", "Gradient Area", "Stacked Dashed Area", "Dotted Step Area", "Glowing Dot Area", "Forecast Line", "Crosshatch Area", "Donut Center Total", "Donut Center Stats", "Striped Pie", "Active Segment Donut", "Gradient Radar", "Glowing Stroke Radar", "Radial Scores"],
    ["stepper", "stepper", "Basic", "Completed State", "Loading State", "Controlled", "Labels Below", "Left Aligned Titles", "Icons & Badges", "Descriptions", "Inline Titles", "Title & Caption", "Bar With Titles", "Segmented Bar", "Vertical Descriptions", "Vertical", "Vertical Titles", "Delivery Stops", "Dotted Progress", "Stage Details", "Frame Icon Tiles", "Purchase Orders", "Security Checks", "Bottom Color Bars", "Top Color Bars", "Icon Tile Rows", "Phase Track", "Timestamped Checkpoints", "Transit Arrow", "Breadcrumb Steps", "Compact Inline", "Truck Route", "Chevron Icon Tiles", "Numbered Chevrons", "Filled Chevrons", "Outlined Chevrons", "Flat Chevrons", "Shipping Route", "Horizontal Step Cards", "Shipment Progress", "Vertical Step Cards", "Side Rail Icons", "Status List", "Vertical Status Bars", "Collapsible Sub-Steps", "Right-Aligned Sub-Steps"],
    ["tree", "directory-tree", "Basic", "Indent Lines", "Folder File Icons", "Plus Minus Toggles", "File Explorer", "Org Chart", "Permissions"],
    ["trace", "agent-trace", "Agent Steps", "Streaming Run", "Chat Turn", "Subagents", "Change Approval", "Cited Sources", "Support Copilot", "Install Summary", "CI Pipeline", "Request Spans", "Error Breadcrumbs", "Query Plan", "Data Pipeline", "Webhook Retries", "CSV Import", "Security Audit", "Review Findings", "Eval Results", "Access Decision", "Identity Review", "Domain Setup", "Transcode"],
    ["time-picker", "time-picker", "Inline Panel", "Popover", "Typable Input", "12-Hour Seconds", "Hour Only", "Opening Hours", "Unavailable Slots", "Start & End", "Time Zone", "Confirm Before Apply", "Localized", "Form Validation", "Date & Time"],
    ["sortable", "sortable-table", "File List", "Grid Layout", "Nested Layout", "Playlist", "Settings Priority", "Sidebar Navigation", "Image Gallery", "Persisted Order"],
    ["signature-pad", "signature-pad", "Pinned Actions", "Undo & Redo", "Form Validation", "Signing Workspace", "Export Formats", "Draw or Type", "Agreement Card", "In Dialog", "Stylus Mode", "Clause Initials", "Proof of Delivery", "File Upload"],
    ["sidebar", "sidebar", "Workspace Switcher", "Icon Rail", "Docs Navigation", "Inspector Panel", "Filter & Loading"],
    ["scroll-area", "sidebar", "Basic", "Horizontal", "Both Scrollbars", "Fade Edges", "Scrollbar Gutter"],
    ["questionnaire", "questionnaire", "Guided Setup", "Multi-Select", "Write-In Answer", "Segmented Progress", "Optional Skip", "Cross-Question Rule", "Conditional Branch"],
    ["phone-input", "phone-input", "Basic", "Small", "Large", "Disabled", "Preset Value", "Error State", "Default Country", "Read-Only"],
    ["marker", "badge", "Basic Variants", "Tool Call Log", "Run Status", "Phase Separators", "Changed Files", "Links & Action"],
    ["kanban", "kanban-board", "Placeholder Overlay", "Dynamic Overlay", "Frame Columns", "Stacked Frame", "Feature Roadmap", "Persisted Moves"],
    ["input-otp", "otp-input", "Basic", "Digits Only", "Multiple Separators", "Letters & Numbers", "PIN Code", "Verification Card"],
    ["icon-stack", "avatar", "Isometric", "Sizes", "Colors", "Badge Overlay", "Empty State", "Item Media"],
    ["hover-card", "preview-card", "Basic", "Positions", "Profile", "Icon", "Image & Text", "In Dialog", "Live Timestamp", "Release Notes"],
    ["gantt", "gantt-chart", "Rollout progress", "Dependent stages", "Single-day milestones", "Settings Menu", "Drag Reorder", "Quarter Roadmap", "Capacity Board", "Task Table", "Baseline Tracking", "Dependencies & Milestones", "Working Days"],
    ["filters", "filter-panel", "Full Filter Bar", "Nested Attributes", "Status Badges", "Avatars & Paging", "Date Editors", "Slider Editor", "Table Filtering", "Choice Controls", "Typed Inputs", "Popover Builder", "Inline Builder", "Controlled & Translated"],
    ["event-calendar", "calendar", "All Views", "Room Bookings", "Event Form Dialog", "Custom Event Chips", "Drag-to-Book"],
    ["emoji-picker", "emoji-picker", "Inline", "Chat Composer", "Message Reactions", "Page Icon", "Custom Team Emoji", "Shortcode Suggestions", "Workplace-Safe Set", "Localized Labels"],
    ["data-grid", "data-grid", "Pagination", "Cell Borders", "Dense Layout", "Borderless", "Striped Rows", "Auto Width", "Row Selection", "Expandable Rows", "Sub Table", "Column Icons", "Sortable Columns", "Movable Columns", "Draggable Columns", "Draggable Rows", "Column Resizing", "Pinnable Columns", "Sticky Header", "Column Controls", "Card Container", "Column Visibility", "Loading Skeleton", "CRUD Admin", "CRUD in Frame", "Totals Footer", "Summary Stats Footer", "Aggregate Footer", "Local Infinite Scroll", "Remote Infinite Scroll", "Row Pinning", "Tree Rows", "Spreadsheet Editing", "Column Virtualization", "Localized Labels", "Server-Side Pagination"],
    ["color-picker", "color-picker", "Inline Panel", "Popover", "Color Input", "Opacity", "Preset Swatches", "OKLCH Token", "Format Converter", "Hue Wheel", "Recent Colors", "Text & Highlight", "Channel Sliders", "Design Inspector", "Contrast Checker", "Brand Scale", "Form Validation"],
    ["rating", "rating", "Basic", "Decimal Value", "Show Value", "Editable", "Sizes", "Review Summary", "Half-Star Input", "Emoji Reactions", "Review Text"],
    ["navigation-menu", "navigation", "Basic", "Grid Layout", "With Icons", "Learn More Button"],
    ["menubar", "menu-bar", "Basic", "Submenus", "Checkbox & Radio", "Icons", "Formatting & Media"],
    ["context-menu", "context-menu", "Basic", "Icons", "Shortcuts", "Nested Submenus", "Labels & Separators", "Checkbox Items", "Radio Items", "Destructive Actions", "Alignment Sides", "Inside Dialog"],
    ["popover", "popover", "Basic", "Opening Sides", "Inline Form", "Alignment", "In Dialog", "Profile Card", "Feature Pitch", "Media Preview", "Relative Time", "Controls", "Step Tour"],
    ["sheet", "drawer", "Profile Editor", "No Close Button", "Any Side", "Scrollable Content"],
    ["drawer", "drawer", "Scrollable Content", "Right Side", "Left Side", "Top Side", "All Sides"],
    ["alert-dialog", "dialog", "Basic", "Small Size", "With Icon", "Small With Icon", "Destructive Delete", "Nested In Dialog", "Success Notice", "Account Deactivation", "Unsaved Changes", "E-Ticket Receipt", "System Update", "Billing Warning", "Logout Confirmation", "Security Audit"],
    ["dialog", "dialog", "Basic", "Scrollable Content", "Sticky Footer", "No Close Button", "Custom Close Button", "Full-Screen", "Destructive Confirmation", "Cookie Consent", "Keyboard Shortcuts", "Full Width Button"],
    ["calendar", "calendar", "Basic", "Range", "Disabled Dates", "Multiple Days", "Circular Days", "Circular Range", "Right Navigation", "Month Year Select", "Year Select", "Week Numbers", "Current Month Button", "Today Button", "Year View", "Time Slots", "Date Presets", "Range Presets", "Pricing", "Forward Presets", "Appointment", "Two Months", "Two Month Range", "Event List", "Localized", "Date Picker", "Date Range Picker", "Picker Year View", "Picker Time Slots", "Picker Presets", "Range Picker Presets", "Date Time Range"],
    ["date-selector", "date-picker", "Basic Inline", "Popover", "Dialog", "Language Menu"],
    ["cascader", "cascader", "Attribute Picker", "Multi-Select Cap", "Deep Search", "Footer Flyout", "Avatar Rows", "Path Formatting", "Embedded Panel", "Flat Data", "Controlled State", "Translated Labels", "Two-Line Rows", "Native Form Field", "Columns Mode", "Tree Mode", "Async Loading", "Virtualized List", "Removable Chips", "Tree Multi-Select", "Color Dots", "Inherited Colors", "Global Search"],
    ["autocomplete", "combo-box", "Basic", "Disabled", "Auto Highlight", "Labeled", "Clear Button", "Trigger Button", "Clear & Trigger", "Groups & Labels", "Search Results", "Small", "Large", "Form Integration"],
    ["combobox", "combo-box", "Basic", "Disabled", "Invalid", "Clear Button", "Auto-Highlight", "Grouped Options", "Group Separators", "Large List", "Icon Addon", "Country Picker", "In Form", "Multi-Select", "Disabled Multi-Select", "Invalid Multi-Select", "Non-Removable Chips", "Custom Items", "In Dialog", "Custom Trigger Icon", "User Tags", "Invisible Tags", "Status Change", "Priority Change", "Lead Selection", "Member Selection", "Date Selection", "Label Selection", "Team Selection", "Assignee Selection"],
    ["select", "select", "Basic", "Icons", "Grouped Labels", "Large List", "Small Trigger", "Plan Picker", "Disabled Item", "Field With Label", "Invalid", "Disabled", "In Dialog", "Multiple Selection", "Inline With Input", "With Button", "Item Aligned", "Access Levels", "Status Bullets", "User Avatars", "Status Badges", "Left Indicator", "Clear Button", "Custom Chevrons", "Overlapping Dots", "Grouped Separators", "Country Flags", "Status Filter", "Option Descriptions", "Timezone Offsets", "Team Assignment", "Priority Badges", "Font Preview", "Category Icons", "Size Scale"],
    ["sonner", "toast", "Basic", "With Description", "Positions", "Variant Icons", "Durations", "Action Button", "Promise", "Action & Cancel", "Rich Content", "Upload Progress", "Status Alert", "Accent Border", "Invert Success", "Invert Error", "Invert Info", "Invert Warning", "Invert Avatar Group", "Close Top Right", "Custom Icon", "Integration", "Updatable"],
    ["message-scroller", "message-scroller", "Jump to Latest", "Streaming Reply", "Anchored Turn", "Opening Position", "Load Earlier", "Thread Navigator"],
    ["message", "message", "Two-Sided Chat", "Avatars", "Sender & Status", "Reply Actions", "Shared Files", "Consecutive Messages", "Streaming Reply"],
    ["bubble", "message", "Sender Alignment", "All Variants", "Grouped Messages", "Reactions", "Show More", "Quick Replies", "Formatted Answer"],
    ["file-upload", "file-upload", "Basic", "Avatar", "Drag & Drop", "Gallery", "Progress List", "Table", "Product Images", "Sortable Images", "Preview Cards", "Cover Image"],
    ["file-type", "attachment-list", "Common Formats", "Variants", "Sizes", "Family Glyphs", "All Formats", "File Browser", "Attachment List", "Upload Queue", "Resolve From Name", "Custom Labels", "Custom Colors", "Format Picker", "Locked & Starred", "Restyled Labels", "Dotfiles & Build Names"],
    ["item", "action-list-item", "Variants", "Icon & Actions", "User Follow", "Navigation Links", "Status Badges", "File Rows", "Keyboard Shortcuts", "Small Count Badges", "Team Roles", "Header & Footer", "Integrations", "Activity Feed"],
    ["frame", "section-frame", "Basic", "Separated Panels", "Stacked Panels", "Stacked Dense", "Collapsible Panels", "Ghost Variant", "Dense Layout", "Stacked Rows", "Extra Small Spacing", "Small Spacing", "Default Spacing", "Large Spacing", "Small Radius", "Medium Radius", "Large Radius", "Default Radius", "Extra Large Radius", "Content-Only Panels", "Stacked Content-Only"],
    ["code-block", "code-block", "Basic", "Pinned Copy", "Streaming Agent", "AI Chat", "Diff Summary", "Transformer Diff", "Highlights", "Focus Walkthrough", "Terminal Output", "Long File", "Diagnostics & Actions", "Line Selection", "Search In File", "File Tabs", "Pre-Highlighted Lines", "Before & After", "Soft Wrap", "Unified Patch", "Design Token Theme", "Always Dark", "Dark Terminal", "Accept & Reject", "Code Folding", "Fix With AI", "Reference Lines", "External Scroll", "ANSI Terminal"],
    ["table", "table", "Basic", "With Footer", "Status Badges", "Actions Column", "Interactive Rows", "Team Members", "Orders", "Projects", "Activity Log", "Subscriptions", "Inventory", "API Keys", "File Manager", "Issues", "Leaderboard", "Employee Profile", "Server Config"],
    ["tabs", "tabs", "Basic", "Line Variant", "Vertical", "Vertical Line", "Icons", "Full Width Icons", "Badge Counts", "Side List Icons", "Segmented Control"],
    ["pagination", "pagination", "Basic", "No Labels", "Hover Border", "Circle Buttons", "Compact Go-To", "In Card", "Arrow Links", "Centered Page Info", "Left Page Info", "Trailing Ellipsis", "Outline Strip", "Rows Per Page", "Page Select", "Full Width Go-To", "Info & Per-Page"],
    ["textarea", "textarea", "Basic", "Invalid", "With Label", "With Description", "Disabled", "Auto-Resize Counter"],
    ["slider", "slider", "Basic", "Disabled", "Multiple Thumbs", "Vertical", "Controlled Value", "Range", "Number Input", "Color Temperature", "Reference Labels", "Tick Marks", "Value Tooltip", "Emoji Rating"],
    ["native-select", "select", "Basic", "Grouped Options", "Small", "Field With Label", "Disabled", "Invalid"],
    ["field", "form-field", "Input Groups", "Input & Textarea", "Select Controls", "Radio & Checkboxes", "Slider & Switch", "OTP Input", "Settings Form", "Permissions", "Responsive Layout", "Notification Preferences", "Validation Errors"],
    ["timeline", "timeline", "Basic", "Roadmap", "Order Status", "Git Activity", "Milestones", "Pipeline Steps", "Roadmap Items", "Horizontal", "Leading Labels", "Deployment Log", "Avatar Activity", "Compact Milestones"],
    ["tooltip", "tooltip", "Basic", "Placements", "Icon Trigger", "Keyboard Shortcut", "Bell With Count", "Status Badges", "Verified Domain", "Toolbar Actions", "Warning", "Upgrade Prompt", "Avatar Role Badge", "Disabled Button", "Online Status", "File Info", "Label Badges", "Unread Bell"],
    ["switch", "switch", "Basic", "With Description", "Disabled", "Sizes", "Switch Group", "Card Separators", "Card With Icons", "In Frame", "Tooltip Info", "With Badges", "Colored", "Destructive Confirm", "Compact Table", "Card Grid"],
    ["radio-group", "radio", "Basic", "Disabled", "Descriptions", "Invalid", "Colored", "Legend & Description", "Descriptive Cards", "Card Separators", "Card Icons", "In Frame", "Grid Layout", "Avatar Cards", "Payment Methods", "Tooltip Info", "Badges", "Inline Horizontal", "Pricing Tiers"],
    ["checkbox", "checkbox", "Basic", "Disabled", "Invalid", "Indeterminate", "Label & Description", "Colored", "Circle To-Do", "Basic Group", "Setting Card", "Frame Group", "Card Rows", "Icon Card Rows", "Corner Check Tiles", "Module Tiles", "Avatar Card", "Nested Permissions", "Payment Method", "Help Icon Tooltip", "Badge Group", "Right Side Tooltip", "Inline Group", "Uppercase Badges"],
    ["input", "input", "Basic", "With Label", "With Description", "Disabled", "Error Message", "Character Counter", "Password", "Phone", "URL", "Number", "Date", "File", "Required Indicator", "Time", "Contact Form", "Label Tooltip", "Label Badge", "Optional Badge", "Link & Toggle", "Horizontal", "Multiple Errors", "Strength Hint", "Strength Meter", "Pulsed Background", "Custom Focus Ring", "Subtle Background", "Bottom Border", "Color", "Range", "Pill Shape", "Borderless"],
    ["empty", "empty-state", "Basic", "No Results", "Search Input", "Add Button", "Documents", "Dashed Upload", "Inbox", "Team Members", "No Notifications", "Analytics", "Bookmarks", "Tasks", "Automations", "Comments Board", "Stacked Products", "Search File Cards", "Chat Bubbles", "Credit Card", "Connected Nodes", "Events Calendar"],
    ["card", "card", "Basic", "Bordered Header", "Border Separation", "Header & Footer", "Link Action", "Dropdown Menu", "Inset Image", "Image Hover Zoom", "Full Image", "Image Shadow Fade", "Stacked Depth", "Login Form", "Billing Usage", "Deployment Status", "Stat Trend", "Badge & Actions", "Icon & Link", "Label & Link"],
    ["breadcrumb", "bread-crumbs", "Basic", "Dropdown Menu", "Router Link", "Slash Separator", "Item Icons", "Static Ellipsis", "Avatars", "Double Chevron", "In Card", "Pill In Frame", "Count Badge", "Home Icon Button", "Bar Separator", "Button Style", "Project & Document"],
    ["avatar", "avatar", "Basic", "Fallbacks", "Sizes", "Border Radius", "Custom Sizes", "Status Dots", "Badge Icons", "Round Badge Corners", "Square Badge Corners", "Avatar Group", "Group With Count", "Plus Chip Group", "Border Rings", "Soft Fallbacks", "Solid Fallbacks", "User Details", "Grayscale", "Group Presence", "Outline Button", "Social Proof Pill", "Compact Social Proof", "Lift Tooltips", "Hover Fan", "Fan With Tooltips", "Bordered Count Pill", "Pill Outline Button", "Pill Primary Button", "Empty State", "Group Add Button", "Loading State", "Custom Badge", "Pulsing Ring", "Gradient Ring", "Multiple Badges", "Dropdown Menu"],
    ["command", "command-palette", "Basic", "Shortcuts", "Groups", "Many Groups", "File Search", "User Search", "Action Palette", "Recent & Favorites"],
    ["input-group", "input-group", "Basic", "Disabled", "Invalid", "Prefix Icon", "Suffix Icon", "Prefix Suffix Icons", "Prefix Text", "Suffix Text", "Prefix Suffix Text", "Action Button", "Icon Button", "Dropdown Select", "Keyboard Shortcut", "Tooltip Action", "Loading Spinner", "Block-Start Addon", "Character Limit", "AI Chat Toolbar", "AI Chat Attachments", "Label Usage", "Multiple End Actions", "Popover Trigger", "Sparkles Shortcut", "Success Indicator", "Results Count", "Textarea Actions", "Button Group", "Three Dot Menu", "Pill Category", "Inline Addons", "Inline Block-End", "Member Row", "Project Save", "Pill AI Prompt", "Password Toggle", "API Request", "Order Search", "Company Search", "Contact Search", "Share Link"],
    ["button-group", "button-group", "Two Buttons", "Button & Input", "Buttons & Badge", "Dropdown Menu", "Team Activity", "Icon Actions", "Status Indicator", "Like Counter", "Nested Groups", "Basic Pagination", "Split Pagination", "Text Alignment", "Vertical Orientation", "Vertical Tool Palette", "Star With Dropdown", "Search Filter Clear", "Conversation Menu", "Git Split Button", "Search With Menu", "Search With Button", "File Name Menu", "Disabled Button", "Separated Buttons", "Dashboard Views", "Rating Scale", "User Selection", "Status Select", "Volume Control", "Follower Count", "Active Count", "Share Caption", "Sort & View", "Select Controls", "Segmented Control", "Numbered Pagination", "View Switcher", "Zoom Controls", "Media Controls", "Split Button", "Vertical List", "Model Selector", "Order Type", "Buy Sell Hold", "Pipeline Stage", "Environment Switcher", "Time Interval", "Review Actions", "Export Toolbar", "Vertical Nav", "Filter Sort More", "Create Menu", "Dashboard Actions", "Publish Controls", "Service Selectors", "Payout Release", "File Attachment", "Agent Mode"],
    ["dropdown-menu", "menu", "Basic", "Opening Positions", "Icons", "Keyboard Shortcuts", "Nested Submenus", "Checkboxes", "Radio Groups", "All Item Types", "User Profile", "Workspace Switcher", "Notification Feed", "Record Actions", "Share & Export", "Theme & Status", "User & Create", "Quick Actions", "Notification Items", "AI Model Selector"],
    ["button", "button", "Default", "Secondary", "Outline", "Ghost", "Destructive", "Link", "Extra Small", "Small", "Large", "Disabled", "Icon Button", "Icon Right", "Loading State", "Icon Left", "Invalid State", "Secondary Icon Left", "Secondary Icon Right", "Outline Icon Left", "Outline Icon Right", "Ghost Icon Left", "Ghost Icon Right", "Destructive Icon Left", "Destructive Icon Right", "Extra Small Icon", "Small Icon", "Large Icon", "Next Link", "Link Icon Left", "Link Icon Right", "Large Icon Left", "Large Icon Right", "Outline Invalid", "Ghost Invalid", "Email Login", "More Less Toggle", "Outline Social Icons", "Like Count", "Star Count", "Unread Badge", "Shortcut Keys", "Copy Feedback", "Icon Copy", "Hamburger Toggle", "Async Action", "Inline Count", "Status Dot", "Status Badge", "Notification Badge", "Go Back", "Animated Go Back", "Expanding Button", "Title & Description", "Sliding Arrow", "Shortcut Tooltip", "Avatar", "Outline Avatar", "Small Avatar", "Small Outline Avatar", "Social Login Stack", "Colored Social Icons", "Theme Toggle"],
    ["toggle-group", "button-group", "Basic", "Outline", "Sizes", "Custom Spacing", "Filter Control", "Vertical", "Text Alignment", "View Mode", "Vertical Settings", "Color Theme", "Font Size", "Time Range", "Notification Channels", "Layout Columns", "Sort Direction", "Pricing Tier"],
    ["scrollspy", "scroll-spy", "Vertical Nav", "Horizontal Nav"],
    ["attachment", "attachment-list", "Assistant Reply", "Composer Tray", "Image Strip", "Three Sizes", "Upload Queue", "File Picker"],
    ["collapsible", "accordion", "Basic", "Checkbox Settings", "Animated Card", "Bottom Trigger", "Form Fields", "In Frame", "Nested List", "User Profile", "Multi-Level Menu", "File Tree"],
    ["toggle", "button", "Basic", "Outline", "Text Sizes", "Button Comparison", "Disabled Text", "Icon & Label", "Count Badge", "Icon Sizes", "Icon Swap", "Label Swap", "Reactions", "Tooltip", "Disabled Icons", "Mute Button"],
    ["label", "label", "Basic", "Checkbox", "Textarea", "Disabled", "Required", "Optional", "Tooltip Info", "Badge", "Character Counter", "Helper Text", "Error State", "Inline Edit", "Status Dot"],
    ["spinner", "spinner", "Basic", "In Buttons", "In Badges", "In Input Group", "In Empty State", "Pending Buttons", "Overlay With Caption", "Full Page", "Inline Text", "Loading Dots", "Card Overlay", "Color Variants"],
    ["skeleton", "skeleton", "Avatar Info", "Card", "Text Paragraphs", "Form", "Data Table", "Stats Row", "List With Actions", "Card Grid", "Profile Page", "Chat Messages"],
    ["separator", "separator", "Horizontal", "Vertical", "Grouped Menu Items", "List Rows", "Centered Label", "Order Summary"],
    ["badge", "badge", "Default", "Secondary", "Destructive", "Success", "Info", "Warning", "Outline", "Primary Outline", "Destructive Outline", "Info Outline", "Success Outline", "Warning Outline", "Primary Light", "Destructive Light", "Success Light", "Info Light", "Warning Light", "Sizes", "Full Radius", "With Icon", "Dismiss Button", "Status Dot", "As Link", "With Avatar", "With Flag"],
    ["resizable", "resizable-pane", "Vertical split", "Horizontal split", "Mixed Directions", "Nested Grips", "Animated Pill", "Spring Pill", "Capsule Expansion", "Nested Pills", "Three Panels", "Size Tracking"],
    ["aspect-ratio", "aspect-ratio", "Widescreen", "Standard", "Square", "Ultrawide", "Tall Portrait", "Classic Photo", "Social Portrait", "Monitor"],
    ["accordion", "accordion", "Single Expand", "Plus Minus Icons", "Bordered Rounded", "In Card", "Disabled Items", "Icons & Badges", "In Frame", "Nested", "User List", "Rotating Arrow", "Setup Steps"],
    ["alert", "alert", "Title & Description", "Leading Icon", "Icon & Actions", "Payment Failure", "Info Variant", "Success Variant", "Warning Variant", "Error Variant", "Invert Variant", "Title & Actions", "Description & Actions", "Frame Reset Borders", "Stacked in Frame", "Frame With Actions", "Pro Upsell", "Urgent Billing", "Service Status", "Feature Discovery", "Direct Message", "Comment Mention"],
    ["icon-tile", "icon-tile", "Service glyph", "Command prompt", "Service legend", "Default", "Elevated", "Framed", "All Variants", "Sizes", "Circular", "Custom Sizing", "Color Tones", "Text Content", "List Row", "Feature Card", "Empty State", "Interactive", "Status Overlay", "Soft Tones", "Solid Tones", "Brand Colors"],
    ['number-field','number-input','Default size','Small size','Large size','Buttons at inline end','Stacked spinner buttons','Form validation','Fractional measurement','Read-only allocation'],
    ["progress", "progress", "Percentage complete", "Unknown completion", "Counted items", "Basic", "Small", "Large", "Status Messages", "File Uploads", "With Slider", "Multi-Step", "Custom Colors"],
    ['kbd','key-chord','Basic keys','Grouped keys','Keys with icons','Key in input','Shortcut in tooltip','Shortcut list','Ordered sequence'],
  ],
  hamur: [
    ['button','button','Default'],
    ["attachment", "attachment-list", "Default"],
    ["collapsible", "accordion", "Default"],
    ["toggle", "button", "Default"],
    ["label", "label", "Default"],
    ["spinner", "spinner", "Default"],
    ["skeleton", "skeleton", "Default"],
    ["separator", "separator", "Default"],
    ["badge", "badge", "Default"],
    ["resizable", "resizable-pane", "Default"],
    ["aspect-ratio", "aspect-ratio", "Default"],
    ["accordion", "accordion", "Default"],
    ["alert", "alert", "Default"],
    ["progress", "progress", "Default"],
    ['grid-list','grid-list','Browse artifacts','Select one artifact','Select multiple artifacts'],
    ['color-swatch-picker','palette-field','Preselected accent','Required explicit choice','Unavailable color'],
    ['date-time-field','period-field','Local timestamp','Maintenance window','Second-level precision'],
    ['meter-group','meter-group','Resource utilization','Capacity in units','Sparse group'],
    ['rating-display','rating-display','Fractional score','Ten-point scale','Measured zero'],
    ['time-field','period-field','Shift start','Quiet-hours range','Quarter-hour steps'],
  ],
};
export const reuiPin = '067aa0dc7f8bbfec1cd76fc5ad31f842be5f569a';
const matchedHamur = { button:'ex-button', toggle:'ex-toggle', collapsible:'ex-collapsible', attachment:'ex-attachment', skeleton:'ex-skeleton', spinner:'ex-spinner', label:'ex-label', badge:'ex-badge', separator:'ex-separator', 'aspect-ratio':'ex-aspect-ratio', resizable:'ex-resizable', accordion:'ex-accordion', alert:'ex-alert', progress:'ex-progress', 'color-swatch-picker': 'ex-color-swatch-picker', 'rating-display': 'ex-rating-display' };

const existingFamilies = Object.entries(studies).flatMap(([source, rows]) =>
  rows.map(([family, registry, ...titles]) => ({
    source, family, registry: '/r/' + registry + '.json',
    sourceUrl: (source === 'reui' ? 'https://reui.io/components/' : 'https://hamur.dev/ui/components/') + family,
    variants: titles.map((title, index) => {
      const reuiNumber = ['number-field','kbd'].includes(family) && index < 6 ? index + 1
        : ['accordion','alert','aspect-ratio','resizable','badge','separator','skeleton','spinner','label','toggle','collapsible','attachment','scrollspy','toggle-group','button','dropdown-menu','button-group','input-group','command','avatar','breadcrumb','card','empty','input','checkbox','radio-group','switch','tooltip','timeline','field','native-select','slider','textarea','pagination','tabs','table','code-block','frame','item','file-type','file-upload','bubble','message','message-scroller','sonner','select','combobox','autocomplete','cascader','date-selector','calendar','dialog','alert-dialog','drawer','sheet','popover','context-menu','menubar','navigation-menu','rating','color-picker','data-grid','emoji-picker','event-calendar','filters','hover-card','icon-stack','input-otp','kanban','marker','phone-input','questionnaire','scroll-area','sidebar','signature-pad','sortable','time-picker','trace','tree','stepper','chart','carousel'].includes(family) ? index + 1
        : ['progress','icon-tile','gantt'].includes(family) && index >= 3 ? index - 2 : 0;
      const upstreamId = source === 'reui' && reuiNumber ? 'c-' + family + '-' + reuiNumber
        : source === 'hamur' && index === 0 ? matchedHamur[family] : undefined;
      const upstreamUrl = upstreamId==='c-gantt-8' ? 'https://reui.io/components/gantt' : !upstreamId ? undefined : source === 'reui'
        ? 'https://github.com/keenthemes/reui/blob/' + reuiPin + '/registry-reui/bases/base/components/' + family + '/' + upstreamId + '.tsx'
        : 'https://hamur.dev/ui/components/' + family + '#' + upstreamId;
      const supportingRegistry =
        ['field','native-select','slider','textarea'].includes(family) ? ['input']
        : ['pagination','tabs','code-block','sonner','item','file-upload','bubble','message','message-scroller'].includes(family) ? ['button']
        : ['avatar','breadcrumb','card','empty','input','tooltip'].includes(family) ? ['button']
        : family==='command' ? (index===5?['avatar','button']:['button'])
        : family==='dropdown-menu' ? ['button']
        : family==='input-group'||family==='button-group' ? ['button','input','menu']
        : family==='button' && source==='reui' && [12,43].includes(index) ? ['spinner']
        : family==='button' && source==='reui' && index>=54&&index<=57 ? ['avatar']
        : family==='button' && source==='reui' && index===46 ? ['badge']
        : family==='toggle-group' ? (index===15 ? ['button','badge'] : ['button'])
        : family==='attachment' ? (source==='hamur' ? ['button','progress'] : index===5 ? ['file-upload'] : index===4 ? ['button','progress'] : index===2 ? ['aspect-ratio'] : index===1 ? ['button','textarea'] : [])
        : family==='icon-tile'&&index===15 ? ['button'] : family==='icon-tile'&&index===16 ? ['badge']
        : family==='collapsible'&&source==='reui' ? (index===1 ? ['label'] : index===4 ? ['input','input-group'] : index===7 ? ['avatar'] : [0,3].includes(index) ? ['separator'] : [])
        : family==='toggle'&&source==='reui' ? ([6,10].includes(index) ? ['badge'] : index===11 ? ['tooltip'] : [])
        : family==='spinner'&&source==='reui' 
        ? ([1,5].includes(index)?['button']:index===2?['badge']:index===3?['input','input-group']:[])
        : family==='label'&&source==='reui'
        ? ([2,8].includes(index)?['textarea']:index===1?[]:index===6?['input','tooltip']:index===7?['input','badge']:index===11?['input','button']:['input'])
        : family==='badge'&&source==='reui'&&index===23?['avatar','button']
        : family==='badge'&&source==='reui'&&index===20?['button']
        : family==='separator'&&source==='reui'&&index===2?['button']
        : family === 'accordion' && source==='reui'
        ? (index===10 ? ['badge','qr-code','button'] : index===8 ? ['avatar','badge'] : index===6 ? ['badge'] : index===5 ? ['badge'] : [])
        : family === 'alert' && source==='reui' ? (index===18||index===19 ? ['avatar','badge','button'] : [14,15].includes(index) ? ['badge','button'] : [2,3,4,9,10,13,16,17].includes(index) ? ['button'] : [])
        : family==='progress' ? (source==='hamur'||[6,10].includes(index) ? ['button'] : index===8 ? ['slider'] : index===9 ? ['stepper'] : [])
        : family === 'kbd' && index === 3 ? ['input','input-group'] : family === 'kbd' && index === 4 ? ['tooltip','button'] : [];
      const note = source === 'reui' && family === 'button' && index === 9
        ? 'The upstream catalog labels this example Disabled, but the pinned Base and Radix sources omit the disabled attribute. The quesTUI specimen implements the published label.'
        : undefined;
      return { title, index, note, id: [source, family, index + 1].join('-'), upstreamId, upstreamUrl, supportingRegistry, finalHamur: false };
    }),
  }))
);

export const families = [...existingFamilies];
for (const row of finalHamur) {
  let group = families.find(f => f.source === 'hamur' && f.family === row.family);
  if (!group) {
    group = { source: 'hamur', family: row.family, registry: '/r/' + row.registry + '.json', sourceUrl: row.sourceUrl, variants: [] };
    families.push(group);
  }
  for (const entry of row.examples) {
    const index = group.variants.length;
    group.variants.push({ title: entry.title, index, id: 'hamur-' + row.family + '-' + (index + 1), upstreamId: entry.id,
      upstreamUrl: row.sourceUrl + '#' + entry.id, note: entry.referenceNote, supportingRegistry: [] , finalHamur: true });
  }
}
