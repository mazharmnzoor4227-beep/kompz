/**
 * Search titles and meta descriptions for every component page, keyed by
 * registry slug. Titles lead with the phrase people search for and stay short
 * enough to survive the " · Kompz" suffix; descriptions name what the page
 * actually ships. `scripts/check-registry.ts` fails when a component has no
 * entry or a field runs past the limits below.
 */
export type ComponentSeo = {
  title: string;
  description: string;
};

export const SEO_TITLE_MAX = 60;
export const SEO_DESCRIPTION_MAX = 165;

export const componentSeo: Record<string, ComponentSeo> = {
  "komp-prompt-composer": {
    title: "React Prompt Composer, Kompz Original",
    description: "Free Kompz Original React Prompt Composer. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-run-timeline": {
    title: "React Run Timeline, Kompz Original",
    description: "Free Kompz Original React Run Timeline. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-model-picker": {
    title: "React Model Picker, Kompz Original",
    description: "Free Kompz Original React Model Picker. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-handoff-card": {
    title: "React Handoff Card, Kompz Original",
    description: "Free Kompz Original React Handoff Card. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-pricing-toggle": {
    title: "React Pricing Toggle, Kompz Original",
    description: "Free Kompz Original React Pricing Toggle. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-feature-bento": {
    title: "React Feature Bento, Kompz Original",
    description: "Free Kompz Original React Feature Bento. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-waitlist-form": {
    title: "React Waitlist Form, Kompz Original",
    description: "Free Kompz Original React Waitlist Form. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-spotlight-search": {
    title: "React Spotlight Search, Kompz Original",
    description: "Free Kompz Original React Spotlight Search. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-segmented": {
    title: "React Segmented Control, Kompz Original",
    description: "Free Kompz Original React Segmented Control. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-heart-burst": {
    title: "React Heart Burst, Kompz Original",
    description: "Free Kompz Original React Heart Burst. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-hero-aurora": {
    title: "React Aurora Hero, Kompz Original",
    description: "Free Kompz Original React Aurora Hero. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "komp-hero-stats": {
    title: "React Stats Hero, Kompz Original",
    description: "Free Kompz Original React Stats Hero. Live preview, Customize panel, copy-paste source and shadcn install.",
  },
  "evil-area-chart": {
    title: "React Area Chart Component, Free Source",
    description: "Free React Area Chart copied exactly from EvilCharts (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "evil-radar-chart": {
    title: "React Radar Chart Component, Free Source",
    description: "Free React Radar Chart copied exactly from EvilCharts (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "evil-heatmap-chart": {
    title: "React Heatmap Chart Component, Free Source",
    description: "Free React Heatmap Chart copied exactly from EvilCharts (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "evil-radial-chart": {
    title: "React Radial Chart Component, Free Source",
    description: "Free React Radial Chart copied exactly from EvilCharts (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-waffle-chart": {
    title: "React Waffle Chart Component, Free Source",
    description: "Free React Waffle Chart component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-ridgeline": {
    title: "React Ridgeline Component, Free Source",
    description: "Free React Ridgeline component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-brush-chart": {
    title: "React Brush Chart Component, Free Source",
    description: "Free React Brush Chart component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-streamgraph": {
    title: "React Streamgraph Component, Free Source",
    description: "Free React Streamgraph component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-slope-chart": {
    title: "React Slope Chart Component, Free Source",
    description: "Free React Slope Chart component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-signature-pad": {
    title: "React Signature Pad Component, Free Source",
    description: "Free React Signature Pad component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-expanding-search": {
    title: "React Expanding Search Component, Free Source",
    description: "Free React Expanding Search component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-countdown": {
    title: "React Countdown Component, Free Source",
    description: "Free React Countdown component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-slot-text": {
    title: "React Slot Text Component, Free Source",
    description: "Free React Slot Text component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-ruler-slider": {
    title: "React Ruler Slider Component, Free Source",
    description: "Free React Ruler Slider component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-json-viewer": {
    title: "React JSON Viewer Component, Free Source",
    description: "Free React JSON Viewer component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-text-shimmer": {
    title: "React Text Shimmer Component, Free Source",
    description: "Free React Text Shimmer component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-in-view-title": {
    title: "React In View Title Component, Free Source",
    description: "Free React In View Title component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-reorderable-list": {
    title: "React Reorderable List Component, Free Source",
    description: "Free React Reorderable List component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-billing-toggle": {
    title: "React Billing Toggle Component, Free Source",
    description: "Free React Billing Toggle component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-icon-morph": {
    title: "React Icon Morph Component, Free Source",
    description: "Free React Icon Morph component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-swipe-actions": {
    title: "React Swipe Actions Component, Free Source",
    description: "Free React Swipe Actions component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-confirm-morph": {
    title: "React Confirm Morph Component, Free Source",
    description: "Free React Confirm Morph component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-usage-meter": {
    title: "React Usage Meter Component, Free Source",
    description: "Free React Usage Meter component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-metric-card": {
    title: "React Metric Card Component, Free Source",
    description: "Free React Metric Card component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-onboarding-checklist": {
    title: "React Onboarding Checklist Component, Free Source",
    description: "Free React Onboarding Checklist component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-comparison-table": {
    title: "React Comparison Table Component, Free Source",
    description: "Free React Comparison Table component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-generate": {
    title: "React Generate Component, Free Source",
    description: "Free React Generate component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-ascii-wake": {
    title: "React ASCII Wake Component, Free Source",
    description: "Free React ASCII Wake component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-slide-confirm": {
    title: "React Slide Confirm Component, Free Source",
    description: "Free React Slide Confirm component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-stacked-bars": {
    title: "React Stacked Bars Component, Free Source",
    description: "Free React Stacked Bars component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-heat-word": {
    title: "React Heat Word Component, Free Source",
    description: "Free React Heat Word component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-step-player": {
    title: "React Step Player Component, Free Source",
    description: "Free React Step Player component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-time-scrubber": {
    title: "React Time Scrubber Component, Free Source",
    description: "Free React Time Scrubber component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-todo-tower": {
    title: "React Todo Tower Component, Free Source",
    description: "Free React Todo Tower component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-magnet-select": {
    title: "React Magnet Select Component, Free Source",
    description: "Free React Magnet Select component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-action-node": {
    title: "React Action Node Component, Free Source",
    description: "Free React Action Node component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-asset-swap": {
    title: "React Asset Swap Component, Free Source",
    description: "Free React Asset Swap component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-card-swap": {
    title: "React Card Swap Component, Free Source",
    description: "Free React Card Swap component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-budget-donut": {
    title: "React Budget Donut Component, Free Source",
    description: "Free React Budget Donut component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "bencho-image-accordion": {
    title: "React Image Accordion Component, Free Source",
    description: "Free React Image Accordion component copied exactly from bencho.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "date-picker": {
    title: "React Date Picker Component, Free Source",
    description: "Free React date picker component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "filter-menu": {
    title: "React Filter Menu Component, Free Source",
    description: "Free React filter menu component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "form-field": {
    title: "React Form Field Component, Free Source",
    description: "Free React form field component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "hover-card": {
    title: "React Hover Card Component, Free Source",
    description: "Free React hover card component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "kbd": {
    title: "React Kbd Component, Free Source",
    description: "Free React kbd component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "profile-menu": {
    title: "React Profile Menu Component, Free Source",
    description: "Free React profile menu component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "resizable": {
    title: "React Resizable Component, Free Source",
    description: "Free React resizable component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "scroll-area": {
    title: "React Scroll Area Component, Free Source",
    description: "Free React scroll area component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "separator": {
    title: "React Separator Component, Free Source",
    description: "Free React separator component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "text-area": {
    title: "React Text Area Component, Free Source",
    description: "Free React text area component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "time-picker": {
    title: "React Time Picker Component, Free Source",
    description: "Free React time picker component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "tips-panel": {
    title: "React Tips Panel Component, Free Source",
    description: "Free React tips panel component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "cover-flow": {
    title: "React Cover Flow Component, Free Source",
    description: "Free React cover flow component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "empty-calendar": {
    title: "React Empty Calendar Component, Free Source",
    description: "Free React empty calendar component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "frost-cloud": {
    title: "React Frost Cloud Component, Free Source",
    description: "Free React frost cloud component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "glow-cloud": {
    title: "React Glow Cloud Component, Free Source",
    description: "Free React glow cloud component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "integration-beam": {
    title: "React Integration Beam Component, Free Source",
    description: "Free React integration beam component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "integration-grid": {
    title: "React Integration Grid Component, Free Source",
    description: "Free React integration grid component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "layer-stack": {
    title: "React Layer Stack Component, Free Source",
    description: "Free React layer stack component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "logo-cluster": {
    title: "React Logo Cluster Component, Free Source",
    description: "Free React logo cluster component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "region-dach": {
    title: "React Region Map Component, Free Source",
    description: "Free React region map component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "side-folder": {
    title: "React Side Folder Component, Free Source",
    description: "Free React side folder component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "tab-overload": {
    title: "React Tab Overload Component, Free Source",
    description: "Free React tab overload component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "agent-team": {
    title: "React Agent Team Component, Free Source",
    description: "Free React agent team component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "enrichment-orbit": {
    title: "React Enrichment Orbit Component, Free Source",
    description: "Free React enrichment orbit component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "ghosted-chat": {
    title: "React Ghosted Chat Component, Free Source",
    description: "Free React ghosted chat component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "lead-sourcing": {
    title: "React Lead Sourcing Component, Free Source",
    description: "Free React lead sourcing component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "model-orbit": {
    title: "React Model Orbit Component, Free Source",
    description: "Free React model orbit component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "model-wheel": {
    title: "React Model Wheel Component, Free Source",
    description: "Free React model wheel component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "team-invite": {
    title: "React Team Invite Component, Free Source",
    description: "Free React team invite component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "skeleton": {
    title: "React Skeleton Component, Free Source",
    description: "Free React skeleton component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "empty-state": {
    title: "React Empty State Component, Free Source",
    description: "Free React empty state component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "affect-text-reveal": {
    title: "React Text Reveal Component, Free Source",
    description: "Free React text reveal component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "shimmer-loader": {
    title: "React Shimmer Loader Component, Free Source",
    description: "Free React shimmer loader component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "affect-number-ticker": {
    title: "React Number Ticker Component, Free Source",
    description: "Free React number ticker component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "grid-background": {
    title: "React Grid Background Component, Free Source",
    description: "Free React grid background component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "message-actions": {
    title: "React Message Actions Component, Free Source",
    description: "Free React message actions component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "progress-tracker": {
    title: "React Progress Tracker Component, Free Source",
    description: "Free React progress tracker component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "smart-recommendation": {
    title: "React Smart Recommendation Component, Free Source",
    description: "Free React smart recommendation component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "email-draft": {
    title: "React Email Draft Component, Free Source",
    description: "Free React email draft component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "change-summary": {
    title: "React Change Summary Component, Free Source",
    description: "Free React change summary component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "comment-thread": {
    title: "React Comment Thread Component, Free Source",
    description: "Free React comment thread component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "designbookmark-bottom-bar": {
    title: "React Bottom Bar Component, Free Source",
    description: "Free bottom bar component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-checkbox-list": {
    title: "React Checkbox List Component, Free Source",
    description: "Free checkbox list component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-command-button": {
    title: "React Command Button Component, Free Source",
    description: "Free command button component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-copy-button": {
    title: "React Copy Button Component, Free Source",
    description: "Free copy button component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-dynamic-menu": {
    title: "React Dynamic Menu Component, Free Source",
    description: "Free dynamic menu component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-expand-card": {
    title: "React Expand Card Component, Free Source",
    description: "Free expand card component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-fan-cards": {
    title: "React Fan Cards Component, Free Source",
    description: "Free fan cards component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-follow-avatar": {
    title: "React Follow Component, Free Source",
    description: "Free follow component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-ghost-suggestion": {
    title: "React Ghost Suggestion Component, Free Source",
    description: "Free ghost suggestion component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-goo-menu": {
    title: "React Goo Menu Component, Free Source",
    description: "Free goo menu component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-goo-morph": {
    title: "React Goo Morph Component, Free Source",
    description: "Free goo morph component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-hold-button": {
    title: "React Hold to Publish Component, Free Source",
    description: "Free hold to publish component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-jelly-slider": {
    title: "React Jelly Slider Component, Free Source",
    description: "Free jelly slider component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-lens-paragraph": {
    title: "React Lens Paragraph Component, Free Source",
    description: "Free lens paragraph component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-like-burst": {
    title: "React Like Burst Component, Free Source",
    description: "Free like burst component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-loading-success": {
    title: "React Loading to Success Component, Free Source",
    description: "Free loading to success component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-magnetic-button": {
    title: "React Magnetic Button Component, Free Source",
    description: "Free magnetic button component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-number-stepper": {
    title: "React Number Stepper Component, Free Source",
    description: "Free number stepper component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-odometer": {
    title: "React Odometer Component, Free Source",
    description: "Free odometer component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-otp-code": {
    title: "React OTP Code Component, Free Source",
    description: "Free otp code component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-padlock-save": {
    title: "React Padlock Save Component, Free Source",
    description: "Free padlock save component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-pagination-dots": {
    title: "React Pagination Dots Component, Free Source",
    description: "Free pagination dots component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-parallax-ticket": {
    title: "React Parallax Ticket Component, Free Source",
    description: "Free parallax ticket component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-password-strength": {
    title: "React Password Strength Component, Free Source",
    description: "Free password strength component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-profile-card": {
    title: "React Profile Card Component, Free Source",
    description: "Free profile card component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-prompt-box": {
    title: "React Prompt Box Component, Free Source",
    description: "Free prompt box component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-pull-refresh": {
    title: "React Pull to Refresh Component, Free Source",
    description: "Free pull to refresh component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-range-slider": {
    title: "React Range Slider Component, Free Source",
    description: "Free range slider component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-read-along": {
    title: "React Read Along Component, Free Source",
    description: "Free read along component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-roll-links": {
    title: "React Roll Links Component, Free Source",
    description: "Free roll links component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-rubber-dock": {
    title: "React Rubber Dock Component, Free Source",
    description: "Free rubber dock component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-sand-timeout": {
    title: "React Sand Timeout Component, Free Source",
    description: "Free sand timeout component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-scramble-text": {
    title: "React Scramble Text Component, Free Source",
    description: "Free scramble text component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-segmented-control": {
    title: "React Segmented Control Component, Free Source",
    description: "Free segmented control component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-sidebar-collapse": {
    title: "React Sidebar Collapse Component, Free Source",
    description: "Free sidebar collapse component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-springy-input": {
    title: "React Springy Input Component, Free Source",
    description: "Free springy input component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-star-rating": {
    title: "React Star Rating Component, Free Source",
    description: "Free star rating component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-stat-card": {
    title: "React Stat Card Component, Free Source",
    description: "Free stat card component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-step-progress": {
    title: "React Step Progress Component, Free Source",
    description: "Free step progress component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-streaming-reply": {
    title: "React Streaming Reply Component, Free Source",
    description: "Free streaming reply component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-swipe-deck": {
    title: "React Swipe Deck Component, Free Source",
    description: "Free swipe deck component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-tab-pill": {
    title: "React Tab Pill Component, Free Source",
    description: "Free tab pill component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-tag-input": {
    title: "React Tag Input Component, Free Source",
    description: "Free tag input component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-toggle-switch": {
    title: "React Toggle Switch Component, Free Source",
    description: "Free toggle switch component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-weight-wave": {
    title: "React Weight Wave Component, Free Source",
    description: "Free weight wave component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "designbookmark-word-roll": {
    title: "React Word Roll Component, Free Source",
    description: "Free word roll component copied exactly from DesignBookmark Motion. Live preview and copy-paste source on Kompz.",
  },
  "libraries-border-beam": {
    title: "React Border Beam Component, Free Source",
    description: "Free React border beam component copied exactly from Libraries.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "libraries-bot-avatars": {
    title: "React Bot Avatars Component, Free Source",
    description: "Free React bot avatars component copied exactly from Libraries.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "libraries-img-fx": {
    title: "React Image Generation FX Component, Free Source",
    description: "Free React image generation fx component copied exactly from Libraries.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "libraries-thinking-orbs": {
    title: "React Thinking Orbs Component, Free Source",
    description: "Free React thinking orbs component copied exactly from Libraries.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "libraries-voice-glow": {
    title: "React Voice Glow Component, Free Source",
    description: "Free React voice glow component copied exactly from Libraries.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "libraries-voice-ring": {
    title: "React Voice Ring Component, Free Source",
    description: "Free React voice ring component copied exactly from Libraries.dev (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-card-stack": {
    title: "React Card Stack Component, Free Source",
    description: "Free React card stack component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-expandable-card": {
    title: "React Expandable Card Component, Free Source",
    description: "Free React expandable card component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-image-compare": {
    title: "React Image Compare Component, Free Source",
    description: "Free React image compare component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-text-reveal": {
    title: "React Text Reveal Component, Free Source",
    description: "Free React text reveal component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "affect-notification-stack": {
    title: "React Notification Stack Component, Free Source",
    description: "Free React notification stack component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-copy-button": {
    title: "React Copy Button Component, Free Source",
    description: "Free React copy button component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-hold-to-confirm": {
    title: "React Hold to Confirm Component, Free Source",
    description: "Free React hold to confirm component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-elastic-slider": {
    title: "React Elastic Slider Component, Free Source",
    description: "Free React elastic slider component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-rating": {
    title: "React Rating Component, Free Source",
    description: "Free React rating component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "reaction-bar": {
    title: "React Reaction Bar Component, Free Source",
    description: "Free React reaction bar component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "testimonial-wall": {
    title: "React Testimonial Wall Component, Free Source",
    description: "Free React testimonial wall component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "logo-marquee": {
    title: "React Logo Marquee Component, Free Source",
    description: "Free React logo marquee component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "tool-call-card": {
    title: "React Tool Call Card Component, Free Source",
    description: "Free React tool call card component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "decision-inbox": {
    title: "React Decision Inbox Component, Free Source",
    description: "Free React decision inbox component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "thinking-loader": {
    title: "React Thinking Loader Component, Free Source",
    description: "Free React thinking loader component copied exactly from affectUI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-chat-thread": {
    title: "React Chat Thread Component, Free Source",
    description: "Free React chat thread component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-bar-chart": {
    title: "React Bar Chart Component, Free Source",
    description: "Free React bar chart component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-donut-chart": {
    title: "React Donut Chart Component, Free Source",
    description: "Free React donut chart component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-gauge": {
    title: "React Gauge Component, Free Source",
    description: "Free React gauge component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "arc-sparkline": {
    title: "React Sparkline Component, Free Source",
    description: "Free React sparkline component copied exactly from Arc UI (MIT). Live preview, copy-paste source and shadcn install.",
  },
  "uiverse-notification-card": {
    title: "React Notification Card Component, Free Source",
    description: "Free notification card copied exactly from Uiverse (MIT). Live preview and copy-paste source.",
  },
  // Components
  timeline: {
    title: "React Timeline Component: Animated and Draggable",
    description:
      "Free React timeline component: the centered event grows while neighbours dim, with drag momentum, tick dividers and keyboard control. Tailwind, shadcn install.",
  },
  alert: {
    title: "React Alert Component: Animated and Dismissible",
    description:
      "Free React alert component with five variants, icon, title, action and close parts, screen reader announcements and a spring exit. Tailwind, shadcn install.",
  },
  collapsible: {
    title: "React Collapsible Component with Smooth Animation",
    description:
      "Free React collapsible with a smooth spring expand and collapse, custom triggers, controlled or uncontrolled state and focus handoff. Framer Motion, shadcn install.",
  },
  bookshelf: {
    title: "React Bookshelf: 3D Book Spines That Turn to Cover",
    description:
      "Free React bookshelf component: click a spine and the book slides out and turns in 3D to show its cover. Keyboard support, reduced motion. Framer Motion, shadcn.",
  },
  "dropdown-menu": {
    title: "Animated Dropdown Menu for React with Submenus",
    description:
      "Free React dropdown menu with a gliding highlight, submenus, checkbox and radio items, shortcuts, typeahead and full keyboard support. Framer Motion, shadcn install.",
  },
  "before-after-slider": {
    title: "React Before After Slider for Image Comparison",
    description:
      "Free React before and after image slider with a draggable divider, click to glide, keyboard control and touch scroll. Framer Motion, shadcn install.",
  },
  "aspect-ratio": {
    title: "React Aspect Ratio Component with Smooth Resizing",
    description:
      "Responsive React aspect ratio frame and image that morph between ratios on a spring with cover cropping. Free, open source, copy-paste or install with shadcn.",
  },
  "arc-picker": {
    title: "Arc Picker: Radial Scroll Picker for React",
    description:
      "Curved React picker that selects labels as they cross center, with wheel, drag momentum and keyboard input and a bracket frame that morphs to each choice.",
  },
  "sortable-stack": {
    title: "Animated Sortable List for React (Drag and Drop)",
    description:
      "React sortable list with drag handles, spring layout, keyboard reordering, screen reader position announcements and undo. Copy the source or install with shadcn.",
  },
  "image-viewer": {
    title: "React Image Viewer and Lightbox with Zoom",
    description:
      "Animated React image viewer and lightbox with morphing thumbnails, swipe and keyboard navigation, zoom and pan, and focus management. Free, open source.",
  },
  "date-range-picker": {
    title: "React Date Range Picker Component (Tailwind)",
    description:
      "Composable React date range picker with inline and dropdown layouts, presets, month and year selection and full keyboard navigation. Free source, shadcn install.",
  },
  card: {
    title: "React Card Component for Tailwind and shadcn",
    description:
      "Composable React card with header, title, action, content and footer parts, compact spacing and an opt-in selectable state with press feedback. Free source.",
  },
  "color-picker": {
    title: "React Color Picker Component with Hex, RGB, HSL",
    description:
      "Animated React color picker with saturation area, hue and alpha sliders, hex, RGB and HSL fields, eye dropper, presets and keyboard control. Free and open source.",
  },
  "color-selector": {
    title: "Animated Color Swatch Selector for React",
    description:
      "React color swatch picker built on native radio inputs, with a gliding selection ring, press feedback and keyboard navigation. Copy the source or use shadcn.",
  },
  pagination: {
    title: "Animated Pagination Component for React",
    description:
      "React pagination with a gliding current-page pill, sliding page numbers, ellipsis jumps, router link support and keyboard access. Copy the source or use shadcn.",
  },
  "avatar-group": {
    title: "Animated Avatar Group Component for React",
    description:
      "React avatar stack that fans out on hover, shows names in tooltips, falls back to initials and expands from a +N count. Copy the source or use shadcn.",
  },
  breadcrumb: {
    title: "Animated Breadcrumb Component for React",
    description:
      "React breadcrumb navigation that collapses long paths into an overflow dropdown, with slide-and-fade transitions, custom separators and router link support.",
  },
  "tilt-card": {
    title: "3D Tilt Card for React with Hover Glare",
    description:
      "React 3D tilt card with perspective rotation and a cursor-tracked glare on hover, disabled on touch and for reduced motion. Free, open source, copy-paste.",
  },
  button: {
    title: "Animated Button React Components: Ripple, Loading",
    description:
      "Free animated React buttons with spring press, ripple, loading and success states, magnetic pull and a metallic finish. Framer Motion, Tailwind, shadcn install.",
  },
  "expanding-arrow-button": {
    title: "Animated Call to Action Buttons for React",
    description:
      "Three animated CTA buttons for React: an arrow that expands on hover, hold to confirm with a liquid fill, and slide to confirm. Free source, shadcn install.",
  },
  "expandable-control": {
    title: "Expandable Button and Chip Controls for React",
    description:
      "React button and chip that expand on click to reveal a label or trailing action with spring layout motion. Controlled or uncontrolled, free and open source.",
  },
  "adaptive-stepper": {
    title: "Animated Number Stepper Input for React",
    description:
      "React number stepper whose value rolls between steps and whose controls adapt at the min and max without shifting layout. Keyboard safe, free source.",
  },
  marquee: {
    title: "React Marquee Component: Infinite Scroll Loop",
    description:
      "Infinite horizontal or vertical React marquee for logos and testimonials, with pause on hover and adjustable speed. Tailwind styled, free source, shadcn install.",
  },
  tabs: {
    title: "Animated Tabs React Component with Sliding Indicator",
    description:
      "Free animated tabs for React with a sliding indicator in pill, segment and underline styles, icons and scroll overflow. Accessible, Framer Motion, shadcn install.",
  },
  switch: {
    title: "Animated Toggle Switch for React and Tailwind",
    description:
      "React toggle switch with a spring-driven thumb and press feedback, accessible switch semantics and reduced-motion support. Copy the source or install with shadcn.",
  },
  input: {
    title: "Animated Input Field for React with Validation",
    description:
      "React text input with label, icons, a stable error row, error shake and a success check draw. Tailwind styled, accessible, free source and shadcn install.",
  },
  select: {
    title: "Animated Select Dropdown for React (shadcn)",
    description:
      "Composable React select whose panel unfolds from the trigger on one spring, plus a morph variant where the trigger grows into the list. Free and open source.",
  },
  combobox: {
    title: "Animated Combobox for React: Searchable Select",
    description:
      "React combobox with search, grouped filtering, keyboard navigation and a spring-animated list that opens from the input. Controlled or uncontrolled, free source.",
  },
  "multi-select": {
    title: "React Multi Select with Search and Tags",
    description:
      "Searchable React multi select with removable animated tags and a collision-aware panel that morphs open. Keyboard accessible, free source, shadcn install.",
  },
  checkbox: {
    title: "Animated Checkbox for React and Tailwind",
    description:
      "React checkbox with a draw-on checkmark, spring press feedback, indeterminate state and optional description. Accessible, free source, install with shadcn.",
  },
  radio: {
    title: "Animated Radio Group for React and Tailwind",
    description:
      "React radio group with a gliding indicator dot, press feedback, descriptions and native keyboard navigation. Free, open source, copy-paste or shadcn install.",
  },
  "bottom-sheet": {
    title: "React Bottom Sheet with Snap Points (Vaul Style)",
    description:
      "Draggable React bottom sheet with snap points, inertia, a blurred backdrop and Escape to close, in the style of Vaul. Free source, install with the shadcn CLI.",
  },
  "pull-to-refresh": {
    title: "Pull to Refresh Component for React",
    description:
      "Native-feeling React pull to refresh with touch and mouse drag resistance, threshold feedback and async refresh handling. Free source, shadcn install.",
  },
  "shared-layout-bg": {
    title: "Animated Hover Background for React Nav Items",
    description:
      "A highlight pill that glides between hovered React menu items using Framer Motion shared layout, with blur enter and exit. Free, open source, copy-paste.",
  },
  "bounce-sidebar": {
    title: "Animated Sidebar Navigation with Bouncing Indicator",
    description:
      "Vertical React navigation whose active dot jumps between items on a curved spring path. Works with links or buttons, controlled or uncontrolled, free source.",
  },
  "animated-sidebar": {
    title: "Animated Sidebar for React and Next.js (shadcn)",
    description:
      "Collapsible React sidebar with an animated icon rail, morphing nested menus, a keyboard shortcut and a focus-managed mobile sheet. Free source, shadcn install.",
  },
  "file-tree": {
    title: "Animated File Tree Component for React",
    description:
      "React file and folder tree with springing branches, a gliding selection and full keyboard navigation. Composable parts, free source and shadcn install.",
  },
  "preview-rail": {
    title: "Navigation Rail with Hover Preview for React",
    description:
      "Compact React navigation rail whose ticks form a pyramid around the hovered item and reveal a floating preview card. Vertical or horizontal, free source.",
  },
  dock: {
    title: "macOS Dock Component for React",
    description:
      "macOS-style React dock with grouped actions and a gliding active pill, built with Framer Motion and Tailwind CSS. Free, open source, copy-paste or shadcn.",
  },
  tooltip: {
    title: "Animated Tooltip for React with Floating UI",
    description:
      "Composable React tooltip with collision-aware placement, optional arrow, hoverable content, keyboard focus reveal, touch support and cursor follow. Free source.",
  },
  "context-menu": {
    title: "Animated Context Menu for React (Right Click)",
    description:
      "React right-click and long-press menu that morphs open from the pointer, with checkbox and radio items, keyboard navigation and typeahead. Free source.",
  },
  popover: {
    title: "Animated Popover for React: Gooey and Morph",
    description:
      "Two React popovers: a gooey panel that oozes out of the trigger, and a morph panel that unfolds from its corner on a spring. Portalled, free source.",
  },
  "morphing-modal": {
    title: "Morphing Modal for React with Animated Height",
    description:
      "React modal that morphs its height between inner views with a blur cross-fade, in the style of the Family wallet. Free source, install with the shadcn CLI.",
  },
  "center-morph-modal": {
    title: "Animated Modal Dialog for React (Center Unfold)",
    description:
      "Composable React modal dialog that unfolds from its center toward every edge and folds back on close, with focus management. Free source, shadcn install.",
  },
  "text-animation": {
    title: "React Text Animations: Reveal, Shimmer, Scramble",
    description:
      "Five React text animations: spring word reveal, shimmer loading text, letter cascade, character scramble and a cycling color sweep. Free, open source.",
  },
  number: {
    title: "Animated Number Counter and Ticker for React",
    description:
      "React number animations: count-up on scroll, rolling slot-machine ticker and fixed-slot digit swaps. Framer Motion and Tailwind, free source, shadcn install.",
  },
  "animated-badge": {
    title: "Animated Status Badge Component for React",
    description:
      "React status badge with animated state icons, pulse feedback and compact sizes for live, success, warning and error states. Free source, shadcn install.",
  },
  "action-swap": {
    title: "Animated Button Text and Icon Swap for React",
    description:
      "React primitives that swap button labels and icons with blur, roll or letter cascade motion, for copy, save and send states. Free source, shadcn install.",
  },
  "animated-toast-stack": {
    title: "Animated Toast Notifications for React",
    description:
      "Small React toast notifications with a Sonner-style toast() API: pills that stack and fan out on hover, promise toasts, Undo actions and swipe to dismiss.",
  },
  "theme-toggle": {
    title: "Animated Theme Toggle for React (View Transitions)",
    description:
      "Dark mode toggle for React and Next.js that repaints the page with a circle, rectangle or blinds reveal through the View Transition API. Free source.",
  },
  "wave-reveal": {
    title: "React Wave Transition: Reveal the Next Screen",
    description:
      "Free React screen transition: a colourful wave leaves the pressed button, bends the card and reveals the next screen. Reduced motion, shadcn install.",
  },
  "qr-code": {
    title: "Animated QR Code Component for React",
    description:
      "Free React QR code with rounded dots that builds itself on canvas: pieces swarm, ripple, scan or smoke into place. Reduced motion, shadcn install.",
  },
  "bouncy-accordion": {
    title: "Animated Accordion Component for React",
    description:
      "Single-open React accordion with a weighted spring layout, icon rows and reduced-motion-safe reveals. Tailwind styled, free source, install with shadcn.",
  },
  drawer: {
    title: "Animated Side Drawer for React and Tailwind",
    description:
      "React side drawer that springs in from the left or right with backdrop blur, scroll lock and Escape to close. Free, open source, copy-paste or shadcn install.",
  },
  "scroll-animation": {
    title: "React Scroll Animations: Smooth Scroll, Parallax",
    description:
      "React scroll animation kit: Lenis smooth scroll, reading progress bar, parallax, scroll to and reveal on scroll. Framer Motion, free source, shadcn install.",
  },
  "range-slider": {
    title: "React Range Slider: 6 Animated Slider Designs",
    description:
      "Six animated React range sliders: stepped ticks, inline label, fluid fill, wave bars, value bubble and ruler. Keyboard accessible, free source, shadcn install.",
  },
  "wheel-picker": {
    title: "React Wheel Picker: iOS Style Scroll Picker",
    description:
      "iOS-style React wheel picker with a 3D drum, momentum flicks, snapping, keyboard control and optional tick sound. Combine wheels for date and time pickers.",
  },
  table: {
    title: "React Data Table: Virtualized, Sortable, Editable",
    description:
      "Virtualized React data table that stays smooth at 10k+ rows, with sorting, selection, column resize and reorder, inline editing and async loading. Free source.",
  },
  "shader-background": {
    title: "React Shader Background: WebGL Mesh Gradients",
    description:
      "Animated WebGL shader backgrounds for React: mesh gradient, grain, warp, waves, voronoi, dithering and 15 more from one variant prop. Free, open source.",
  },
  "cylinder-carousel": {
    title: "3D Cylinder Carousel Component for React",
    description:
      "React 3D carousel whose items line the inside of a cylinder, with drag, scroll and arrow key control and a springy snap. Free source, install with shadcn.",
  },
  loader: {
    title: "React Loader: 17 Animated Loading Spinners",
    description:
      "Seventeen React loading spinners: dots, bars, dot matrix, dither, metaballs, helix, percent and terminal ASCII styles. One size prop, currentColor, free source.",
  },

  // Charts
  "line-chart": {
    title: "Animated React Line Chart and Area Chart",
    description:
      "React line and area chart with lines that morph on new data, a snapping crosshair, animated value tooltips, series toggles and keyboard access. Free source.",
  },
  "bar-chart": {
    title: "Animated React Bar Chart Component",
    description:
      "React bar chart with grouped, stacked and horizontal layouts, bars that grow in and reorder with springs, tooltips and keyboard access. Free source, shadcn.",
  },
  sparkline: {
    title: "React Sparkline Chart Component",
    description:
      "React sparkline for stat cards and tables: a compact trend line or area with a change badge, live morphing and an optional hover readout. Free source.",
  },
  "sankey-chart": {
    title: "Animated React Sankey Chart Component",
    description:
      "React Sankey diagram with flows that draw in and morph on new data, linked node and flow highlights, tooltips and keyboard access. Free source, shadcn install.",
  },
  treemap: {
    title: "Animated React Treemap Chart Component",
    description:
      "React treemap chart with tiles that morph on data updates, nested hierarchies, tooltips, keyboard navigation and an accessible data table. Free source.",
  },
  "candlestick-chart": {
    title: "React Candlestick Chart for Live OHLC Data",
    description:
      "Animated React candlestick chart with volume bars, a live last-price line and a crosshair OHLC readout for real-time trading data. Free, open source.",
  },
  "donut-chart": {
    title: "Animated React Donut Chart Component",
    description:
      "React donut chart with rounded segments, a linked center readout, legend with share bars, keyboard focus and optional selection. Free source, shadcn install.",
  },
  "volume-profile": {
    title: "React Volume Profile Chart (Volume by Price)",
    description:
      "Animated volume profile chart for React with point of control, value area, tooltips and keyboard inspection for trading interfaces. Free, open source.",
  },
  "status-bar": {
    title: "React Uptime Status Bar Chart Component",
    description:
      "Animated uptime and status history bars for React status pages, with custom statuses, period tooltips and keyboard inspection. Free source, shadcn install.",
  },
  "composition-chart": {
    title: "React Stacked Bar and Area Chart (100% Stacked)",
    description:
      "Normalized stacked bar and area chart for React with period tooltips, series pinning, an interactive legend and keyboard inspection. Free, open source.",
  },
  "funnel-chart": {
    title: "Animated React Funnel Chart Component",
    description:
      "React funnel chart with curved stages in vertical or horizontal layouts, conversion and drop-off tooltips and animated numbers. Free source, shadcn install.",
  },
  "liquidity-heatmap": {
    title: "React Liquidity Heatmap Chart for Order Books",
    description:
      "Animated liquidity heatmap for React showing depth across price and time, with a price trace, tooltips and keyboard inspection. Free, open source.",
  },
  "bump-chart": {
    title: "React Bump Chart: Animated Ranking Chart",
    description:
      "Animated React bump chart for rankings over time, with curved paths, interactive rank dots, tooltips and series pinning. Free source, install with shadcn.",
  },
  "order-book": {
    title: "React Order Book Component with Depth Bars",
    description:
      "Animated React order book with bid and ask depth bars, spread, volume balance and average fill inspection for trading UIs. Free, open source, copy-paste.",
  },
  "heat-calendar": {
    title: "React Contribution Heatmap Calendar Component",
    description:
      "GitHub-style activity heatmap calendar for React with tooltips, range selection, a filterable legend and wave animations. Free source, install with shadcn.",
  },
  "returns-calendar": {
    title: "React Monthly Returns Calendar Heatmap",
    description:
      "Monthly returns calendar heatmap for React portfolios, with tooltips, year totals and compounded returns across a selected span. Free, open source.",
  },
  "price-target-fan": {
    title: "React Price Target Chart for Analyst Forecasts",
    description:
      "Analyst price target fan chart for React with dated price history, high, average and low targets, and a scrubbable tooltip. Free source, shadcn install.",
  },

  // AI agents
  "voice-orb": {
    title: "AI Voice Orb React Component: Audio Reactive",
    description:
      "Free animated AI voice orb for React: a liquid shader sphere that reacts to microphone or audio levels, for voice agent UIs. Custom colors, reduced motion support.",
  },
  "context-meter": {
    title: "React Context Window Meter for AI Chat Apps",
    description:
      "Free React context meter for AI chat: a token usage pill morphs into a breakdown by segment, warns near the limit and offers Compact. shadcn install.",
  },
  "voice-note": {
    title: "React Voice Note Recorder for Chat and AI Apps",
    description:
      "Free React voice note: a mic button opens into a recording bar with timer, live waveform, discard and send. You own the recording. shadcn install.",
  },
  "message-bubble": {
    title: "React Chat Bubble Component for AI Chat UI",
    description:
      "Free React chat bubble component for AI chat and messaging apps, with six styles, alignment, grouping, links and a collapsible long reply. Tailwind, shadcn install.",
  },
  message: {
    title: "React Chat Message Component for AI Apps",
    description:
      "Composable React chat message rows with bubbles, avatars, headers, typing indicators and a pop-in for new messages. Free source, install with shadcn.",
  },
  "message-scroller": {
    title: "Auto Scroll Chat Container for Streaming AI",
    description:
      "React chat scroll container that follows streamed AI output at the bottom and stops when the reader scrolls up, with an optional message rail. Free source.",
  },
  "prompt-input": {
    title: "AI Prompt Input Component for React Chat",
    description:
      "Auto-growing React chat input for AI apps with a model picker, actions menu, Enter to send and animated send and stop states. Free source, shadcn install.",
  },
  "todo-list": {
    title: "AI Agent Task List Component for React",
    description:
      "Collapsible React todo list for AI agent plans, with pending, in-progress and done states, morphing check marks and a progress count. Free source.",
  },
  "code-block": {
    title: "Streaming Code Block for React AI Chat",
    description:
      "Syntax-highlighted React code block that updates smoothly while AI streams code, with line numbers, highlighted lines and copy. Free source, shadcn install.",
  },
  "approval-card": {
    title: "Human in the Loop Approval UI for React Agents",
    description:
      "React approval card for AI agents: approve, reject or revise, plus single, multiple choice and multi-step questions. Free source, install with shadcn.",
  },
  "file-diff": {
    title: "React File Diff Viewer for AI Code Changes",
    description:
      "Syntax-highlighted React diff viewer that streams AI code edits line by line with live addition and deletion counts and copy. Free, open source.",
  },
  "tool-result": {
    title: "AI Tool Call Result Component for React",
    description:
      "React disclosure for AI tool calls with syntax-highlighted terminal output and API responses, success and error states, copy and retry. Free source.",
  },
  "streaming-response": {
    title: "Streaming AI Response Component for React",
    description:
      "React surface for streamed AI answers with copy, retry, feedback and an expandable source list once complete. Works with any renderer, free source.",
  },
  "image-generation": {
    title: "AI Image Generation Loading UI for React",
    description:
      "React AI image generation component with queued, generating, refining, complete and error states, no layout shift. Free source, install with shadcn.",
  },
  "tool-approval": {
    title: "AI Tool Permission Prompt for React Agents",
    description:
      "React permission card for AI agent tool calls: review parameters, then allow once, always allow or deny. Free, open source, copy-paste or shadcn install.",
  },
  citations: {
    title: "AI Citations and Sources Component for React",
    description:
      "Inline React citation links with a collapsible numbered source list and real favicons, for grounded AI answers. Free source, install with shadcn.",
  },
  "agent-activity": {
    title: "AI Agent Activity Feed for React",
    description:
      "React activity feed for AI agents showing reasoning, web searches, tool calls and traces in one stream that collapses when done. Free, open source.",
  },
  "loading-states": {
    title: "AI Loading States: Thinking Animations for React",
    description:
      "Three AI loading states for React: shimmering thinking text, live agent progress with a timer and cycling reasoning phrases. Free source, shadcn install.",
  },
  "ai-sidebar": {
    title: "AI Workspace Sidebar for React Chat Apps",
    description:
      "React sidebar for AI chat apps with folders, projects, files and bookmarks, drag to move, inline rename and keyboard control. Free, open source.",
  },
  "chat-app": {
    title: "React AI Chat App Template (shadcn)",
    description:
      "Complete React AI chat interface with sidebar, messages, streaming, planning, approvals, tool results, code, diffs and prompt input. Free source.",
  },

  // Blocks
  "infinite-masonry": {
    title: "React Masonry Grid with Infinite Scroll",
    description:
      "Virtualized React masonry layout with variable-height cards, responsive columns and infinite loading near the end. Free source, install with shadcn.",
  },
  "notification-stack": {
    title: "Stacked Notifications Component for React",
    description:
      "React notification stack that springs from a stacked summary into a readable list on hover, focus or tap. Framer Motion, free source, shadcn install.",
  },
  "project-folder": {
    title: "Animated Folder Component for React",
    description:
      "React project folder that fans out its files on hover, then expands into a focus-managed overlay and folds back on close. Free source, shadcn install.",
  },
  "card-folder": {
    title: "Animated Wallet Card Pocket for React",
    description:
      "React card folder where a card lifts out of a stitched pocket as the pocket compresses, with controlled open and detail states. Free, open source.",
  },
  "knockout-bracket": {
    title: "React Tournament Bracket and Fixtures Component",
    description:
      "Animated tournament bracket for React with round-by-round paging and a radial wheel layout, both from one rounds array. Free source, install with shadcn.",
  },
  "flight-seat-map": {
    title: "Flight Seat Selection Map for React",
    description:
      "React airline seat picker with rows, aisles, exit rows, taken, extra legroom and premium seats, multiple passengers and prices. Free, shadcn install.",
  },
  "availability-scheduler": {
    title: "Weekly Availability Scheduler for React",
    description:
      "React weekly availability editor with per-day toggles, time ranges, a time dropdown and copy hours to other days. Free source, install with shadcn.",
  },
  swap: {
    title: "Crypto Swap Widget for React (Multi Chain)",
    description:
      "Animated cross-chain token swap widget for React with chain and token selectors, morphing views, a flip button and quote. Free, open source.",
  },
  "dynamic-island": {
    title: "Dynamic Island Component for React (iOS Style)",
    description:
      "iPhone-style Dynamic Island for React that morphs between live activity views with a bouncy resize and blur cross-fade. Free source, shadcn install.",
  },
  "command-palette": {
    title: "React Command Palette (Cmd K Menu)",
    description:
      "Cmd K command palette for React with fuzzy search, a gliding active row, keyboard hints and a steady height as results filter. Free source, shadcn install.",
  },
  "morphing-search": {
    title: "Animated Search Bar for React with Results",
    description:
      "Two React search bars: one morphs into a results panel, one docks as a pill with chips, recents and suggestions. Keyboard accessible, free source.",
  },
  "expandable-action-bar": {
    title: "Expandable Icon Action Bar for React",
    description:
      "React toolbar whose icon buttons expand into labeled controls on hover or focus with shared layout motion. Free, open source, copy-paste or shadcn.",
  },
  "overflow-actions": {
    title: "Overflow Actions Menu Button for React",
    description:
      "Connected React pill rail for primary actions that springs open to reveal more controls. Framer Motion and Tailwind, free source, shadcn install.",
  },
  "expandable-tabs": {
    title: "Expandable Icon Tabs for React",
    description:
      "React icon tab bar where the active tab expands into a labeled pill and the panel above morphs height between views. Free source, shadcn install.",
  },
  "morphing-tabs": {
    title: "Morphing Tabs Component for React",
    description:
      "Reorderable React tabs whose selected tab grows into its content surface, with a gliding active shape and shared morphs. Free, open source.",
  },
  "swipe-deck": {
    title: "Swipe Card Deck for React",
    description:
      "Tinder-style swipe cards for React: drag or flick left and right, tilt and stamps, cards that lean forward, and undo. Free, shadcn install.",
  },
  "swipeable-list": {
    title: "React Swipeable List with Swipe Actions",
    description:
      "Mobile-style React list rows that swipe left or right to reveal action buttons like delete and archive. Touch and mouse, free source, shadcn install.",
  },
  "file-upload": {
    title: "React File Upload with Progress and Preview",
    description:
      "Two React file upload components: an attachment area with image previews and audio, and a progress queue with retry and remove. Free source.",
  },
  "prediction-market": {
    title: "Prediction Market UI Components for React",
    description:
      "React prediction market cards with outcome prices and probabilities, plus a buy and sell trade ticket with rolling amount entry. Free, open source.",
  },
  "wallet-card": {
    title: "Crypto Wallet Card Component for React",
    description:
      "React crypto wallet card with account switcher, search, animated balance, privacy toggle, copy address and send, swap and buy actions. Free source.",
  },
  "otp-input": {
    title: "Animated OTP Input for React (One Time Code)",
    description:
      "React OTP and verification code input with a gliding focus ring, rolling digits, error shake and success check. Paste support, free source, shadcn install.",
  },
  "signup-form": {
    title: "React Sign Up Form with Validation",
    description:
      "Animated React sign up form with on-blur validation, a password strength meter, password reveal and loading and success states. Free, open source.",
  },
  crash: {
    title: "Animated Crash Game for React",
    description:
      "React crash game: a multiplier climbs a live curve until it crashes. Cash out by hand or automatically, see what you missed. Framer Motion, install with shadcn.",
  },
  mines: {
    title: "Animated Mines Game Board for React",
    description:
      "React mines board: pick tiles for gems, watch the multiplier roll up, cash out before a mine. Ripple reveals and keyboard play. Framer Motion, install with shadcn.",
  },
  "slide-game": {
    title: "Animated Slide Casino Game for React",
    description:
      "React slide game: set a bet and target, watch 3D multiplier cards race past two center tabs to a server-decided result. Framer Motion, install with shadcn.",
  },
  // Micro interactions
  "like-button": {
    title: "React Like Button with Heart Animation",
    description:
      "Free React like button: the heart pops, throws a ring of sparks and rolls its count up. Controlled or uncontrolled, reduced-motion safe. Tailwind, shadcn install.",
  },
  "bookmark-button": {
    title: "React Bookmark Button, Animated Save",
    description:
      "Free React bookmark button: a filled ribbon drops into the icon, a check cuts in and Save morphs to Saved. Accessible toggle, shadcn install.",
  },
  "upvote-button": {
    title: "React Upvote Button with Rolling Count",
    description:
      "Free React upvote button: it fills from the bottom, the arrow shoots up, a +1 floats away and the count rolls. Vertical or pill layout, shadcn install.",
  },
  "copy-button": {
    title: "React Copy to Clipboard Button, Animated",
    description:
      "Free React copy button: copies text and swaps the icon to a check, announces Copied to screen readers, then settles back. Tailwind, shadcn install.",
  },
  "text-morph": {
    title: "React Text Morph Animation",
    description:
      "Free React text morph: letters two strings share glide into place while the rest shrink away or grow in. Built for button labels. shadcn install.",
  },
  "follow-button": {
    title: "React Follow Button with Unfollow Hover",
    description:
      "Free React follow button: the pill closes into a circle with a spinner, a check draws in, then it opens into Following. Accessible, shadcn install.",
  },
  "star-rating": {
    title: "React Star Rating Component, Animated",
    description:
      "Free React star rating: a new score waves down the row, stars hop and fill, the chosen one pops with sparks. Accessible radio group, shadcn install.",
  },
  "add-to-cart": {
    title: "React Add to Cart Button with Stepper",
    description:
      "Free React add to cart button that turns into a quantity stepper with a rolling count, and back on the last remove. Tailwind, shadcn install.",
  },
  "download-button": {
    title: "React Download Button with Progress Fill",
    description:
      "Free React download button where the button is the progress bar: colour sweeps across, the label inverts as it passes, then it folds into a check. shadcn install.",
  },
  "send-button": {
    title: "React Send Button with Paper Plane",
    description:
      "Free React send button: the paper plane takes off with a contrail, dots bounce, then a check as Send morphs to Sent. shadcn install.",
  },
  "refresh-button": {
    title: "React Refresh Button, Animated",
    description:
      "Free React refresh button: the arrows wind back, spin up, coast to land upright, then hand over to a check as Refresh morphs to Updated. shadcn install.",
  },
  "message-status": {
    title: "React Message Status Badges, Animated",
    description:
      "Free React chat delivery status: a progress ring closes into a check badge, a second slides out, both fill blue when read. Accessible, shadcn install.",
  },
  "notification-bell": {
    title: "React Notification Bell with Badge",
    description:
      "Free React notification bell: it swings with ring waves, the badge pops and bumps its count, and tucks away when read. Accessible, shadcn install.",
  },
  "reaction-picker": {
    title: "React Reaction Picker, Animated",
    description:
      "Free React reaction picker: a colourful tray grows out of the button and your pick arcs onto it with a burst as the count rolls. Keyboard ready, shadcn install.",
  },
  "share-button": {
    title: "React Share Button with Fan Out Menu",
    description:
      "Free React share button that fans its actions out on an arc, each springing out in turn, with names on hover and a check when chosen. shadcn install.",
  },
  "mute-toggle": {
    title: "React Mute Toggle with Animated Speaker",
    description:
      "Free React mute toggle: the waves fold into the speaker as a slash cuts through, and spring back out on unmute. Accessible toggle, shadcn install.",
  },
  "lock-toggle": {
    title: "React Lock Toggle with Padlock Animation",
    description:
      "Free React lock toggle: the shackle drops home with a knock, the body fills and the key turns, then it swings open on unlock. shadcn install.",
  },
  "poll-vote": {
    title: "React Poll Component with Animated Results",
    description:
      "Free React poll: your pick fills with a check, the bars fill in a wave and the percentages count up. Accessible, shadcn install.",
  },
  "status-icon": {
    title: "React Animated Status Icon: Sync to Success",
    description:
      "Free React status icon: a spinning sync arc closes into a ring as a check, exclamation or cross draws in. Accessible, reduced motion, shadcn install.",
  },
  "click-burst": {
    title: "React Click Burst: Sparkle Particles on Click",
    description:
      "Free React click burst: wrap a checkbox, like or save button and each click throws stars and dots from the click point. Reduced motion, shadcn install.",
  },
  "clap-button": {
    title: "React Clap Button with Streak Bubble",
    description:
      "Free React clap button: tap or hold to clap, a +N streak bubble, line burst, per-user cap and a rolling count. Framer Motion, shadcn install.",
  },
  "password-reveal": {
    title: "React Password Reveal Input with Eye Toggle",
    description:
      "Free React password input: a blinking eye toggle and dots that turn into letters one by one. Built with Framer Motion and Tailwind, shadcn install.",
  },
  "task-check": {
    title: "React Task Check: Animated To-do Checkbox",
    description:
      "Free React task check: a round checkbox that draws a check and strikes through the task text. Framer Motion, Tailwind, shadcn install.",
  },
  "resend-button": {
    title: "React Resend Code Button with Cooldown Timer",
    description:
      "Free React resend code button: the pill charges as the seconds roll down, then wakes up, sends and confirms. Tailwind, Framer Motion, shadcn install.",
  },
  "pin-button": {
    title: "React Pin Button: Animated Pin Toggle",
    description:
      "Free React pin button: the pin lifts, drops in with a bounce and fills, with a label morph and sound. Tailwind, Framer Motion, shadcn install.",
  },
  "back-to-top": {
    title: "React Back To Top Button with Scroll Progress",
    description:
      "Free React back to top button: a progress ring fills as you scroll, it fades in past a threshold and scrolls smoothly up. Framer Motion, shadcn install.",
  },
  confetti: {
    title: "React Confetti Burst for Success Moments",
    description:
      "Free React confetti: call confetti() from any handler for a burst from a button. One canvas only while it plays, respects reduced motion, shadcn install.",
  },
  "delete-button": {
    title: "React Delete Button with Confirm Animation",
    description:
      "Free React delete button with confirm: the bin opens into a cross and a tick, then a spinner and a drawn Deleted check. Accessible, shadcn install.",
  },
  plinko: {
    title: "Animated Plinko Board for React",
    description:
      "React Plinko board: balls bounce through pegs into scoring slots, pegs flash on hit and slots pulse on landing. Framer Motion, install with shadcn.",
  },
  "card-dealer": {
    title: "Animated Card Dealer and Card Hand for React",
    description:
      "React card table with a deck, fanned hand and discard pile. Cards arc across the table, flip in flight and hop when sorted. Framer Motion, install with shadcn.",
  },
  "bloom-menu": {
    title: "Animated Bloom Menu Button for React",
    description:
      "React button that morphs into a menu and blooms open from its center with radially staggered items. Framer Motion, free source, install with shadcn.",
  },
  "liquid-action-menu": {
    title: "Gooey Floating Action Menu for React",
    description:
      "React floating action button whose actions bud off as liquid drops through an SVG goo filter and spread into pills. Framer Motion, install with shadcn.",
  },
  "feedback-widget": {
    title: "Feedback Widget Component for React",
    description:
      "React feedback widget that morphs from a corner button into a form, with sending, success and retry states. Free source, install with the shadcn CLI.",
  },
  "not-found": {
    title: "Animated 404 Page Templates for React",
    description:
      "Five animated 404 pages for React and Next.js: glitch, magnetic digits, cursor spotlight, card stack and terminal. Free source, install with shadcn.",
  },
  // Sounds
  "sound-kit": {
    title: "UI Sound Effects for React, Web Audio Kit",
    description:
      "48 interface sounds for React, synthesized live with Web Audio: tap, press, toggle, success, error, notify, bell and more. No audio files. Install with shadcn.",
  },
  "tap-sound": {
    title: "Tap Sound Effect for React UI",
    description:
      "A light glass tap sound for React clicks, synthesized with Web Audio. No audio file, a useSound hook and app-wide mute. Install with shadcn.",
  },
  "press-sound": {
    title: "Button Press Sound Effect for React",
    description:
      "A soft button press sound for React: a low thump with a bright click, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "type-sound": {
    title: "Keyboard Typing Sound Effect for React",
    description:
      "A keystroke sound for React inputs with random pitch per key, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "select-sound": {
    title: "Select and Tab Switch Sound for React",
    description:
      "A crisp select sound for React tabs, menus and segmented controls, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "toggle-sound": {
    title: "Toggle Switch Sound Effect for React",
    description:
      "On and off toggle sounds for React switches and checkboxes, a rising and falling snap made with Web Audio. No audio file. Install with shadcn.",
  },
  "open-sound": {
    title: "Menu and Modal Open Sound for React",
    description:
      "A short rising swish for React menus, popovers and dialogs opening, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "close-sound": {
    title: "Menu and Modal Close Sound for React",
    description:
      "A quick falling swish for React menus, dialogs and toasts closing, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "navigate-sound": {
    title: "Page Transition Swish Sound for React",
    description:
      "An airy swish for moving between pages, steps and slides in React, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "success-sound": {
    title: "Success Chime Sound Effect for React",
    description:
      "A two-note success chime for saves and completed tasks in React, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "error-sound": {
    title: "Error Sound Effect for React UI",
    description:
      "A soft two-note error sound for failed actions in React, synthesized with Web Audio. Clear, not harsh, no audio file. Install with shadcn.",
  },
  "warning-sound": {
    title: "Warning Alert Sound Effect for React",
    description:
      "A calm two-note warning sound for React alerts and confirmations, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "notify-sound": {
    title: "Notification Bell Sound for React",
    description:
      "A small bell notification sound for React toasts and messages, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "copy-sound": {
    title: "Copy to Clipboard Sound Effect for React",
    description:
      "Two quick rising ticks for copy buttons in React, synthesized with Web Audio. No audio file, app-wide mute. Install with shadcn.",
  },
  "delete-sound": {
    title: "Delete and Trash Sound Effect for React",
    description:
      "A short crumple sound for deleting items in React, synthesized with Web Audio. No audio file, app-wide mute. Install with shadcn.",
  },
  "drop-sound": {
    title: "Drag and Drop Sound Effect for React",
    description:
      "A soft thud with a small bounce for drag and drop in React, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "tick-sound": {
    title: "Slider and Picker Tick Sound for React",
    description:
      "A tiny tick for React sliders, pickers, counters and loading steps, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "bell-sound": {
    title: "Bell Chime Sound Effect for React UI",
    description:
      "A resonant brass bell chime for React timers, alarms and reminders, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "bubble-sound": {
    title: "Bubble Pop Sound Effect for React Chat",
    description:
      "A liquid bubble pop sound for React messages, comments and reactions, synthesized live with Web Audio. No audio file. Install with shadcn.",
  },
  "burst-sound": {
    title: "Celebration Burst Sound Effect for React",
    description:
      "A celebratory triple-pop sparkle for React rewards and confetti animations, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "buzz-sound": {
    title: "Haptic Buzz Error Sound Effect for React",
    description:
      "A subtle low haptic buzz sound for React form errors and boundary collision feedback, made with Web Audio. No audio file. Install with shadcn.",
  },
  "camera-sound": {
    title: "Camera Shutter Sound Effect for React",
    description:
      "A mechanical two-stroke camera shutter click for React photo and capture flows, made with Web Audio. No audio file. Install with shadcn.",
  },
  "check-sound": {
    title: "Task Checkmark Sound Effect for React Todo Lists",
    description:
      "A satisfying tactile checkmark stroke and knock for React task completion, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "chime-sound": {
    title: "Chime Arpeggio Sound Effect for React",
    description:
      "A three-note ascending bell chime arpeggio for React milestones and achievements, made with Web Audio. No audio file. Install with shadcn.",
  },
  "coin-sound": {
    title: "Coin Ring Sound Effect for React Games and Rewards",
    description:
      "A bright metallic coin ring sound for React transactions, game rewards and coins, made with Web Audio. No audio file. Install with shadcn.",
  },
  "collapse-sound": {
    title: "Collapse Panel Sound Effect for React Accordions",
    description:
      "An inward folding acoustic tone for React panels and accordions closing, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "connect-sound": {
    title: "Device and Integration Connect Sound for React",
    description:
      "A positive connection chord for React wallets, integrations and bluetooth devices, made with Web Audio. No audio file. Install with shadcn.",
  },
  "disconnect-sound": {
    title: "Disconnect and Unlink Sound Effect for React",
    description:
      "A gentle downward release pop for React disconnect flows and unlinking accounts, made with Web Audio. No audio file. Install with shadcn.",
  },
  "dismiss-sound": {
    title: "Dismiss Toast Sound Effect for React",
    description:
      "A quick airy flick sound for dismissing React toasts, banners and notifications, made with Web Audio. No audio file. Install with shadcn.",
  },
  "dock-sound": {
    title: "Magnetic Dock Sound Effect for React Windows",
    description:
      "A cushioned magnetic dock thump for React sidebars, toolbars and panels, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "expand-sound": {
    title: "Expand Accordion Sound Effect for React",
    description:
      "A gentle blooming whoosh sound for React expanding accordions, drawers and sheets, made with Web Audio. No audio file. Install with shadcn.",
  },
  "heart-sound": {
    title: "Heart Like Sound Effect for React Favorites",
    description:
      "A warm two-beat acoustic pulse for React like buttons, favorites and bookmark reactions, made with Web Audio. No audio file. Install with shadcn.",
  },
  "lift-sound": {
    title: "Drag and Drop Lift Sound Effect for React",
    description:
      "A light surface separation click for picking up and dragging React items, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "lock-sound": {
    title: "Mechanical Lock Sound Effect for React",
    description:
      "A solid mechanical latch click and tumbler thud for React security and lock toggles, made with Web Audio. No audio file. Install with shadcn.",
  },
  "ping-sound": {
    title: "High Bell Ping Sound Effect for React Notifications",
    description:
      "A crystalline high bell ping for React user mentions, badges and live alerts, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "pop-sound": {
    title: "Pop Sound Effect for React Badges and Chips",
    description:
      "A rounded bubbly pop sound for React tags, chips, badges and tooltips, synthesized live with Web Audio. No audio file. Install with shadcn.",
  },
  "receive-sound": {
    title: "Incoming Message Sound Effect for React Chat",
    description:
      "Two soft descending mallet notes for incoming React chat messages and direct replies, made with Web Audio. No audio file. Install with shadcn.",
  },
  "refresh-sound": {
    title: "Pull to Refresh Sound Effect for React Feeds",
    description:
      "A springy upward swirl with a release chime for React pull-to-refresh feeds, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "reveal-sound": {
    title: "Reveal Content Sound Effect for React Passwords",
    description:
      "A soft upward glass flourish for revealing React hidden passwords and secret keys, made with Web Audio. No audio file. Install with shadcn.",
  },
  "send-sound": {
    title: "Send Message Sound Effect for React Chat",
    description:
      "An airy upward whoosh with a release tap for sending React messages and emails, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "shutter-sound": {
    title: "Camera Shutter Snap Sound Effect for React",
    description:
      "A rapid mechanical aperture leaf snap for React camera snapshots and photo captures, made with Web Audio. No audio file. Install with shadcn.",
  },
  "snap-sound": {
    title: "Magnetic Snap Sound Effect for React UI",
    description:
      "A sharp mechanical latch click for React magnetic grids, docking and snapping, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "star-sound": {
    title: "Star and Bookmark Sound Effect for React",
    description:
      "A bright crystalline sparkle chime for starring React items, projects and bookmarks, made with Web Audio. No audio file. Install with shadcn.",
  },
  "swipe-sound": {
    title: "Swipe Gesture Sound Effect for React Carousels",
    description:
      "An airy whoosh with subtle friction contact for React card swipes and carousels, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "switch-sound": {
    title: "Rocker Switch Sound Effect for React Toggles",
    description:
      "A tactile hardware rocker switch click for React toggle switches and settings, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "timer-sound": {
    title: "Woodblock Timer Sound Effect for React Countdowns",
    description:
      "A dry hollow woodblock pulse for React countdown timers, metronomes and intervals, made with Web Audio. No audio file. Install with shadcn.",
  },
  "trash-sound": {
    title: "Trash and Discard Sound Effect for React",
    description:
      "A wooden-metallic drop with a textured rustle for discarding React items, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "unlock-sound": {
    title: "Unlock Latch Sound Effect for React",
    description:
      "Two rising metallic clicks for React unlock flows and releasing locked states, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "whisper-sound": {
    title: "Subtle Tooltip Sound Effect for React Hover Hints",
    description:
      "An ultra-soft acoustic puff for subtle React hover hints, tooltips and badges, synthesized with Web Audio. No audio file. Install with shadcn.",
  },
  "tpl-clawora-beauty": {
    title: "React Clawora Beauty Store",
    description: "Free Kompz Original React Clawora Beauty Store. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-mens-fashion": {
    title: "React The Men's Fashion",
    description: "Free Kompz Original React The Men's Fashion. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-whitening-plus": {
    title: "React Whitening Plus",
    description: "Free Kompz Original React Whitening Plus. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-portfolio": {
    title: "React Portfolio Template",
    description: "Free Kompz Original React Portfolio Template. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-saas-landing": {
    title: "React SaaS Landing",
    description: "Free Kompz Original React SaaS Landing. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-ai-agent-landing": {
    title: "React AI Agent Landing",
    description: "Free Kompz Original React AI Agent Landing. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-dashboard-starter": {
    title: "React Dashboard Starter",
    description: "Free Kompz Original React Dashboard Starter. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-chat-app": {
    title: "React Chat App Template",
    description: "Free Kompz Original React Chat App Template. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-restaurant": {
    title: "React Restaurant Template",
    description: "Free Kompz Original React Restaurant Template. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-agency": {
    title: "React Agency Template",
    description: "Free Kompz Original React Agency Template. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-gym": {
    title: "React Gym Template",
    description: "Free Kompz Original React Gym Template. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-real-estate": {
    title: "React Real Estate Template",
    description: "Free Kompz Original React Real Estate Template. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-clothing-store": {
    title: "React Clothing Store",
    description: "Free Kompz Original React Clothing Store. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-course-platform": {
    title: "React Course Platform",
    description: "Free Kompz Original React Course Platform. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-ai-chat-product": {
    title: "React AI Chat Product",
    description: "Free Kompz Original React AI Chat Product. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-photographer": {
    title: "React Photographer Portfolio",
    description: "Free Kompz Original React Photographer Portfolio. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-food-delivery": {
    title: "React Food Delivery",
    description: "Free Kompz Original React Food Delivery. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-saas-dashboard": {
    title: "React SaaS Dashboard Pro",
    description: "Free Kompz Original React SaaS Dashboard Pro. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-fintech-bank": {
    title: "React Northline Bank",
    description: "Free Kompz Original React Northline Bank. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-clinic": {
    title: "React Harbor Clinic",
    description: "Free Kompz Original React Harbor Clinic. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-hotel": {
    title: "React Lumen Hotel",
    description: "Free Kompz Original React Lumen Hotel. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-music-artist": {
    title: "React Nova Hale",
    description: "Free Kompz Original React Nova Hale. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-gaming": {
    title: "React Rift Arena",
    description: "Free Kompz Original React Rift Arena. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-crypto": {
    title: "React Aether Chain",
    description: "Free Kompz Original React Aether Chain. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-mobile-app": {
    title: "React Pocket Day",
    description: "Free Kompz Original React Pocket Day. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-newsletter": {
    title: "React The Margin",
    description: "Free Kompz Original React The Margin. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-conference": {
    title: "React Field Notes Conf",
    description: "Free Kompz Original React Field Notes Conf. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-architecture": {
    title: "React Atelier North",
    description: "Free Kompz Original React Atelier North. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-law": {
    title: "React Hale and Co",
    description: "Free Kompz Original React Hale and Co. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-charity": {
    title: "React Open Hands",
    description: "Free Kompz Original React Open Hands. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-job-board": {
    title: "React Rolecall",
    description: "Free Kompz Original React Rolecall. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-marketplace": {
    title: "React Stall Market",
    description: "Free Kompz Original React Stall Market. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-podcast": {
    title: "React Night Signal",
    description: "Free Kompz Original React Night Signal. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-devtools": {
    title: "React Forge CLI",
    description: "Free Kompz Original React Forge CLI. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-security": {
    title: "React Shieldline",
    description: "Free Kompz Original React Shieldline. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-logistics": {
    title: "React Lane Freight",
    description: "Free Kompz Original React Lane Freight. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-wedding": {
    title: "React Mira and Joel",
    description: "Free Kompz Original React Mira and Joel. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-cafe": {
    title: "React Kettle Room",
    description: "Free Kompz Original React Kettle Room. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-ai-product": {
    title: "React Lumen Agents",
    description: "Free Kompz Original React Lumen Agents. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-ecommerce": {
    title: "React Field Goods",
    description: "Free Kompz Original React Field Goods. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-fitness-studio": {
    title: "React Pulse House",
    description: "Free Kompz Original React Pulse House. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-course-school": {
    title: "React North School",
    description: "Free Kompz Original React North School. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-travel-desk": {
    title: "React Far Route",
    description: "Free Kompz Original React Far Route. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-photo-studio": {
    title: "React Still Room",
    description: "Free Kompz Original React Still Room. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-fashion-house": {
    title: "React Line House",
    description: "Free Kompz Original React Line House. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-admin-cloud": {
    title: "React Control Deck",
    description: "Free Kompz Original React Control Deck. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-blog-journal": {
    title: "React Plain Paper",
    description: "Free Kompz Original React Plain Paper. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-saas-ops": {
    title: "React Opslane",
    description: "Free Kompz Original React Opslane. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-health-app-site": {
    title: "React Calm Ward",
    description: "Free Kompz Original React Calm Ward. Live preview, copy-paste source and shadcn install.",
  },
  "tpl-music-label": {
    title: "React Low Tide",
    description: "Free Kompz Original React Low Tide. Live preview, copy-paste source and shadcn install.",
  },
  "arc-hero-lumen": {
    title: "React Arc Lumen Hero",
    description: "Free Arc UI (MIT) React Arc Lumen Hero. Live preview, copy-paste source and shadcn install.",
  },
  "arc-hero-relay": {
    title: "React Arc Relay Hero",
    description: "Free Arc UI (MIT) React Arc Relay Hero. Live preview, copy-paste source and shadcn install.",
  },
  "arc-hero-mesh": {
    title: "React Arc Mesh Hero",
    description: "Free Arc UI (MIT) React Arc Mesh Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-gradient-mesh": {
    title: "React Gradient Mesh Hero",
    description: "Free Kompz Original React Gradient Mesh Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-grid-spotlight": {
    title: "React Grid Spotlight Hero",
    description: "Free Kompz Original React Grid Spotlight Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-product-frame": {
    title: "React Product Frame Hero",
    description: "Free Kompz Original React Product Frame Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-rotating-words": {
    title: "React Rotating Words Hero",
    description: "Free Kompz Original React Rotating Words Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-video-stage": {
    title: "React Video Stage Hero",
    description: "Free Kompz Original React Video Stage Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-split-copy": {
    title: "React Split Copy Hero",
    description: "Free Kompz Original React Split Copy Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-centred-minimal": {
    title: "React Centred Minimal Hero",
    description: "Free Kompz Original React Centred Minimal Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-bento": {
    title: "React Bento Hero",
    description: "Free Kompz Original React Bento Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-tilt-card": {
    title: "React Tilt Card Hero",
    description: "Free Kompz Original React Tilt Card Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-marquee": {
    title: "React Marquee Hero",
    description: "Free Kompz Original React Marquee Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-search": {
    title: "React Search Hero",
    description: "Free Kompz Original React Search Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-waitlist": {
    title: "React Waitlist Hero",
    description: "Free Kompz Original React Waitlist Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-app-store": {
    title: "React App Store Hero",
    description: "Free Kompz Original React App Store Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-dashboard": {
    title: "React Dashboard Preview Hero",
    description: "Free Kompz Original React Dashboard Preview Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-testimonial": {
    title: "React Testimonial Hero",
    description: "Free Kompz Original React Testimonial Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-pricing": {
    title: "React Pricing Hero",
    description: "Free Kompz Original React Pricing Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-countdown": {
    title: "React Countdown Hero",
    description: "Free Kompz Original React Countdown Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-voice": {
    title: "React Voice Wave Hero",
    description: "Free Kompz Original React Voice Wave Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-terminal": {
    title: "React Terminal Hero",
    description: "Free Kompz Original React Terminal Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-orbit": {
    title: "React Orbit Hero",
    description: "Free Kompz Original React Orbit Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-stack": {
    title: "React Card Stack Hero",
    description: "Free Kompz Original React Card Stack Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-map": {
    title: "React Map Pins Hero",
    description: "Free Kompz Original React Map Pins Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-editorial": {
    title: "React Editorial Hero",
    description: "Free Kompz Original React Editorial Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-glass": {
    title: "React Glass Panel Hero",
    description: "Free Kompz Original React Glass Panel Hero. Live preview, copy-paste source and shadcn install.",
  },
  "hero-command": {
    title: "React Command Hero",
    description: "Free Kompz Original React Command Hero. Live preview, copy-paste source and shadcn install.",
  },
  "arc-faq-section": {
    title: "React Arc FAQ Section",
    description: "Free Arc UI (MIT) React Arc FAQ Section. Live preview, copy-paste source and shadcn install.",
  },
  "arc-stats-band": {
    title: "React Arc Stats Band",
    description: "Free Arc UI (MIT) React Arc Stats Band. Live preview, copy-paste source and shadcn install.",
  },
  "arc-changelog-feed": {
    title: "React Arc Changelog Feed",
    description: "Free Arc UI (MIT) React Arc Changelog Feed. Live preview, copy-paste source and shadcn install.",
  },
  "arc-contact-section": {
    title: "React Arc Contact Section",
    description: "Free Arc UI (MIT) React Arc Contact Section. Live preview, copy-paste source and shadcn install.",
  },
  "arc-blog-grid": {
    title: "React Arc Blog Grid",
    description: "Free Arc UI (MIT) React Arc Blog Grid. Live preview, copy-paste source and shadcn install.",
  },
  "arc-site-header": {
    title: "React Arc Site Header",
    description: "Free Arc UI (MIT) React Arc Site Header. Live preview, copy-paste source and shadcn install.",
  },
  "arc-site-footer": {
    title: "React Arc Site Footer",
    description: "Free Arc UI (MIT) React Arc Site Footer. Live preview, copy-paste source and shadcn install.",
  },
  "arc-cta-section": {
    title: "React Arc CTA Section",
    description: "Free Arc UI (MIT) React Arc CTA Section. Live preview, copy-paste source and shadcn install.",
  },
  "arc-newsletter-signup": {
    title: "React Arc Newsletter Signup",
    description: "Free Arc UI (MIT) React Arc Newsletter Signup. Live preview, copy-paste source and shadcn install.",
  },
  "arc-sign-in": {
    title: "React Arc Sign In",
    description: "Free Arc UI (MIT) React Arc Sign In. Live preview, copy-paste source and shadcn install.",
  },
  "arc-login-centered": {
    title: "React Arc Centered Login",
    description: "Free Arc UI (MIT) React Arc Centered Login. Live preview, copy-paste source and shadcn install.",
  },
  "arc-plan-comparison": {
    title: "React Arc Plan Comparison",
    description: "Free Arc UI (MIT) React Arc Plan Comparison. Live preview, copy-paste source and shadcn install.",
  },
  "arc-empty-states": {
    title: "React Arc Empty States",
    description: "Free Arc UI (MIT) React Arc Empty States. Live preview, copy-paste source and shadcn install.",
  },
  "arc-page-header": {
    title: "React Arc Page Header",
    description: "Free Arc UI (MIT) React Arc Page Header. Live preview, copy-paste source and shadcn install.",
  },
  "arc-cookie-consent": {
    title: "React Arc Cookie Consent",
    description: "Free Arc UI (MIT) React Arc Cookie Consent. Live preview, copy-paste source and shadcn install.",
  },
  "arc-announcement-bar": {
    title: "React Arc Announcement Bar",
    description: "Free Arc UI (MIT) React Arc Announcement Bar. Live preview, copy-paste source and shadcn install.",
  },
  "arc-notification-center": {
    title: "React Arc Notification Center",
    description: "Free Arc UI (MIT) React Arc Notification Center. Live preview, copy-paste source and shadcn install.",
  },
  "sec-navbar": {
    title: "React Site Navbar",
    description: "Free Kompz Original React Site Navbar. Live preview, copy-paste source and shadcn install.",
  },
  "sec-mega-menu": {
    title: "React Mega Menu",
    description: "Free Kompz Original React Mega Menu. Live preview, copy-paste source and shadcn install.",
  },
  "sec-feature-bento": {
    title: "React Feature Bento Grid",
    description: "Free Kompz Original React Feature Bento Grid. Live preview, copy-paste source and shadcn install.",
  },
  "sec-pricing-toggle": {
    title: "React Pricing Toggle Section",
    description: "Free Kompz Original React Pricing Toggle Section. Live preview, copy-paste source and shadcn install.",
  },
  "sec-testimonial-wall": {
    title: "React Testimonial Wall",
    description: "Free Kompz Original React Testimonial Wall. Live preview, copy-paste source and shadcn install.",
  },
  "sec-logo-cloud": {
    title: "React Logo Cloud",
    description: "Free Kompz Original React Logo Cloud. Live preview, copy-paste source and shadcn install.",
  },
  "sec-stats-band": {
    title: "React Stats Band",
    description: "Free Kompz Original React Stats Band. Live preview, copy-paste source and shadcn install.",
  },
  "sec-faq": {
    title: "React FAQ Accordion",
    description: "Free Kompz Original React FAQ Accordion. Live preview, copy-paste source and shadcn install.",
  },
  "sec-cta-band": {
    title: "React CTA Band",
    description: "Free Kompz Original React CTA Band. Live preview, copy-paste source and shadcn install.",
  },
  "sec-footer": {
    title: "React Site Footer",
    description: "Free Kompz Original React Site Footer. Live preview, copy-paste source and shadcn install.",
  },
  "sec-comparison": {
    title: "React Comparison Table",
    description: "Free Kompz Original React Comparison Table. Live preview, copy-paste source and shadcn install.",
  },
  "sec-team": {
    title: "React Team Section",
    description: "Free Kompz Original React Team Section. Live preview, copy-paste source and shadcn install.",
  },
  "sec-blog-grid": {
    title: "React Blog Grid",
    description: "Free Kompz Original React Blog Grid. Live preview, copy-paste source and shadcn install.",
  },
  "sec-gallery": {
    title: "React Gallery Section",
    description: "Free Kompz Original React Gallery Section. Live preview, copy-paste source and shadcn install.",
  },
  "sec-contact": {
    title: "React Contact Form",
    description: "Free Kompz Original React Contact Form. Live preview, copy-paste source and shadcn install.",
  },
  "sec-newsletter": {
    title: "React Newsletter Section",
    description: "Free Kompz Original React Newsletter Section. Live preview, copy-paste source and shadcn install.",
  },
  "sec-waitlist": {
    title: "React Waitlist Section",
    description: "Free Kompz Original React Waitlist Section. Live preview, copy-paste source and shadcn install.",
  },
  "sec-changelog": {
    title: "React Changelog Section",
    description: "Free Kompz Original React Changelog Section. Live preview, copy-paste source and shadcn install.",
  },
  "sec-roadmap": {
    title: "React Roadmap Section",
    description: "Free Kompz Original React Roadmap Section. Live preview, copy-paste source and shadcn install.",
  },
  "sec-integrations": {
    title: "React Integrations Grid",
    description: "Free Kompz Original React Integrations Grid. Live preview, copy-paste source and shadcn install.",
  },
  "sec-how-it-works": {
    title: "React How It Works",
    description: "Free Kompz Original React How It Works. Live preview, copy-paste source and shadcn install.",
  },
  "sec-onboarding": {
    title: "React Onboarding Flow",
    description: "Free Kompz Original React Onboarding Flow. Live preview, copy-paste source and shadcn install.",
  },
  "sec-auth-login": {
    title: "React Login Screen",
    description: "Free Kompz Original React Login Screen. Live preview, copy-paste source and shadcn install.",
  },
  "sec-auth-signup": {
    title: "React Signup Screen",
    description: "Free Kompz Original React Signup Screen. Live preview, copy-paste source and shadcn install.",
  },
  "sec-settings": {
    title: "React Settings Panel",
    description: "Free Kompz Original React Settings Panel. Live preview, copy-paste source and shadcn install.",
  },
  "sec-profile": {
    title: "React Profile Page",
    description: "Free Kompz Original React Profile Page. Live preview, copy-paste source and shadcn install.",
  },
  "sec-search-results": {
    title: "React Search Results",
    description: "Free Kompz Original React Search Results. Live preview, copy-paste source and shadcn install.",
  },
  "sec-empty-state": {
    title: "React Empty State",
    description: "Free Kompz Original React Empty State. Live preview, copy-paste source and shadcn install.",
  },
  "sec-404": {
    title: "React Not Found Page",
    description: "Free Kompz Original React Not Found Page. Live preview, copy-paste source and shadcn install.",
  },
  "sec-cookie": {
    title: "React Cookie Consent",
    description: "Free Kompz Original React Cookie Consent. Live preview, copy-paste source and shadcn install.",
  },
  "sec-banner": {
    title: "React Announcement Banner",
    description: "Free Kompz Original React Announcement Banner. Live preview, copy-paste source and shadcn install.",
  },
  "sec-command": {
    title: "React Command Results",
    description: "Free Kompz Original React Command Results. Live preview, copy-paste source and shadcn install.",
  },
  "kit-chat": {
    title: "React Chat App",
    description: "Free Kompz Original React Chat App. Live preview, copy-paste source and shadcn install.",
  },
  "kit-ai-assistant": {
    title: "React AI Assistant",
    description: "Free Kompz Original React AI Assistant. Live preview, copy-paste source and shadcn install.",
  },
  "kit-banking": {
    title: "React Banking App",
    description: "Free Kompz Original React Banking App. Live preview, copy-paste source and shadcn install.",
  },
  "kit-food-delivery": {
    title: "React Food Delivery App",
    description: "Free Kompz Original React Food Delivery App. Live preview, copy-paste source and shadcn install.",
  },
  "kit-fitness": {
    title: "React Fitness Tracker",
    description: "Free Kompz Original React Fitness Tracker. Live preview, copy-paste source and shadcn install.",
  },
  "kit-music": {
    title: "React Music Player",
    description: "Free Kompz Original React Music Player. Live preview, copy-paste source and shadcn install.",
  },
  "kit-photos": {
    title: "React Photo Gallery",
    description: "Free Kompz Original React Photo Gallery. Live preview, copy-paste source and shadcn install.",
  },
  "kit-social": {
    title: "React Social Feed",
    description: "Free Kompz Original React Social Feed. Live preview, copy-paste source and shadcn install.",
  },
  "kit-shop": {
    title: "React E-commerce App",
    description: "Free Kompz Original React E-commerce App. Live preview, copy-paste source and shadcn install.",
  },
  "kit-travel": {
    title: "React Travel Booking",
    description: "Free Kompz Original React Travel Booking. Live preview, copy-paste source and shadcn install.",
  },
  "kit-health": {
    title: "React Health App",
    description: "Free Kompz Original React Health App. Live preview, copy-paste source and shadcn install.",
  },
  "kit-finance-dash": {
    title: "React Finance Dashboard",
    description: "Free Kompz Original React Finance Dashboard. Live preview, copy-paste source and shadcn install.",
  },
  "kit-analytics": {
    title: "React Analytics Dashboard",
    description: "Free Kompz Original React Analytics Dashboard. Live preview, copy-paste source and shadcn install.",
  },
  "kit-crm": {
    title: "React CRM App",
    description: "Free Kompz Original React CRM App. Live preview, copy-paste source and shadcn install.",
  },
  "kit-projects": {
    title: "React Project Management",
    description: "Free Kompz Original React Project Management. Live preview, copy-paste source and shadcn install.",
  },
  "kit-calendar": {
    title: "React Calendar App",
    description: "Free Kompz Original React Calendar App. Live preview, copy-paste source and shadcn install.",
  },
  "kit-mail": {
    title: "React Mail Client",
    description: "Free Kompz Original React Mail Client. Live preview, copy-paste source and shadcn install.",
  },
  "kit-settings": {
    title: "React Settings App",
    description: "Free Kompz Original React Settings App. Live preview, copy-paste source and shadcn install.",
  },
  "kit-onboarding": {
    title: "React Onboarding Screens",
    description: "Free Kompz Original React Onboarding Screens. Live preview, copy-paste source and shadcn install.",
  },
  "kit-paywall": {
    title: "React Paywall Screen",
    description: "Free Kompz Original React Paywall Screen. Live preview, copy-paste source and shadcn install.",
  },
  "kit-wallet": {
    title: "React Wallet App",
    description: "Free Kompz Original React Wallet App. Live preview, copy-paste source and shadcn install.",
  },
  "kit-notes": {
    title: "React Notes App",
    description: "Free Kompz Original React Notes App. Live preview, copy-paste source and shadcn install.",
  },
};
