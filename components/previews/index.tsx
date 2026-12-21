import { type ComponentType, lazy, Suspense } from "react";

// Every preview is a client component dragging the library + motion with it.
// Lazy chunks keep a page's JS limited to the previews it actually renders.
// Prerendering waits for each chunk, so the HTML still has the preview.
function dynamic(load: () => Promise<ComponentType>): ComponentType {
  const Lazy = lazy(() => load().then((component) => ({ default: component })));
  return function Preview() {
    return (
      <Suspense fallback={null}>
        <Lazy />
      </Suspense>
    );
  };
}

export const previews: Record<string, ComponentType> = {
  "agents/komp-prompt-composer": dynamic(() =>
    import("./agents/komp-prompt-composer.preview").then((m) => m.KompPromptComposerPreview),
  ),
  "agents/komp-run-timeline": dynamic(() =>
    import("./agents/komp-run-timeline.preview").then((m) => m.KompRunTimelinePreview),
  ),
  "agents/komp-model-picker": dynamic(() =>
    import("./agents/komp-model-picker.preview").then((m) => m.KompModelPickerPreview),
  ),
  "agents/komp-handoff-card": dynamic(() =>
    import("./agents/komp-handoff-card.preview").then((m) => m.KompHandoffCardPreview),
  ),
  "blocks/komp-pricing-toggle": dynamic(() =>
    import("./blocks/komp-pricing-toggle.preview").then((m) => m.KompPricingTogglePreview),
  ),
  "blocks/komp-feature-bento": dynamic(() =>
    import("./blocks/komp-feature-bento.preview").then((m) => m.KompFeatureBentoPreview),
  ),
  "blocks/komp-waitlist-form": dynamic(() =>
    import("./blocks/komp-waitlist-form.preview").then((m) => m.KompWaitlistFormPreview),
  ),
  "motion/komp-spotlight-search": dynamic(() =>
    import("./motion/komp-spotlight-search.preview").then((m) => m.KompSpotlightSearchPreview),
  ),
  "motion/komp-segmented": dynamic(() =>
    import("./motion/komp-segmented.preview").then((m) => m.KompSegmentedPreview),
  ),
  "micro-interactions/komp-heart-burst": dynamic(() =>
    import("./micro-interactions/komp-heart-burst.preview").then((m) => m.KompHeartBurstPreview),
  ),
  "blocks/komp-hero-aurora": dynamic(() =>
    import("./blocks/komp-hero-aurora.preview").then((m) => m.KompHeroAuroraPreview),
  ),
  "blocks/komp-hero-stats": dynamic(() =>
    import("./blocks/komp-hero-stats.preview").then((m) => m.KompHeroStatsPreview),
  ),
  "charts/evil-area-chart": dynamic(() =>
    import("./charts/evil-area-chart.preview").then((m) => m.EvilAreaChartPreview),
  ),
  "charts/evil-radar-chart": dynamic(() =>
    import("./charts/evil-radar-chart.preview").then((m) => m.EvilRadarChartPreview),
  ),
  "charts/evil-heatmap-chart": dynamic(() =>
    import("./charts/evil-heatmap-chart.preview").then((m) => m.EvilHeatmapChartPreview),
  ),
  "charts/evil-radial-chart": dynamic(() =>
    import("./charts/evil-radial-chart.preview").then((m) => m.EvilRadialChartPreview),
  ),
  "charts/arc-waffle-chart": dynamic(() =>
    import("./charts/arc-waffle-chart.preview").then((m) => m.ArcWaffleChartPreview),
  ),
  "charts/arc-ridgeline": dynamic(() =>
    import("./charts/arc-ridgeline.preview").then((m) => m.ArcRidgelinePreview),
  ),
  "charts/arc-brush-chart": dynamic(() =>
    import("./charts/arc-brush-chart.preview").then((m) => m.ArcBrushChartPreview),
  ),
  "charts/arc-streamgraph": dynamic(() =>
    import("./charts/arc-streamgraph.preview").then((m) => m.ArcStreamgraphPreview),
  ),
  "charts/arc-slope-chart": dynamic(() =>
    import("./charts/arc-slope-chart.preview").then((m) => m.ArcSlopeChartPreview),
  ),
  "motion/arc-signature-pad": dynamic(() =>
    import("./motion/arc-signature-pad.preview").then((m) => m.ArcSignaturePadPreview),
  ),
  "motion/arc-expanding-search": dynamic(() =>
    import("./motion/arc-expanding-search.preview").then((m) => m.ArcExpandingSearchPreview),
  ),
  "motion/arc-countdown": dynamic(() =>
    import("./motion/arc-countdown.preview").then((m) => m.ArcCountdownPreview),
  ),
  "motion/arc-slot-text": dynamic(() =>
    import("./motion/arc-slot-text.preview").then((m) => m.ArcSlotTextPreview),
  ),
  "motion/arc-ruler-slider": dynamic(() =>
    import("./motion/arc-ruler-slider.preview").then((m) => m.ArcRulerSliderPreview),
  ),
  "motion/arc-json-viewer": dynamic(() =>
    import("./motion/arc-json-viewer.preview").then((m) => m.ArcJsonViewerPreview),
  ),
  "motion/arc-text-shimmer": dynamic(() =>
    import("./motion/arc-text-shimmer.preview").then((m) => m.ArcTextShimmerPreview),
  ),
  "motion/arc-in-view-title": dynamic(() =>
    import("./motion/arc-in-view-title.preview").then((m) => m.ArcInViewTitlePreview),
  ),
  "motion/arc-reorderable-list": dynamic(() =>
    import("./motion/arc-reorderable-list.preview").then((m) => m.ArcReorderableListPreview),
  ),
  "blocks/arc-billing-toggle": dynamic(() =>
    import("./blocks/arc-billing-toggle.preview").then((m) => m.ArcBillingTogglePreview),
  ),
  "micro-interactions/arc-icon-morph": dynamic(() =>
    import("./micro-interactions/arc-icon-morph.preview").then((m) => m.ArcIconMorphPreview),
  ),
  "micro-interactions/arc-swipe-actions": dynamic(() =>
    import("./micro-interactions/arc-swipe-actions.preview").then((m) => m.ArcSwipeActionsPreview),
  ),
  "micro-interactions/arc-confirm-morph": dynamic(() =>
    import("./micro-interactions/arc-confirm-morph.preview").then((m) => m.ArcConfirmMorphPreview),
  ),
  "agents/arc-usage-meter": dynamic(() =>
    import("./agents/arc-usage-meter.preview").then((m) => m.ArcUsageMeterPreview),
  ),
  "blocks/arc-metric-card": dynamic(() =>
    import("./blocks/arc-metric-card.preview").then((m) => m.ArcMetricCardPreview),
  ),
  "blocks/arc-onboarding-checklist": dynamic(() =>
    import("./blocks/arc-onboarding-checklist.preview").then((m) => m.ArcOnboardingChecklistPreview),
  ),
  "blocks/arc-comparison-table": dynamic(() =>
    import("./blocks/arc-comparison-table.preview").then((m) => m.ArcComparisonTablePreview),
  ),
  "agents/bencho-generate": dynamic(() =>
    import("./agents/bencho-generate.preview").then((m) => m.BenchoGeneratePreview),
  ),
  "motion/bencho-ascii-wake": dynamic(() =>
    import("./motion/bencho-ascii-wake.preview").then((m) => m.BenchoAsciiWakePreview),
  ),
  "micro-interactions/bencho-slide-confirm": dynamic(() =>
    import("./micro-interactions/bencho-slide-confirm.preview").then((m) => m.BenchoSlideConfirmPreview),
  ),
  "charts/bencho-stacked-bars": dynamic(() =>
    import("./charts/bencho-stacked-bars.preview").then((m) => m.BenchoStackedBarsPreview),
  ),
  "motion/bencho-heat-word": dynamic(() =>
    import("./motion/bencho-heat-word.preview").then((m) => m.BenchoHeatWordPreview),
  ),
  "blocks/bencho-step-player": dynamic(() =>
    import("./blocks/bencho-step-player.preview").then((m) => m.BenchoStepPlayerPreview),
  ),
  "motion/bencho-time-scrubber": dynamic(() =>
    import("./motion/bencho-time-scrubber.preview").then((m) => m.BenchoTimeScrubberPreview),
  ),
  "blocks/bencho-todo-tower": dynamic(() =>
    import("./blocks/bencho-todo-tower.preview").then((m) => m.BenchoTodoTowerPreview),
  ),
  "motion/bencho-magnet-select": dynamic(() =>
    import("./motion/bencho-magnet-select.preview").then((m) => m.BenchoMagnetSelectPreview),
  ),
  "agents/bencho-action-node": dynamic(() =>
    import("./agents/bencho-action-node.preview").then((m) => m.BenchoActionNodePreview),
  ),
  "blocks/bencho-asset-swap": dynamic(() =>
    import("./blocks/bencho-asset-swap.preview").then((m) => m.BenchoAssetSwapPreview),
  ),
  "blocks/bencho-card-swap": dynamic(() =>
    import("./blocks/bencho-card-swap.preview").then((m) => m.BenchoCardSwapPreview),
  ),
  "charts/bencho-budget-donut": dynamic(() =>
    import("./charts/bencho-budget-donut.preview").then((m) => m.BenchoBudgetDonutPreview),
  ),
  "motion/bencho-image-accordion": dynamic(() =>
    import("./motion/bencho-image-accordion.preview").then((m) => m.BenchoImageAccordionPreview),
  ),
  "motion/date-picker": dynamic(() =>
    import("./motion/date-picker.preview").then((m) => m.DatePickerPreview),
  ),
  "motion/filter-menu": dynamic(() =>
    import("./motion/filter-menu.preview").then((m) => m.FilterMenuPreview),
  ),
  "motion/form-field": dynamic(() =>
    import("./motion/form-field.preview").then((m) => m.FormFieldPreview),
  ),
  "micro-interactions/hover-card": dynamic(() =>
    import("./micro-interactions/hover-card.preview").then((m) => m.HoverCardPreview),
  ),
  "motion/kbd": dynamic(() =>
    import("./motion/kbd.preview").then((m) => m.KbdPreview),
  ),
  "blocks/profile-menu": dynamic(() =>
    import("./blocks/profile-menu.preview").then((m) => m.ProfileMenuPreview),
  ),
  "motion/resizable": dynamic(() =>
    import("./motion/resizable.preview").then((m) => m.ResizablePreview),
  ),
  "motion/scroll-area": dynamic(() =>
    import("./motion/scroll-area.preview").then((m) => m.ScrollAreaPreview),
  ),
  "motion/separator": dynamic(() =>
    import("./motion/separator.preview").then((m) => m.SeparatorPreview),
  ),
  "motion/text-area": dynamic(() =>
    import("./motion/text-area.preview").then((m) => m.TextAreaPreview),
  ),
  "motion/time-picker": dynamic(() =>
    import("./motion/time-picker.preview").then((m) => m.TimePickerPreview),
  ),
  "blocks/tips-panel": dynamic(() =>
    import("./blocks/tips-panel.preview").then((m) => m.TipsPanelPreview),
  ),
  "motion/cover-flow": dynamic(() =>
    import("./motion/cover-flow.preview").then((m) => m.CoverFlowPreview),
  ),
  "motion/empty-calendar": dynamic(() =>
    import("./motion/empty-calendar.preview").then((m) => m.EmptyCalendarPreview),
  ),
  "motion/frost-cloud": dynamic(() =>
    import("./motion/frost-cloud.preview").then((m) => m.FrostCloudPreview),
  ),
  "motion/glow-cloud": dynamic(() =>
    import("./motion/glow-cloud.preview").then((m) => m.GlowCloudPreview),
  ),
  "motion/integration-beam": dynamic(() =>
    import("./motion/integration-beam.preview").then((m) => m.IntegrationBeamPreview),
  ),
  "motion/integration-grid": dynamic(() =>
    import("./motion/integration-grid.preview").then((m) => m.IntegrationGridPreview),
  ),
  "motion/layer-stack": dynamic(() =>
    import("./motion/layer-stack.preview").then((m) => m.LayerStackPreview),
  ),
  "motion/logo-cluster": dynamic(() =>
    import("./motion/logo-cluster.preview").then((m) => m.LogoClusterPreview),
  ),
  "motion/region-dach": dynamic(() =>
    import("./motion/region-dach.preview").then((m) => m.RegionDachPreview),
  ),
  "motion/side-folder": dynamic(() =>
    import("./motion/side-folder.preview").then((m) => m.SideFolderPreview),
  ),
  "motion/tab-overload": dynamic(() =>
    import("./motion/tab-overload.preview").then((m) => m.TabOverloadPreview),
  ),
  "agents/agent-team": dynamic(() =>
    import("./agents/agent-team.preview").then((m) => m.AgentTeamPreview),
  ),
  "agents/enrichment-orbit": dynamic(() =>
    import("./agents/enrichment-orbit.preview").then((m) => m.EnrichmentOrbitPreview),
  ),
  "agents/ghosted-chat": dynamic(() =>
    import("./agents/ghosted-chat.preview").then((m) => m.GhostedChatPreview),
  ),
  "agents/lead-sourcing": dynamic(() =>
    import("./agents/lead-sourcing.preview").then((m) => m.LeadSourcingPreview),
  ),
  "agents/model-orbit": dynamic(() =>
    import("./agents/model-orbit.preview").then((m) => m.ModelOrbitPreview),
  ),
  "agents/model-wheel": dynamic(() =>
    import("./agents/model-wheel.preview").then((m) => m.ModelWheelPreview),
  ),
  "agents/team-invite": dynamic(() =>
    import("./agents/team-invite.preview").then((m) => m.TeamInvitePreview),
  ),
  "motion/number-ticker": dynamic(() =>
    import("./motion/number-ticker.preview").then((m) => m.NumberTickerPreview),
  ),
  "motion/text-reveal": dynamic(() =>
    import("./motion/text-reveal.preview").then((m) => m.TextRevealPreview),
  ),
  "motion/skeleton": dynamic(() =>
    import("./motion/skeleton.preview").then((m) => m.SkeletonPreview),
  ),
  "motion/empty-state": dynamic(() =>
    import("./motion/empty-state.preview").then((m) => m.EmptyStatePreview),
  ),
  "motion/shimmer-loader": dynamic(() =>
    import("./motion/shimmer-loader.preview").then((m) => m.ShimmerLoaderPreview),
  ),
  "motion/grid-background": dynamic(() =>
    import("./motion/grid-background.preview").then((m) => m.GridBackgroundPreview),
  ),
  "agents/message-actions": dynamic(() =>
    import("./agents/message-actions.preview").then((m) => m.MessageActionsPreview),
  ),
  "agents/progress-tracker": dynamic(() =>
    import("./agents/progress-tracker.preview").then((m) => m.ProgressTrackerPreview),
  ),
  "agents/smart-recommendation": dynamic(() =>
    import("./agents/smart-recommendation.preview").then((m) => m.SmartRecommendationPreview),
  ),
  "agents/email-draft": dynamic(() =>
    import("./agents/email-draft.preview").then((m) => m.EmailDraftPreview),
  ),
  "agents/change-summary": dynamic(() =>
    import("./agents/change-summary.preview").then((m) => m.ChangeSummaryPreview),
  ),
  "agents/comment-thread": dynamic(() =>
    import("./agents/comment-thread.preview").then((m) => m.CommentThreadPreview),
  ),
  "blocks/designbookmark-bottom-bar": dynamic(() =>
    import("./blocks/designbookmark-bottom-bar.preview").then((m) => m.DesignbookmarkBottomBarPreview),
  ),
  "micro-interactions/designbookmark-checkbox-list": dynamic(() =>
    import("./micro-interactions/designbookmark-checkbox-list.preview").then((m) => m.DesignbookmarkCheckboxListPreview),
  ),
  "micro-interactions/designbookmark-command-button": dynamic(() =>
    import("./micro-interactions/designbookmark-command-button.preview").then((m) => m.DesignbookmarkCommandButtonPreview),
  ),
  "micro-interactions/designbookmark-copy-button": dynamic(() =>
    import("./micro-interactions/designbookmark-copy-button.preview").then((m) => m.DesignbookmarkCopyButtonPreview),
  ),
  "blocks/designbookmark-dynamic-menu": dynamic(() =>
    import("./blocks/designbookmark-dynamic-menu.preview").then((m) => m.DesignbookmarkDynamicMenuPreview),
  ),
  "blocks/designbookmark-expand-card": dynamic(() =>
    import("./blocks/designbookmark-expand-card.preview").then((m) => m.DesignbookmarkExpandCardPreview),
  ),
  "blocks/designbookmark-fan-cards": dynamic(() =>
    import("./blocks/designbookmark-fan-cards.preview").then((m) => m.DesignbookmarkFanCardsPreview),
  ),
  "micro-interactions/designbookmark-follow-avatar": dynamic(() =>
    import("./micro-interactions/designbookmark-follow-avatar.preview").then((m) => m.DesignbookmarkFollowAvatarPreview),
  ),
  "agents/designbookmark-ghost-suggestion": dynamic(() =>
    import("./agents/designbookmark-ghost-suggestion.preview").then((m) => m.DesignbookmarkGhostSuggestionPreview),
  ),
  "micro-interactions/designbookmark-goo-menu": dynamic(() =>
    import("./micro-interactions/designbookmark-goo-menu.preview").then((m) => m.DesignbookmarkGooMenuPreview),
  ),
  "motion/designbookmark-goo-morph": dynamic(() =>
    import("./motion/designbookmark-goo-morph.preview").then((m) => m.DesignbookmarkGooMorphPreview),
  ),
  "micro-interactions/designbookmark-hold-button": dynamic(() =>
    import("./micro-interactions/designbookmark-hold-button.preview").then((m) => m.DesignbookmarkHoldButtonPreview),
  ),
  "micro-interactions/designbookmark-jelly-slider": dynamic(() =>
    import("./micro-interactions/designbookmark-jelly-slider.preview").then((m) => m.DesignbookmarkJellySliderPreview),
  ),
  "motion/designbookmark-lens-paragraph": dynamic(() =>
    import("./motion/designbookmark-lens-paragraph.preview").then((m) => m.DesignbookmarkLensParagraphPreview),
  ),
  "micro-interactions/designbookmark-like-burst": dynamic(() =>
    import("./micro-interactions/designbookmark-like-burst.preview").then((m) => m.DesignbookmarkLikeBurstPreview),
  ),
  "micro-interactions/designbookmark-loading-success": dynamic(() =>
    import("./micro-interactions/designbookmark-loading-success.preview").then((m) => m.DesignbookmarkLoadingSuccessPreview),
  ),
  "micro-interactions/designbookmark-magnetic-button": dynamic(() =>
    import("./micro-interactions/designbookmark-magnetic-button.preview").then((m) => m.DesignbookmarkMagneticButtonPreview),
  ),
  "micro-interactions/designbookmark-number-stepper": dynamic(() =>
    import("./micro-interactions/designbookmark-number-stepper.preview").then((m) => m.DesignbookmarkNumberStepperPreview),
  ),
  "motion/designbookmark-odometer": dynamic(() =>
    import("./motion/designbookmark-odometer.preview").then((m) => m.DesignbookmarkOdometerPreview),
  ),
  "micro-interactions/designbookmark-otp-code": dynamic(() =>
    import("./micro-interactions/designbookmark-otp-code.preview").then((m) => m.DesignbookmarkOtpCodePreview),
  ),
  "micro-interactions/designbookmark-padlock-save": dynamic(() =>
    import("./micro-interactions/designbookmark-padlock-save.preview").then((m) => m.DesignbookmarkPadlockSavePreview),
  ),
  "blocks/designbookmark-pagination-dots": dynamic(() =>
    import("./blocks/designbookmark-pagination-dots.preview").then((m) => m.DesignbookmarkPaginationDotsPreview),
  ),
  "blocks/designbookmark-parallax-ticket": dynamic(() =>
    import("./blocks/designbookmark-parallax-ticket.preview").then((m) => m.DesignbookmarkParallaxTicketPreview),
  ),
  "micro-interactions/designbookmark-password-strength": dynamic(() =>
    import("./micro-interactions/designbookmark-password-strength.preview").then((m) => m.DesignbookmarkPasswordStrengthPreview),
  ),
  "blocks/designbookmark-profile-card": dynamic(() =>
    import("./blocks/designbookmark-profile-card.preview").then((m) => m.DesignbookmarkProfileCardPreview),
  ),
  "agents/designbookmark-prompt-box": dynamic(() =>
    import("./agents/designbookmark-prompt-box.preview").then((m) => m.DesignbookmarkPromptBoxPreview),
  ),
  "blocks/designbookmark-pull-refresh": dynamic(() =>
    import("./blocks/designbookmark-pull-refresh.preview").then((m) => m.DesignbookmarkPullRefreshPreview),
  ),
  "micro-interactions/designbookmark-range-slider": dynamic(() =>
    import("./micro-interactions/designbookmark-range-slider.preview").then((m) => m.DesignbookmarkRangeSliderPreview),
  ),
  "motion/designbookmark-read-along": dynamic(() =>
    import("./motion/designbookmark-read-along.preview").then((m) => m.DesignbookmarkReadAlongPreview),
  ),
  "motion/designbookmark-roll-links": dynamic(() =>
    import("./motion/designbookmark-roll-links.preview").then((m) => m.DesignbookmarkRollLinksPreview),
  ),
  "blocks/designbookmark-rubber-dock": dynamic(() =>
    import("./blocks/designbookmark-rubber-dock.preview").then((m) => m.DesignbookmarkRubberDockPreview),
  ),
  "motion/designbookmark-sand-timeout": dynamic(() =>
    import("./motion/designbookmark-sand-timeout.preview").then((m) => m.DesignbookmarkSandTimeoutPreview),
  ),
  "motion/designbookmark-scramble-text": dynamic(() =>
    import("./motion/designbookmark-scramble-text.preview").then((m) => m.DesignbookmarkScrambleTextPreview),
  ),
  "blocks/designbookmark-segmented-control": dynamic(() =>
    import("./blocks/designbookmark-segmented-control.preview").then((m) => m.DesignbookmarkSegmentedControlPreview),
  ),
  "blocks/designbookmark-sidebar-collapse": dynamic(() =>
    import("./blocks/designbookmark-sidebar-collapse.preview").then((m) => m.DesignbookmarkSidebarCollapsePreview),
  ),
  "micro-interactions/designbookmark-springy-input": dynamic(() =>
    import("./micro-interactions/designbookmark-springy-input.preview").then((m) => m.DesignbookmarkSpringyInputPreview),
  ),
  "micro-interactions/designbookmark-star-rating": dynamic(() =>
    import("./micro-interactions/designbookmark-star-rating.preview").then((m) => m.DesignbookmarkStarRatingPreview),
  ),
  "blocks/designbookmark-stat-card": dynamic(() =>
    import("./blocks/designbookmark-stat-card.preview").then((m) => m.DesignbookmarkStatCardPreview),
  ),
  "blocks/designbookmark-step-progress": dynamic(() =>
    import("./blocks/designbookmark-step-progress.preview").then((m) => m.DesignbookmarkStepProgressPreview),
  ),
  "agents/designbookmark-streaming-reply": dynamic(() =>
    import("./agents/designbookmark-streaming-reply.preview").then((m) => m.DesignbookmarkStreamingReplyPreview),
  ),
  "blocks/designbookmark-swipe-deck": dynamic(() =>
    import("./blocks/designbookmark-swipe-deck.preview").then((m) => m.DesignbookmarkSwipeDeckPreview),
  ),
  "blocks/designbookmark-tab-pill": dynamic(() =>
    import("./blocks/designbookmark-tab-pill.preview").then((m) => m.DesignbookmarkTabPillPreview),
  ),
  "micro-interactions/designbookmark-tag-input": dynamic(() =>
    import("./micro-interactions/designbookmark-tag-input.preview").then((m) => m.DesignbookmarkTagInputPreview),
  ),
  "micro-interactions/designbookmark-toggle-switch": dynamic(() =>
    import("./micro-interactions/designbookmark-toggle-switch.preview").then((m) => m.DesignbookmarkToggleSwitchPreview),
  ),
  "motion/designbookmark-weight-wave": dynamic(() =>
    import("./motion/designbookmark-weight-wave.preview").then((m) => m.DesignbookmarkWeightWavePreview),
  ),
  "motion/designbookmark-word-roll": dynamic(() =>
    import("./motion/designbookmark-word-roll.preview").then((m) => m.DesignbookmarkWordRollPreview),
  ),
  "motion/libraries-border-beam": dynamic(() =>
    import("./motion/libraries-border-beam.preview").then((m) => m.LibrariesBorderBeamPreview),
  ),
  "agents/libraries-bot-avatars": dynamic(() =>
    import("./agents/libraries-bot-avatars.preview").then((m) => m.LibrariesBotAvatarsPreview),
  ),
  "agents/libraries-img-fx": dynamic(() =>
    import("./agents/libraries-img-fx.preview").then((m) => m.LibrariesImgFxPreview),
  ),
  "agents/libraries-thinking-orbs": dynamic(() =>
    import("./agents/libraries-thinking-orbs.preview").then((m) => m.LibrariesThinkingOrbsPreview),
  ),
  "agents/libraries-voice-glow": dynamic(() =>
    import("./agents/libraries-voice-glow.preview").then((m) => m.LibrariesVoiceGlowPreview),
  ),
  "agents/libraries-voice-ring": dynamic(() =>
    import("./agents/libraries-voice-ring.preview").then((m) => m.LibrariesVoiceRingPreview),
  ),
  "motion/arc-card-stack": dynamic(() =>
    import("./motion/arc-card-stack.preview").then((m) => m.ArcCardStackPreview),
  ),
  "motion/arc-expandable-card": dynamic(() =>
    import("./motion/arc-expandable-card.preview").then((m) => m.ArcExpandableCardPreview),
  ),
  "motion/arc-image-compare": dynamic(() =>
    import("./motion/arc-image-compare.preview").then((m) => m.ArcImageComparePreview),
  ),
  "motion/arc-text-reveal": dynamic(() =>
    import("./motion/arc-text-reveal.preview").then((m) => m.ArcTextRevealPreview),
  ),
  "motion/affect-notification-stack": dynamic(() =>
    import("./motion/affect-notification-stack.preview").then((m) => m.AffectNotificationStackPreview),
  ),
  "micro-interactions/arc-copy-button": dynamic(() =>
    import("./micro-interactions/arc-copy-button.preview").then((m) => m.ArcCopyButtonPreview),
  ),
  "micro-interactions/arc-hold-to-confirm": dynamic(() =>
    import("./micro-interactions/arc-hold-to-confirm.preview").then((m) => m.ArcHoldToConfirmPreview),
  ),
  "micro-interactions/arc-elastic-slider": dynamic(() =>
    import("./micro-interactions/arc-elastic-slider.preview").then((m) => m.ArcElasticSliderPreview),
  ),
  "micro-interactions/arc-rating": dynamic(() =>
    import("./micro-interactions/arc-rating.preview").then((m) => m.ArcRatingPreview),
  ),
  "micro-interactions/reaction-bar": dynamic(() =>
    import("./micro-interactions/reaction-bar.preview").then((m) => m.ReactionBarPreview),
  ),
  "blocks/testimonial-wall": dynamic(() =>
    import("./blocks/testimonial-wall.preview").then((m) => m.TestimonialWallPreview),
  ),
  "blocks/logo-marquee": dynamic(() =>
    import("./blocks/logo-marquee.preview").then((m) => m.LogoMarqueePreview),
  ),
  "agents/tool-call-card": dynamic(() =>
    import("./agents/tool-call-card.preview").then((m) => m.ToolCallCardPreview),
  ),
  "agents/decision-inbox": dynamic(() =>
    import("./agents/decision-inbox.preview").then((m) => m.DecisionInboxPreview),
  ),
  "agents/thinking-loader": dynamic(() =>
    import("./agents/thinking-loader.preview").then((m) => m.ThinkingLoaderPreview),
  ),
  "agents/arc-chat-thread": dynamic(() =>
    import("./agents/arc-chat-thread.preview").then((m) => m.ArcChatThreadPreview),
  ),
  "charts/arc-bar-chart": dynamic(() =>
    import("./charts/arc-bar-chart.preview").then((m) => m.ArcBarChartPreview),
  ),
  "charts/arc-donut-chart": dynamic(() =>
    import("./charts/arc-donut-chart.preview").then((m) => m.ArcDonutChartPreview),
  ),
  "charts/arc-gauge": dynamic(() =>
    import("./charts/arc-gauge.preview").then((m) => m.ArcGaugePreview),
  ),
  "charts/arc-sparkline": dynamic(() =>
    import("./charts/arc-sparkline.preview").then((m) => m.ArcSparklinePreview),
  ),
  "motion/uiverse-notification-card": dynamic(() =>
    import("./motion/uiverse-notification-card.preview").then((m) => m.UiverseNotificationCardPreview),
  ),
  "motion/bookshelf": dynamic(() =>
    import("./motion/bookshelf.preview").then((m) => m.BookshelfPreview),
  ),
  "motion/dropdown-menu": dynamic(() =>
    import("./motion/dropdown-menu.preview").then((m) => m.DropdownMenuPreview),
  ),
  "motion/before-after-slider": dynamic(() =>
    import("./motion/before-after-slider.preview").then((m) => m.BeforeAfterSliderPreview),
  ),
  "motion/alert": dynamic(() =>
    import("./motion/alert.preview").then((m) => m.AlertPreview),
  ),
  "motion/collapsible": dynamic(() =>
    import("./motion/collapsible.preview").then((m) => m.CollapsiblePreview),
  ),
  "motion/aspect-ratio": dynamic(() =>
    import("./motion/aspect-ratio.preview").then((m) => m.AspectRatioPreview),
  ),
  "motion/timeline": dynamic(() =>
    import("./motion/timeline.preview").then((m) => m.TimelinePreview),
  ),
  "motion/arc-picker": dynamic(() =>
    import("./motion/arc-picker.preview").then((m) => m.ArcPickerPreview),
  ),
  "agents/voice-orb": dynamic(() =>
    import("./agents/voice-orb.preview").then((m) => m.VoiceOrbPreview),
  ),
  "agents/voice-note": dynamic(() =>
    import("./agents/voice-note.preview").then((m) => m.VoiceNotePreview),
  ),
  "agents/context-meter": dynamic(() =>
    import("./agents/context-meter.preview").then((m) => m.ContextMeterPreview),
  ),
  "motion/sortable-stack": dynamic(() =>
    import("./motion/sortable-stack.preview").then((m) => m.SortableListPreview),
  ),
  "motion/morphing-lightbox": dynamic(() =>
    import("./motion/morphing-lightbox.preview").then((m) => m.MorphingLightboxPreview),
  ),
  "motion/image-viewer": dynamic(() =>
    import("./motion/morphing-lightbox.preview").then((m) => m.MorphingLightboxPreview),
  ),
  "motion/date-range-picker": dynamic(() =>
    import("./motion/date-range-picker.preview").then((m) => m.DateRangePickerPreview),
  ),
  "motion/card": dynamic(() =>
    import("./motion/card.preview").then((m) => m.CardPreview),
  ),
  "motion/color-picker": dynamic(() =>
    import("./motion/color-picker.preview").then((m) => m.ColorPickerPreview),
  ),
  "motion/pagination": dynamic(() =>
    import("./motion/pagination.preview").then((m) => m.PaginationPreview),
  ),
  "motion/avatar-group": dynamic(() =>
    import("./motion/avatar-group.preview").then((m) => m.AvatarGroupPreview),
  ),
  "motion/color-selector": dynamic(() =>
    import("./motion/color-selector.preview").then((m) => m.ColorSelectorPreview),
  ),
  "motion/breadcrumb": dynamic(() =>
    import("./motion/breadcrumb.preview").then((m) => m.BreadcrumbPreview),
  ),
  "agents/chat-app": dynamic(() =>
    import("./agents/chat-app.preview").then(
      (m) => m.ChatAppPreview,
    ),
  ),
  "agents/ai-sidebar": dynamic(() =>
    import("./agents/ai-sidebar.preview").then((m) => m.AISidebarPreview),
  ),
  "agents/message-bubble": dynamic(() =>
    import("./agents/message-bubble.preview").then(
      (m) => m.MessageBubblePreview,
    ),
  ),
  "agents/message-bubble-avatars": dynamic(() =>
    import("./agents/message-bubble-avatars.preview").then(
      (m) => m.MessageBubbleAvatarsPreview,
    ),
  ),
  "agents/message-bubble-collapsible": dynamic(() =>
    import("./agents/message-bubble-collapsible.preview").then(
      (m) => m.MessageBubbleCollapsiblePreview,
    ),
  ),
  "agents/message": dynamic(() =>
    import("./agents/message.preview").then((m) => m.MessagePreview),
  ),
  "agents/message-scroller": dynamic(() =>
    import("./agents/message-scroller.preview").then(
      (m) => m.MessageScrollerPreview,
    ),
  ),
  "agents/prompt-input": dynamic(() =>
    import("./agents/prompt-input.preview").then((m) => m.PromptInputPreview),
  ),
  "agents/todo-list": dynamic(() =>
    import("./agents/todo-list.preview").then((m) => m.TodoListPreview),
  ),
  "agents/code-block": dynamic(() =>
    import("./agents/code-block.preview").then((m) => m.CodeBlockPreview),
  ),
  "agents/approval-card-question": dynamic(() =>
    import("./agents/approval-card-question.preview").then(
      (m) => m.ApprovalCardQuestionPreview,
    ),
  ),
  "agents/approval-card-review": dynamic(() =>
    import("./agents/approval-card-review.preview").then(
      (m) => m.ApprovalCardReviewPreview,
    ),
  ),
  "agents/tool-result-terminal": dynamic(() =>
    import("./agents/tool-result-terminal.preview").then(
      (m) => m.ToolResultTerminalPreview,
    ),
  ),
  "agents/file-diff": dynamic(() =>
    import("./agents/file-diff.preview").then((m) => m.FileDiffPreview),
  ),
  "agents/tool-result-request": dynamic(() =>
    import("./agents/tool-result-request.preview").then(
      (m) => m.ToolResultRequestPreview,
    ),
  ),
  "agents/streaming-response": dynamic(() =>
    import("./agents/streaming-response.preview").then(
      (m) => m.StreamingResponsePreview,
    ),
  ),
  "agents/image-generation": dynamic(() =>
    import("./agents/image-generation.preview").then(
      (m) => m.ImageGenerationPreview,
    ),
  ),
  "agents/tool-approval": dynamic(() =>
    import("./agents/tool-approval.preview").then(
      (m) => m.ToolApprovalPreview,
    ),
  ),
  "agents/citations": dynamic(() =>
    import("./agents/citations.preview").then((m) => m.CitationsPreview),
  ),
  "agents/agent-activity-text": dynamic(() =>
    import("./agents/agent-activity-text.preview").then(
      (m) => m.AgentActivityTextPreview,
    ),
  ),
  "agents/agent-activity-steps": dynamic(() =>
    import("./agents/agent-activity-steps.preview").then(
      (m) => m.AgentActivityStepsPreview,
    ),
  ),
  "agents/agent-activity-search": dynamic(() =>
    import("./agents/agent-activity-search.preview").then(
      (m) => m.AgentActivitySearchPreview,
    ),
  ),
  "agents/agent-activity-tools": dynamic(() =>
    import("./agents/agent-activity-tools.preview").then(
      (m) => m.AgentActivityToolsPreview,
    ),
  ),
  "agents/agent-activity-mixed": dynamic(() =>
    import("./agents/agent-activity.preview").then(
      (m) => m.AgentActivityMixedPreview,
    ),
  ),
  "agents/agent-trace": dynamic(() =>
    import("./agents/agent-trace.preview").then((m) => m.AgentTracePreview),
  ),
  "agents/thinking-shimmer": dynamic(() =>
    import("./agents/thinking-shimmer.preview").then(
      (m) => m.ThinkingShimmerPreview,
    ),
  ),
  "agents/agent-progress": dynamic(() =>
    import("./agents/agent-progress.preview").then(
      (m) => m.AgentProgressPreview,
    ),
  ),
  "agents/reasoning-text": dynamic(() =>
    import("./agents/reasoning-text.preview").then(
      (m) => m.ReasoningTextPreview,
    ),
  ),
  "blocks/infinite-masonry": dynamic(() =>
    import("./blocks/infinite-masonry.preview").then(
      (m) => m.InfiniteMasonryPreview,
    ),
  ),
  "blocks/notification-stack": dynamic(() =>
    import("./blocks/notification-stack.preview").then(
      (m) => m.NotificationStackPreview,
    ),
  ),
  "blocks/project-folder": dynamic(() =>
    import("./blocks/project-folder.preview").then(
      (m) => m.ProjectFolderPreview,
    ),
  ),
  "blocks/card-folder": dynamic(() =>
    import("./blocks/card-folder.preview").then((m) => m.CardFolderPreview),
  ),
  "blocks/knockout-bracket": dynamic(() =>
    import("./blocks/knockout-bracket.preview").then(
      (m) => m.KnockoutBracketPreview,
    ),
  ),
  "blocks/knockout-wheel": dynamic(() =>
    import("./blocks/knockout-wheel.preview").then((m) => m.KnockoutWheelPreview),
  ),
  "blocks/dynamic-island": dynamic(() =>
    import("./blocks/dynamic-island.preview").then((m) => m.DynamicIslandPreview),
  ),
  "blocks/swap": dynamic(() =>
    import("./blocks/swap.preview").then((m) => m.SwapPreview),
  ),
  "blocks/command-palette": dynamic(() =>
    import("./blocks/command-palette.preview").then((m) => m.CommandPalettePreview),
  ),
  "blocks/morphing-search": dynamic(() =>
    import("./blocks/morphing-search.preview").then(
      (m) => m.MorphingSearchPreview,
    ),
  ),
  "blocks/morphing-search-chips": dynamic(() =>
    import("./blocks/morphing-search-chips.preview").then((m) => m.MorphingSearchChipsPreview),
  ),
  "blocks/feedback-widget": dynamic(() =>
    import("./blocks/feedback-widget.preview").then((m) => m.FeedbackWidgetPreview),
  ),
  "casino/crash": dynamic(() =>
    import("./casino/crash.preview").then((m) => m.CrashPreview),
  ),
  "casino/crash-balloon": dynamic(() =>
    import("./casino/crash-balloon.preview").then((m) => m.CrashBalloonPreview),
  ),
  "casino/crash-tower": dynamic(() =>
    import("./casino/crash-tower.preview").then((m) => m.CrashTowerPreview),
  ),
  "casino/mines": dynamic(() =>
    import("./casino/mines.preview").then((m) => m.MinesPreview),
  ),
  "casino/plinko": dynamic(() =>
    import("./casino/plinko.preview").then((m) => m.PlinkoPreview),
  ),
  "casino/slide-game": dynamic(() =>
    import("./casino/slide-game.preview").then((m) => m.SlideGamePreview),
  ),
  "micro-interactions/like-button": dynamic(() =>
    import("./micro-interactions/like-button.preview").then((m) => m.LikeButtonPreview),
  ),
  "micro-interactions/bookmark-button": dynamic(() =>
    import("./micro-interactions/bookmark-button.preview").then((m) => m.BookmarkButtonPreview),
  ),
  "micro-interactions/upvote-button": dynamic(() =>
    import("./micro-interactions/upvote-button.preview").then((m) => m.UpvoteButtonPreview),
  ),
  "micro-interactions/copy-button": dynamic(() =>
    import("./micro-interactions/copy-button.preview").then((m) => m.CopyButtonPreview),
  ),
  "micro-interactions/text-morph": dynamic(() =>
    import("./micro-interactions/text-morph.preview").then((m) => m.TextMorphPreview),
  ),
  "micro-interactions/follow-button": dynamic(() =>
    import("./micro-interactions/follow-button.preview").then((m) => m.FollowButtonPreview),
  ),
  "micro-interactions/star-rating": dynamic(() =>
    import("./micro-interactions/star-rating.preview").then((m) => m.StarRatingPreview),
  ),
  "micro-interactions/add-to-cart": dynamic(() =>
    import("./micro-interactions/add-to-cart.preview").then((m) => m.AddToCartPreview),
  ),
  "micro-interactions/delete-button": dynamic(() =>
    import("./micro-interactions/delete-button.preview").then((m) => m.DeleteButtonPreview),
  ),
  "micro-interactions/download-button": dynamic(() =>
    import("./micro-interactions/download-button.preview").then((m) => m.DownloadButtonPreview),
  ),
  "micro-interactions/send-button": dynamic(() =>
    import("./micro-interactions/send-button.preview").then((m) => m.SendButtonPreview),
  ),
  "micro-interactions/refresh-button": dynamic(() =>
    import("./micro-interactions/refresh-button.preview").then((m) => m.RefreshButtonPreview),
  ),
  "micro-interactions/message-status": dynamic(() =>
    import("./micro-interactions/message-status.preview").then((m) => m.MessageStatusPreview),
  ),
  "micro-interactions/notification-bell": dynamic(() =>
    import("./micro-interactions/notification-bell.preview").then((m) => m.NotificationBellPreview),
  ),
  "micro-interactions/reaction-picker": dynamic(() =>
    import("./micro-interactions/reaction-picker.preview").then((m) => m.ReactionPickerPreview),
  ),
  "micro-interactions/share-button": dynamic(() =>
    import("./micro-interactions/share-button.preview").then((m) => m.ShareButtonPreview),
  ),
  "micro-interactions/mute-toggle": dynamic(() =>
    import("./micro-interactions/mute-toggle.preview").then((m) => m.MuteTogglePreview),
  ),
  "micro-interactions/lock-toggle": dynamic(() =>
    import("./micro-interactions/lock-toggle.preview").then((m) => m.LockTogglePreview),
  ),
  "micro-interactions/poll-vote": dynamic(() =>
    import("./micro-interactions/poll-vote.preview").then((m) => m.PollVotePreview),
  ),
  "micro-interactions/status-icon": dynamic(() =>
    import("./micro-interactions/status-icon.preview").then((m) => m.StatusIconPreview),
  ),
  "micro-interactions/confetti": dynamic(() =>
    import("./micro-interactions/confetti.preview").then((m) => m.ConfettiPreview),
  ),
  "micro-interactions/click-burst": dynamic(() =>
    import("./micro-interactions/click-burst.preview").then((m) => m.ClickBurstPreview),
  ),
  "micro-interactions/clap-button": dynamic(() =>
    import("./micro-interactions/clap-button.preview").then((m) => m.ClapButtonPreview),
  ),
  "micro-interactions/password-reveal": dynamic(() =>
    import("./micro-interactions/password-reveal.preview").then((m) => m.PasswordRevealPreview),
  ),
  "micro-interactions/task-check": dynamic(() =>
    import("./micro-interactions/task-check.preview").then((m) => m.TaskCheckPreview),
  ),
  "micro-interactions/resend-button": dynamic(() =>
    import("./micro-interactions/resend-button.preview").then((m) => m.ResendButtonPreview),
  ),
  "micro-interactions/pin-button": dynamic(() =>
    import("./micro-interactions/pin-button.preview").then((m) => m.PinButtonPreview),
  ),
  "micro-interactions/back-to-top": dynamic(() =>
    import("./micro-interactions/back-to-top.preview").then((m) => m.BackToTopPreview),
  ),
  "sounds/sound-kit": dynamic(() =>
    import("./sounds/sound-kit.preview").then((m) => m.SoundKitPreview),
  ),
  "sounds/tap-sound": dynamic(() =>
    import("./sounds/tap-sound.preview").then((m) => m.TapSoundPreview),
  ),
  "sounds/press-sound": dynamic(() =>
    import("./sounds/press-sound.preview").then((m) => m.PressSoundPreview),
  ),
  "sounds/type-sound": dynamic(() =>
    import("./sounds/type-sound.preview").then((m) => m.TypeSoundPreview),
  ),
  "sounds/select-sound": dynamic(() =>
    import("./sounds/select-sound.preview").then((m) => m.SelectSoundPreview),
  ),
  "sounds/toggle-sound": dynamic(() =>
    import("./sounds/toggle-sound.preview").then((m) => m.ToggleSoundPreview),
  ),
  "sounds/open-sound": dynamic(() =>
    import("./sounds/open-sound.preview").then((m) => m.OpenSoundPreview),
  ),
  "sounds/close-sound": dynamic(() =>
    import("./sounds/close-sound.preview").then((m) => m.CloseSoundPreview),
  ),
  "sounds/navigate-sound": dynamic(() =>
    import("./sounds/navigate-sound.preview").then((m) => m.NavigateSoundPreview),
  ),
  "sounds/success-sound": dynamic(() =>
    import("./sounds/success-sound.preview").then((m) => m.SuccessSoundPreview),
  ),
  "sounds/error-sound": dynamic(() =>
    import("./sounds/error-sound.preview").then((m) => m.ErrorSoundPreview),
  ),
  "sounds/warning-sound": dynamic(() =>
    import("./sounds/warning-sound.preview").then((m) => m.WarningSoundPreview),
  ),
  "sounds/notify-sound": dynamic(() =>
    import("./sounds/notify-sound.preview").then((m) => m.NotifySoundPreview),
  ),
  "sounds/copy-sound": dynamic(() =>
    import("./sounds/copy-sound.preview").then((m) => m.CopySoundPreview),
  ),
  "sounds/delete-sound": dynamic(() =>
    import("./sounds/delete-sound.preview").then((m) => m.DeleteSoundPreview),
  ),
  "sounds/drop-sound": dynamic(() =>
    import("./sounds/drop-sound.preview").then((m) => m.DropSoundPreview),
  ),
  "sounds/tick-sound": dynamic(() =>
    import("./sounds/tick-sound.preview").then((m) => m.TickSoundPreview),
  ),
  "sounds/bell-sound": dynamic(() =>
    import("./sounds/bell-sound.preview").then((m) => m.BellSoundPreview),
  ),
  "sounds/bubble-sound": dynamic(() =>
    import("./sounds/bubble-sound.preview").then((m) => m.BubbleSoundPreview),
  ),
  "sounds/burst-sound": dynamic(() =>
    import("./sounds/burst-sound.preview").then((m) => m.BurstSoundPreview),
  ),
  "sounds/buzz-sound": dynamic(() =>
    import("./sounds/buzz-sound.preview").then((m) => m.BuzzSoundPreview),
  ),
  "sounds/camera-sound": dynamic(() =>
    import("./sounds/camera-sound.preview").then((m) => m.CameraSoundPreview),
  ),
  "sounds/check-sound": dynamic(() =>
    import("./sounds/check-sound.preview").then((m) => m.CheckSoundPreview),
  ),
  "sounds/chime-sound": dynamic(() =>
    import("./sounds/chime-sound.preview").then((m) => m.ChimeSoundPreview),
  ),
  "sounds/coin-sound": dynamic(() =>
    import("./sounds/coin-sound.preview").then((m) => m.CoinSoundPreview),
  ),
  "sounds/collapse-sound": dynamic(() =>
    import("./sounds/collapse-sound.preview").then((m) => m.CollapseSoundPreview),
  ),
  "sounds/connect-sound": dynamic(() =>
    import("./sounds/connect-sound.preview").then((m) => m.ConnectSoundPreview),
  ),
  "sounds/disconnect-sound": dynamic(() =>
    import("./sounds/disconnect-sound.preview").then((m) => m.DisconnectSoundPreview),
  ),
  "sounds/dismiss-sound": dynamic(() =>
    import("./sounds/dismiss-sound.preview").then((m) => m.DismissSoundPreview),
  ),
  "sounds/dock-sound": dynamic(() =>
    import("./sounds/dock-sound.preview").then((m) => m.DockSoundPreview),
  ),
  "sounds/expand-sound": dynamic(() =>
    import("./sounds/expand-sound.preview").then((m) => m.ExpandSoundPreview),
  ),
  "sounds/heart-sound": dynamic(() =>
    import("./sounds/heart-sound.preview").then((m) => m.HeartSoundPreview),
  ),
  "sounds/lift-sound": dynamic(() =>
    import("./sounds/lift-sound.preview").then((m) => m.LiftSoundPreview),
  ),
  "sounds/lock-sound": dynamic(() =>
    import("./sounds/lock-sound.preview").then((m) => m.LockSoundPreview),
  ),
  "sounds/ping-sound": dynamic(() =>
    import("./sounds/ping-sound.preview").then((m) => m.PingSoundPreview),
  ),
  "sounds/pop-sound": dynamic(() =>
    import("./sounds/pop-sound.preview").then((m) => m.PopSoundPreview),
  ),
  "sounds/receive-sound": dynamic(() =>
    import("./sounds/receive-sound.preview").then((m) => m.ReceiveSoundPreview),
  ),
  "sounds/refresh-sound": dynamic(() =>
    import("./sounds/refresh-sound.preview").then((m) => m.RefreshSoundPreview),
  ),
  "sounds/reveal-sound": dynamic(() =>
    import("./sounds/reveal-sound.preview").then((m) => m.RevealSoundPreview),
  ),
  "sounds/send-sound": dynamic(() =>
    import("./sounds/send-sound.preview").then((m) => m.SendSoundPreview),
  ),
  "sounds/shutter-sound": dynamic(() =>
    import("./sounds/shutter-sound.preview").then((m) => m.ShutterSoundPreview),
  ),
  "sounds/snap-sound": dynamic(() =>
    import("./sounds/snap-sound.preview").then((m) => m.SnapSoundPreview),
  ),
  "sounds/star-sound": dynamic(() =>
    import("./sounds/star-sound.preview").then((m) => m.StarSoundPreview),
  ),
  "sounds/swipe-sound": dynamic(() =>
    import("./sounds/swipe-sound.preview").then((m) => m.SwipeSoundPreview),
  ),
  "sounds/switch-sound": dynamic(() =>
    import("./sounds/switch-sound.preview").then((m) => m.SwitchSoundPreview),
  ),
  "sounds/timer-sound": dynamic(() =>
    import("./sounds/timer-sound.preview").then((m) => m.TimerSoundPreview),
  ),
  "sounds/trash-sound": dynamic(() =>
    import("./sounds/trash-sound.preview").then((m) => m.TrashSoundPreview),
  ),
  "sounds/unlock-sound": dynamic(() =>
    import("./sounds/unlock-sound.preview").then((m) => m.UnlockSoundPreview),
  ),
  "sounds/whisper-sound": dynamic(() =>
    import("./sounds/whisper-sound.preview").then((m) => m.WhisperSoundPreview),
  ),
  "blocks/card-dealer": dynamic(() =>
    import("./blocks/card-dealer.preview").then((m) => m.CardDealerPreview),
  ),
  "blocks/bloom-menu": dynamic(() =>
    import("./blocks/bloom-menu.preview").then((m) => m.BloomMenuPreview),
  ),
  "blocks/liquid-action-menu": dynamic(() =>
    import("./blocks/liquid-action-menu.preview").then((m) => m.LiquidActionMenuPreview),
  ),
  "blocks/expandable-action-bar": dynamic(() =>
    import("./blocks/expandable-action-bar.preview").then((m) => m.ExpandableActionBarPreview),
  ),
  "blocks/overflow-actions": dynamic(() =>
    import("./blocks/overflow-actions.preview").then((m) => m.OverflowActionsPreview),
  ),
  "blocks/expandable-tabs": dynamic(() =>
    import("./blocks/expandable-tabs.preview").then((m) => m.ExpandableTabsPreview),
  ),
  "blocks/morphing-tabs": dynamic(() =>
    import("./blocks/morphing-tabs.preview").then((m) => m.MorphingTabsPreview),
  ),
  "blocks/swipe-deck": dynamic(() =>
    import("./blocks/swipe-deck.preview").then((m) => m.SwipeDeckPreview),
  ),
  "blocks/swipeable-list": dynamic(() =>
    import("./blocks/swipeable-list.preview").then((m) => m.SwipeableListPreview),
  ),
  "blocks/file-upload": dynamic(() =>
    import("./blocks/file-upload.preview").then((m) => m.FileUploadPreview),
  ),
  "blocks/attachment-upload": dynamic(() =>
    import("./blocks/attachment-upload.preview").then(
      (m) => m.AttachmentUploadPreview,
    ),
  ),
  "blocks/prediction-market-card": dynamic(() =>
    import("./blocks/prediction-market-card.preview").then(
      (m) => m.PredictionMarketCardPreview,
    ),
  ),
  "blocks/prediction-market": dynamic(() =>
    import("./blocks/prediction-market.preview").then(
      (m) => m.PredictionMarketPreview,
    ),
  ),
  "blocks/wallet-card": dynamic(() =>
    import("./blocks/wallet-card.preview").then((m) => m.WalletCardPreview),
  ),
  "blocks/availability-scheduler": dynamic(() =>
    import("./blocks/availability-scheduler.preview").then(
      (m) => m.AvailabilitySchedulerPreview,
    ),
  ),
  "blocks/flight-seat-map": dynamic(() =>
    import("./blocks/flight-seat-map.preview").then(
      (m) => m.FlightSeatMapPreview,
    ),
  ),
  "motion/table": dynamic(() =>
    import("./motion/table.preview").then((m) => m.TablePreview),
  ),
  "motion/table-editable": dynamic(() =>
    import("./motion/table-editable.preview").then(
      (m) => m.TableEditablePreview,
    ),
  ),
  "motion/table-async": dynamic(() =>
    import("./motion/table-async.preview").then((m) => m.TableAsyncPreview),
  ),
  "motion/bouncy-accordion": dynamic(() =>
    import("./motion/bouncy-accordion.preview").then(
      (m) => m.BouncyAccordionPreview,
    ),
  ),
  "motion/tilt-card": dynamic(() =>
    import("./motion/tilt-card.preview").then((m) => m.TiltCardPreview),
  ),
  "motion/marquee": dynamic(() =>
    import("./motion/marquee.preview").then((m) => m.MarqueePreview),
  ),
  "motion/text-animation": dynamic(() =>
    import("./motion/text-animation.preview").then((m) => m.TextAnimationPreview),
  ),
  "motion/text-scramble": dynamic(() =>
    import("./motion/text-scramble.preview").then(
      (m) => m.TextScramblePreview,
    ),
  ),
  "motion/text-shimmer": dynamic(() =>
    import("./motion/text-shimmer.preview").then((m) => m.TextShimmerPreview),
  ),
  "motion/chromatic-text-reveal": dynamic(() =>
    import("./motion/chromatic-text-reveal.preview").then(
      (m) => m.ChromaticTextRevealPreview,
    ),
  ),
  "motion/number": dynamic(() =>
    import("./motion/number.preview").then((m) => m.NumberPreview),
  ),
  "motion/animated-number": dynamic(() =>
    import("./motion/animated-number.preview").then((m) => m.AnimatedNumberPreview),
  ),
  "motion/affect-number-ticker": dynamic(() =>
    import("./motion/affect-number-ticker.preview").then((m) => m.NumberTickerPreview),
  ),
  "charts/treemap": dynamic(() =>
    import("./charts/treemap.preview").then((m) => m.TreemapPreview),
  ),
  "charts/volume-profile": dynamic(() =>
    import("./charts/volume-profile.preview").then((m) => m.VolumeProfilePreview),
  ),
  "charts/status-bar": dynamic(() =>
    import("./charts/status-bar.preview").then((m) => m.StatusBarPreview),
  ),
  "charts/composition-chart": dynamic(() =>
    import("./charts/composition-chart.preview").then((m) => m.CompositionChartPreview),
  ),
  "charts/funnel-chart": dynamic(() =>
    import("./charts/funnel-chart.preview").then((m) => m.FunnelChartPreview),
  ),
  "charts/liquidity-heatmap": dynamic(() =>
    import("./charts/liquidity-heatmap.preview").then((m) => m.LiquidityHeatmapPreview),
  ),
  "charts/bump-chart": dynamic(() =>
    import("./charts/bump-chart.preview").then((m) => m.BumpChartPreview),
  ),
  "charts/candlestick-chart": dynamic(() =>
    import("./charts/candlestick-chart.preview").then((m) => m.CandlestickChartPreview),
  ),
  "charts/line-chart": dynamic(() =>
    import("./charts/line-chart.preview").then((m) => m.LineChartPreview),
  ),
  "charts/bar-chart": dynamic(() =>
    import("./charts/bar-chart.preview").then((m) => m.BarChartPreview),
  ),
  "charts/sparkline": dynamic(() =>
    import("./charts/sparkline.preview").then((m) => m.SparklinePreview),
  ),
  "charts/sankey-chart": dynamic(() =>
    import("./charts/sankey-chart.preview").then((m) => m.SankeyChartPreview),
  ),
  "charts/donut-chart": dynamic(() =>
    import("./charts/donut-chart.preview").then((m) => m.DonutChartPreview),
  ),
  "charts/order-book": dynamic(() =>
    import("./charts/order-book.preview").then((m) => m.OrderBookPreview),
  ),
  "charts/heat-calendar": dynamic(() =>
    import("./charts/heat-calendar.preview").then((m) => m.HeatCalendarPreview),
  ),
  "charts/returns-calendar": dynamic(() =>
    import("./charts/returns-calendar.preview").then(
      (m) => m.ReturnsCalendarPreview,
    ),
  ),
  "charts/price-target-fan": dynamic(() =>
    import("./charts/price-target-fan.preview").then(
      (m) => m.PriceTargetFanPreview,
    ),
  ),
  "motion/digit-swap": dynamic(() =>
    import("./motion/digit-swap.preview").then((m) => m.DigitSwapPreview),
  ),
  "motion/animated-badge": dynamic(() =>
    import("./motion/animated-badge.preview").then((m) => m.AnimatedBadgePreview),
  ),
  "motion/animated-toast-stack": dynamic(() =>
    import("./motion/animated-toast-stack.preview").then((m) => m.AnimatedToastStackPreview),
  ),
  "motion/action-swap": dynamic(() =>
    import("./motion/action-swap.preview").then((m) => m.ActionSwapPreview),
  ),
  "motion/action-swap-blur": dynamic(() =>
    import("./motion/action-swap-blur.preview").then((m) => m.ActionSwapBlurPreview),
  ),
  "motion/action-swap-roll": dynamic(() =>
    import("./motion/action-swap-roll.preview").then((m) => m.ActionSwapRollPreview),
  ),
  "motion/action-swap-cascade": dynamic(() =>
    import("./motion/action-swap-cascade.preview").then((m) => m.ActionSwapCascadePreview),
  ),
  "motion/bottom-sheet": dynamic(() =>
    import("./motion/bottom-sheet.preview").then((m) => m.BottomSheetPreview),
  ),
  "motion/pull-to-refresh": dynamic(() =>
    import("./motion/pull-to-refresh.preview").then(
      (m) => m.PullToRefreshPreview,
    ),
  ),
  "motion/tabs": dynamic(() =>
    import("./motion/tabs.preview").then((m) => m.TabsPreview),
  ),
  "motion/switch": dynamic(() =>
    import("./motion/switch.preview").then((m) => m.SwitchPreview),
  ),
  "motion/input": dynamic(() =>
    import("./motion/input.preview").then((m) => m.InputPreview),
  ),
  "motion/select": dynamic(() =>
    import("./motion/select.preview").then((m) => m.SelectPreview),
  ),
  "motion/select-morph": dynamic(() =>
    import("./motion/select-morph.preview").then((m) => m.SelectMorphPreview),
  ),
  "motion/combobox": dynamic(() =>
    import("./motion/combobox.preview").then((m) => m.ComboboxPreview),
  ),
  "motion/multi-select": dynamic(() =>
    import("./motion/multi-select.preview").then((m) => m.MultiSelectPreview),
  ),
  "motion/checkbox": dynamic(() =>
    import("./motion/checkbox.preview").then((m) => m.CheckboxPreview),
  ),
  "motion/checkbox-description": dynamic(() =>
    import("./motion/checkbox-description.preview").then((m) => m.CheckboxDescriptionPreview),
  ),
  "motion/radio": dynamic(() =>
    import("./motion/radio.preview").then((m) => m.RadioPreview),
  ),
  "motion/radio-description": dynamic(() =>
    import("./motion/radio-description.preview").then((m) => m.RadioDescriptionPreview),
  ),
  "blocks/otp-input": dynamic(() =>
    import("./blocks/otp-input.preview").then((m) => m.OTPInputPreview),
  ),
  "blocks/signup-form": dynamic(() =>
    import("./blocks/signup-form.preview").then((m) => m.SignUpFormPreview),
  ),
  "blocks/not-found-glitch": dynamic(() =>
    import("./blocks/not-found-glitch.preview").then((m) => m.NotFoundGlitchPreview),
  ),
  "blocks/not-found-magnetic": dynamic(() =>
    import("./blocks/not-found-magnetic.preview").then((m) => m.NotFoundMagneticPreview),
  ),
  "blocks/not-found-spotlight": dynamic(() =>
    import("./blocks/not-found-spotlight.preview").then((m) => m.NotFoundSpotlightPreview),
  ),
  "blocks/not-found-stacked": dynamic(() =>
    import("./blocks/not-found-stacked.preview").then((m) => m.NotFoundStackedPreview),
  ),
  "blocks/not-found-terminal": dynamic(() =>
    import("./blocks/not-found-terminal.preview").then((m) => m.NotFoundTerminalPreview),
  ),
  "motion/drawer": dynamic(() =>
    import("./motion/drawer.preview").then((m) => m.DrawerPreview),
  ),
  "motion/shared-layout-bg": dynamic(() =>
    import("./motion/shared-layout-bg.preview").then((m) => m.SharedLayoutBgPreview),
  ),
  "motion/bounce-sidebar": dynamic(() =>
    import("./motion/bounce-sidebar.preview").then(
      (m) => m.BounceSidebarPreview,
    ),
  ),
  "motion/animated-sidebar": dynamic(() =>
    import("./motion/animated-sidebar.preview").then(
      (m) => m.AnimatedSidebarPreview,
    ),
  ),
  "motion/file-tree": dynamic(() =>
    import("./motion/file-tree.preview").then((m) => m.FileTreePreview),
  ),
  "motion/preview-rail": dynamic(() =>
    import("./motion/preview-rail.preview").then(
      (m) => m.PreviewRailPreview,
    ),
  ),
  "motion/dock": dynamic(() =>
    import("./motion/dock.preview").then((m) => m.DockPreview),
  ),
  "motion/tooltip": dynamic(() =>
    import("./motion/tooltip.preview").then((m) => m.TooltipPreview),
  ),
  "motion/tooltip-toolbar": dynamic(() =>
    import("./motion/tooltip-toolbar.preview").then((m) => m.TooltipToolbarPreview),
  ),
  "motion/context-menu": dynamic(() =>
    import("./motion/context-menu.preview").then((m) => m.ContextMenuPreview),
  ),
  "motion/popover": dynamic(() =>
    import("./motion/popover.preview").then((m) => m.PopoverPreview),
  ),
  "motion/popover-morph": dynamic(() =>
    import("./motion/popover-morph.preview").then((m) => m.MorphPopoverPreview),
  ),
  "motion/morphing-modal": dynamic(() =>
    import("./motion/morphing-modal.preview").then((m) => m.MorphingModalPreview),
  ),
  "motion/center-morph-modal": dynamic(() =>
    import("./motion/center-morph-modal.preview").then(
      (m) => m.CenterMorphModalPreview,
    ),
  ),
  "motion/affect-text-reveal": dynamic(() =>
    import("./motion/affect-text-reveal.preview").then((m) => m.TextRevealPreview),
  ),
  "motion/text-cascade": dynamic(() =>
    import("./motion/text-cascade.preview").then((m) => m.TextCascadePreview),
  ),
  "motion/button": dynamic(() =>
    import("./motion/button-base.preview").then((m) => m.ButtonBasePreview),
  ),
  "motion/button-base": dynamic(() =>
    import("./motion/button-base.preview").then((m) => m.ButtonBasePreview),
  ),
  "motion/button-stateful": dynamic(() =>
    import("./motion/button-stateful.preview").then((m) => m.ButtonStatefulPreview),
  ),
  "motion/button-magnetic": dynamic(() =>
    import("./motion/button-magnetic.preview").then((m) => m.ButtonMagneticPreview),
  ),
  "motion/button-metallic": dynamic(() =>
    import("./motion/button-metallic.preview").then(
      (m) => m.ButtonMetallicPreview,
    ),
  ),
  "motion/expandable-control": dynamic(() =>
    import("./motion/expandable-control.preview").then(
      (m) => m.ExpandableControlPreview,
    ),
  ),
  "motion/adaptive-stepper": dynamic(() =>
    import("./motion/adaptive-stepper.preview").then(
      (m) => m.AdaptiveStepperPreview,
    ),
  ),
  "motion/expanding-arrow-button": dynamic(() =>
    import("./motion/expanding-arrow-button.preview").then(
      (m) => m.ExpandingArrowButtonPreview,
    ),
  ),
  "motion/hold-action-button": dynamic(() =>
    import("./motion/hold-action-button.preview").then(
      (m) => m.HoldActionButtonPreview,
    ),
  ),
  "motion/slide-action-button": dynamic(() =>
    import("./motion/slide-action-button.preview").then(
      (m) => m.SlideActionButtonPreview,
    ),
  ),
  "motion/theme-toggle": dynamic(() =>
    import("./motion/theme-toggle.preview").then((m) => m.ThemeTogglePreview),
  ),
  "motion/wave-reveal": dynamic(() =>
    import("./motion/wave-reveal.preview").then((m) => m.WaveRevealPreview),
  ),
  "motion/qr-code": dynamic(() =>
    import("./motion/qr-code.preview").then((m) => m.QrCodePreview),
  ),
  "motion/smooth-scroll": dynamic(() =>
    import("./motion/smooth-scroll.preview").then((m) => m.SmoothScrollPreview),
  ),
  "motion/scroll-progress": dynamic(() =>
    import("./motion/scroll-progress.preview").then((m) => m.ScrollProgressPreview),
  ),
  "motion/parallax": dynamic(() =>
    import("./motion/parallax.preview").then((m) => m.ParallaxPreview),
  ),
  "motion/scroll-to": dynamic(() =>
    import("./motion/scroll-to.preview").then((m) => m.ScrollToPreview),
  ),
  "motion/scroll-reveal": dynamic(() =>
    import("./motion/scroll-reveal.preview").then((m) => m.ScrollRevealPreview),
  ),
  "motion/range-slider": dynamic(() =>
    import("./motion/range-slider.preview").then((m) => m.RangeSliderPreview),
  ),
  "motion/range-slider-inline": dynamic(() =>
    import("./motion/range-slider-inline.preview").then((m) => m.InlineSliderPreview),
  ),
  "motion/range-slider-fluid": dynamic(() =>
    import("./motion/range-slider-fluid.preview").then(
      (m) => m.RangeSliderFluidPreview,
    ),
  ),
  "motion/range-slider-wave": dynamic(() =>
    import("./motion/range-slider-wave.preview").then(
      (m) => m.RangeSliderWavePreview,
    ),
  ),
  "motion/range-slider-bubble": dynamic(() =>
    import("./motion/range-slider-bubble.preview").then(
      (m) => m.RangeSliderBubblePreview,
    ),
  ),
  "motion/range-slider-ruler": dynamic(() =>
    import("./motion/range-slider-ruler.preview").then(
      (m) => m.RangeSliderRulerPreview,
    ),
  ),
  "motion/wheel-picker": dynamic(() =>
    import("./motion/wheel-picker.preview").then((m) => m.WheelPickerPreview),
  ),
  "motion/shader-background": dynamic(() =>
    import("./motion/shader-background.preview").then(
      (m) => m.ShaderBackgroundPreview,
    ),
  ),
  "motion/cylinder-carousel": dynamic(() =>
    import("./motion/cylinder-carousel.preview").then(
      (m) => m.CylinderCarouselPreview,
    ),
  ),
  "motion/loader": dynamic(() =>
    import("./motion/loader.preview").then((m) => m.LoaderPreview),
  ),
  "templates/tpl-clawora-beauty": dynamic(() =>
    import("./templates/tpl-clawora-beauty.preview").then((m) => m.TplClaworaBeautyPreview),
  ),
  "templates/tpl-mens-fashion": dynamic(() =>
    import("./templates/tpl-mens-fashion.preview").then((m) => m.TplMensFashionPreview),
  ),
  "templates/tpl-whitening-plus": dynamic(() =>
    import("./templates/tpl-whitening-plus.preview").then((m) => m.TplWhiteningPlusPreview),
  ),
  "templates/tpl-portfolio": dynamic(() =>
    import("./templates/tpl-portfolio.preview").then((m) => m.TplPortfolioPreview),
  ),
  "templates/tpl-saas-landing": dynamic(() =>
    import("./templates/tpl-saas-landing.preview").then((m) => m.TplSaasLandingPreview),
  ),
  "templates/tpl-ai-agent-landing": dynamic(() =>
    import("./templates/tpl-ai-agent-landing.preview").then((m) => m.TplAiAgentLandingPreview),
  ),
  "templates/tpl-dashboard-starter": dynamic(() =>
    import("./templates/tpl-dashboard-starter.preview").then((m) => m.TplDashboardStarterPreview),
  ),
  "templates/tpl-chat-app": dynamic(() =>
    import("./templates/tpl-chat-app.preview").then((m) => m.TplChatAppPreview),
  ),
  "templates/tpl-restaurant": dynamic(() =>
    import("./templates/tpl-restaurant.preview").then((m) => m.TplRestaurantPreview),
  ),
  "templates/tpl-agency": dynamic(() =>
    import("./templates/tpl-agency.preview").then((m) => m.TplAgencyPreview),
  ),
  "templates/tpl-gym": dynamic(() =>
    import("./templates/tpl-gym.preview").then((m) => m.TplGymPreview),
  ),
  "templates/tpl-real-estate": dynamic(() =>
    import("./templates/tpl-real-estate.preview").then((m) => m.TplRealEstatePreview),
  ),
  "templates/tpl-clothing-store": dynamic(() =>
    import("./templates/tpl-clothing-store.preview").then((m) => m.TplClothingStorePreview),
  ),
  "templates/tpl-course-platform": dynamic(() =>
    import("./templates/tpl-course-platform.preview").then((m) => m.TplCoursePlatformPreview),
  ),
  "templates/tpl-ai-chat-product": dynamic(() =>
    import("./templates/tpl-ai-chat-product.preview").then((m) => m.TplAiChatProductPreview),
  ),
  "templates/tpl-photographer": dynamic(() =>
    import("./templates/tpl-photographer.preview").then((m) => m.TplPhotographerPreview),
  ),
  "templates/tpl-food-delivery": dynamic(() =>
    import("./templates/tpl-food-delivery.preview").then((m) => m.TplFoodDeliveryPreview),
  ),
  "templates/tpl-saas-dashboard": dynamic(() =>
    import("./templates/tpl-saas-dashboard.preview").then((m) => m.TplSaasDashboardPreview),
  ),
  "templates/tpl-fintech-bank": dynamic(() =>
    import("./templates/tpl-fintech-bank.preview").then((m) => m.TplFintechBankPreview),
  ),
  "templates/tpl-clinic": dynamic(() =>
    import("./templates/tpl-clinic.preview").then((m) => m.TplClinicPreview),
  ),
  "templates/tpl-hotel": dynamic(() =>
    import("./templates/tpl-hotel.preview").then((m) => m.TplHotelPreview),
  ),
  "templates/tpl-music-artist": dynamic(() =>
    import("./templates/tpl-music-artist.preview").then((m) => m.TplMusicArtistPreview),
  ),
  "templates/tpl-gaming": dynamic(() =>
    import("./templates/tpl-gaming.preview").then((m) => m.TplGamingPreview),
  ),
  "templates/tpl-crypto": dynamic(() =>
    import("./templates/tpl-crypto.preview").then((m) => m.TplCryptoPreview),
  ),
  "templates/tpl-mobile-app": dynamic(() =>
    import("./templates/tpl-mobile-app.preview").then((m) => m.TplMobileAppPreview),
  ),
  "templates/tpl-newsletter": dynamic(() =>
    import("./templates/tpl-newsletter.preview").then((m) => m.TplNewsletterPreview),
  ),
  "templates/tpl-conference": dynamic(() =>
    import("./templates/tpl-conference.preview").then((m) => m.TplConferencePreview),
  ),
  "templates/tpl-architecture": dynamic(() =>
    import("./templates/tpl-architecture.preview").then((m) => m.TplArchitecturePreview),
  ),
  "templates/tpl-law": dynamic(() =>
    import("./templates/tpl-law.preview").then((m) => m.TplLawPreview),
  ),
  "templates/tpl-charity": dynamic(() =>
    import("./templates/tpl-charity.preview").then((m) => m.TplCharityPreview),
  ),
  "templates/tpl-job-board": dynamic(() =>
    import("./templates/tpl-job-board.preview").then((m) => m.TplJobBoardPreview),
  ),
  "templates/tpl-marketplace": dynamic(() =>
    import("./templates/tpl-marketplace.preview").then((m) => m.TplMarketplacePreview),
  ),
  "templates/tpl-podcast": dynamic(() =>
    import("./templates/tpl-podcast.preview").then((m) => m.TplPodcastPreview),
  ),
  "templates/tpl-devtools": dynamic(() =>
    import("./templates/tpl-devtools.preview").then((m) => m.TplDevtoolsPreview),
  ),
  "templates/tpl-security": dynamic(() =>
    import("./templates/tpl-security.preview").then((m) => m.TplSecurityPreview),
  ),
  "templates/tpl-logistics": dynamic(() =>
    import("./templates/tpl-logistics.preview").then((m) => m.TplLogisticsPreview),
  ),
  "templates/tpl-wedding": dynamic(() =>
    import("./templates/tpl-wedding.preview").then((m) => m.TplWeddingPreview),
  ),
  "templates/tpl-cafe": dynamic(() =>
    import("./templates/tpl-cafe.preview").then((m) => m.TplCafePreview),
  ),
  "templates/tpl-ai-product": dynamic(() =>
    import("./templates/tpl-ai-product.preview").then((m) => m.TplAiProductPreview),
  ),
  "templates/tpl-ecommerce": dynamic(() =>
    import("./templates/tpl-ecommerce.preview").then((m) => m.TplEcommercePreview),
  ),
  "templates/tpl-fitness-studio": dynamic(() =>
    import("./templates/tpl-fitness-studio.preview").then((m) => m.TplFitnessStudioPreview),
  ),
  "templates/tpl-course-school": dynamic(() =>
    import("./templates/tpl-course-school.preview").then((m) => m.TplCourseSchoolPreview),
  ),
  "templates/tpl-travel-desk": dynamic(() =>
    import("./templates/tpl-travel-desk.preview").then((m) => m.TplTravelDeskPreview),
  ),
  "templates/tpl-photo-studio": dynamic(() =>
    import("./templates/tpl-photo-studio.preview").then((m) => m.TplPhotoStudioPreview),
  ),
  "templates/tpl-fashion-house": dynamic(() =>
    import("./templates/tpl-fashion-house.preview").then((m) => m.TplFashionHousePreview),
  ),
  "templates/tpl-admin-cloud": dynamic(() =>
    import("./templates/tpl-admin-cloud.preview").then((m) => m.TplAdminCloudPreview),
  ),
  "templates/tpl-blog-journal": dynamic(() =>
    import("./templates/tpl-blog-journal.preview").then((m) => m.TplBlogJournalPreview),
  ),
  "templates/tpl-saas-ops": dynamic(() =>
    import("./templates/tpl-saas-ops.preview").then((m) => m.TplSaasOpsPreview),
  ),
  "templates/tpl-health-app-site": dynamic(() =>
    import("./templates/tpl-health-app-site.preview").then((m) => m.TplHealthAppSitePreview),
  ),
  "templates/tpl-music-label": dynamic(() =>
    import("./templates/tpl-music-label.preview").then((m) => m.TplMusicLabelPreview),
  ),
  "hero-sections/arc-hero-lumen": dynamic(() =>
    import("./hero-sections/arc-hero-lumen.preview").then((m) => m.ArcHeroLumenPreview),
  ),
  "hero-sections/arc-hero-relay": dynamic(() =>
    import("./hero-sections/arc-hero-relay.preview").then((m) => m.ArcHeroRelayPreview),
  ),
  "hero-sections/arc-hero-mesh": dynamic(() =>
    import("./hero-sections/arc-hero-mesh.preview").then((m) => m.ArcHeroMeshPreview),
  ),
  "hero-sections/hero-gradient-mesh": dynamic(() =>
    import("./hero-sections/hero-gradient-mesh.preview").then((m) => m.HeroGradientMeshPreview),
  ),
  "hero-sections/hero-grid-spotlight": dynamic(() =>
    import("./hero-sections/hero-grid-spotlight.preview").then((m) => m.HeroGridSpotlightPreview),
  ),
  "hero-sections/hero-product-frame": dynamic(() =>
    import("./hero-sections/hero-product-frame.preview").then((m) => m.HeroProductFramePreview),
  ),
  "hero-sections/hero-rotating-words": dynamic(() =>
    import("./hero-sections/hero-rotating-words.preview").then((m) => m.HeroRotatingWordsPreview),
  ),
  "hero-sections/hero-video-stage": dynamic(() =>
    import("./hero-sections/hero-video-stage.preview").then((m) => m.HeroVideoStagePreview),
  ),
  "hero-sections/hero-split-copy": dynamic(() =>
    import("./hero-sections/hero-split-copy.preview").then((m) => m.HeroSplitCopyPreview),
  ),
  "hero-sections/hero-centred-minimal": dynamic(() =>
    import("./hero-sections/hero-centred-minimal.preview").then((m) => m.HeroCentredMinimalPreview),
  ),
  "hero-sections/hero-bento": dynamic(() =>
    import("./hero-sections/hero-bento.preview").then((m) => m.HeroBentoPreview),
  ),
  "hero-sections/hero-tilt-card": dynamic(() =>
    import("./hero-sections/hero-tilt-card.preview").then((m) => m.HeroTiltCardPreview),
  ),
  "hero-sections/hero-marquee": dynamic(() =>
    import("./hero-sections/hero-marquee.preview").then((m) => m.HeroMarqueePreview),
  ),
  "hero-sections/hero-search": dynamic(() =>
    import("./hero-sections/hero-search.preview").then((m) => m.HeroSearchPreview),
  ),
  "hero-sections/hero-waitlist": dynamic(() =>
    import("./hero-sections/hero-waitlist.preview").then((m) => m.HeroWaitlistPreview),
  ),
  "hero-sections/hero-app-store": dynamic(() =>
    import("./hero-sections/hero-app-store.preview").then((m) => m.HeroAppStorePreview),
  ),
  "hero-sections/hero-dashboard": dynamic(() =>
    import("./hero-sections/hero-dashboard.preview").then((m) => m.HeroDashboardPreview),
  ),
  "hero-sections/hero-testimonial": dynamic(() =>
    import("./hero-sections/hero-testimonial.preview").then((m) => m.HeroTestimonialPreview),
  ),
  "hero-sections/hero-pricing": dynamic(() =>
    import("./hero-sections/hero-pricing.preview").then((m) => m.HeroPricingPreview),
  ),
  "hero-sections/hero-countdown": dynamic(() =>
    import("./hero-sections/hero-countdown.preview").then((m) => m.HeroCountdownPreview),
  ),
  "hero-sections/hero-voice": dynamic(() =>
    import("./hero-sections/hero-voice.preview").then((m) => m.HeroVoicePreview),
  ),
  "hero-sections/hero-terminal": dynamic(() =>
    import("./hero-sections/hero-terminal.preview").then((m) => m.HeroTerminalPreview),
  ),
  "hero-sections/hero-orbit": dynamic(() =>
    import("./hero-sections/hero-orbit.preview").then((m) => m.HeroOrbitPreview),
  ),
  "hero-sections/hero-stack": dynamic(() =>
    import("./hero-sections/hero-stack.preview").then((m) => m.HeroStackPreview),
  ),
  "hero-sections/hero-map": dynamic(() =>
    import("./hero-sections/hero-map.preview").then((m) => m.HeroMapPreview),
  ),
  "hero-sections/hero-editorial": dynamic(() =>
    import("./hero-sections/hero-editorial.preview").then((m) => m.HeroEditorialPreview),
  ),
  "hero-sections/hero-glass": dynamic(() =>
    import("./hero-sections/hero-glass.preview").then((m) => m.HeroGlassPreview),
  ),
  "hero-sections/hero-command": dynamic(() =>
    import("./hero-sections/hero-command.preview").then((m) => m.HeroCommandPreview),
  ),
  "sections/arc-faq-section": dynamic(() =>
    import("./sections/arc-faq-section.preview").then((m) => m.ArcFaqSectionPreview),
  ),
  "sections/arc-stats-band": dynamic(() =>
    import("./sections/arc-stats-band.preview").then((m) => m.ArcStatsBandPreview),
  ),
  "sections/arc-changelog-feed": dynamic(() =>
    import("./sections/arc-changelog-feed.preview").then((m) => m.ArcChangelogFeedPreview),
  ),
  "sections/arc-contact-section": dynamic(() =>
    import("./sections/arc-contact-section.preview").then((m) => m.ArcContactSectionPreview),
  ),
  "sections/arc-blog-grid": dynamic(() =>
    import("./sections/arc-blog-grid.preview").then((m) => m.ArcBlogGridPreview),
  ),
  "sections/arc-site-header": dynamic(() =>
    import("./sections/arc-site-header.preview").then((m) => m.ArcSiteHeaderPreview),
  ),
  "sections/arc-site-footer": dynamic(() =>
    import("./sections/arc-site-footer.preview").then((m) => m.ArcSiteFooterPreview),
  ),
  "sections/arc-cta-section": dynamic(() =>
    import("./sections/arc-cta-section.preview").then((m) => m.ArcCtaSectionPreview),
  ),
  "sections/arc-newsletter-signup": dynamic(() =>
    import("./sections/arc-newsletter-signup.preview").then((m) => m.ArcNewsletterSignupPreview),
  ),
  "sections/arc-sign-in": dynamic(() =>
    import("./sections/arc-sign-in.preview").then((m) => m.ArcSignInPreview),
  ),
  "sections/arc-login-centered": dynamic(() =>
    import("./sections/arc-login-centered.preview").then((m) => m.ArcLoginCenteredPreview),
  ),
  "sections/arc-plan-comparison": dynamic(() =>
    import("./sections/arc-plan-comparison.preview").then((m) => m.ArcPlanComparisonPreview),
  ),
  "sections/arc-empty-states": dynamic(() =>
    import("./sections/arc-empty-states.preview").then((m) => m.ArcEmptyStatesPreview),
  ),
  "sections/arc-page-header": dynamic(() =>
    import("./sections/arc-page-header.preview").then((m) => m.ArcPageHeaderPreview),
  ),
  "sections/arc-cookie-consent": dynamic(() =>
    import("./sections/arc-cookie-consent.preview").then((m) => m.ArcCookieConsentPreview),
  ),
  "sections/arc-announcement-bar": dynamic(() =>
    import("./sections/arc-announcement-bar.preview").then((m) => m.ArcAnnouncementBarPreview),
  ),
  "sections/arc-notification-center": dynamic(() =>
    import("./sections/arc-notification-center.preview").then((m) => m.ArcNotificationCenterPreview),
  ),
  "sections/sec-navbar": dynamic(() =>
    import("./sections/sec-navbar.preview").then((m) => m.SecNavbarPreview),
  ),
  "sections/sec-mega-menu": dynamic(() =>
    import("./sections/sec-mega-menu.preview").then((m) => m.SecMegaMenuPreview),
  ),
  "sections/sec-feature-bento": dynamic(() =>
    import("./sections/sec-feature-bento.preview").then((m) => m.SecFeatureBentoPreview),
  ),
  "sections/sec-pricing-toggle": dynamic(() =>
    import("./sections/sec-pricing-toggle.preview").then((m) => m.SecPricingTogglePreview),
  ),
  "sections/sec-testimonial-wall": dynamic(() =>
    import("./sections/sec-testimonial-wall.preview").then((m) => m.SecTestimonialWallPreview),
  ),
  "sections/sec-logo-cloud": dynamic(() =>
    import("./sections/sec-logo-cloud.preview").then((m) => m.SecLogoCloudPreview),
  ),
  "sections/sec-stats-band": dynamic(() =>
    import("./sections/sec-stats-band.preview").then((m) => m.SecStatsBandPreview),
  ),
  "sections/sec-faq": dynamic(() =>
    import("./sections/sec-faq.preview").then((m) => m.SecFaqPreview),
  ),
  "sections/sec-cta-band": dynamic(() =>
    import("./sections/sec-cta-band.preview").then((m) => m.SecCtaBandPreview),
  ),
  "sections/sec-footer": dynamic(() =>
    import("./sections/sec-footer.preview").then((m) => m.SecFooterPreview),
  ),
  "sections/sec-comparison": dynamic(() =>
    import("./sections/sec-comparison.preview").then((m) => m.SecComparisonPreview),
  ),
  "sections/sec-team": dynamic(() =>
    import("./sections/sec-team.preview").then((m) => m.SecTeamPreview),
  ),
  "sections/sec-blog-grid": dynamic(() =>
    import("./sections/sec-blog-grid.preview").then((m) => m.SecBlogGridPreview),
  ),
  "sections/sec-gallery": dynamic(() =>
    import("./sections/sec-gallery.preview").then((m) => m.SecGalleryPreview),
  ),
  "sections/sec-contact": dynamic(() =>
    import("./sections/sec-contact.preview").then((m) => m.SecContactPreview),
  ),
  "sections/sec-newsletter": dynamic(() =>
    import("./sections/sec-newsletter.preview").then((m) => m.SecNewsletterPreview),
  ),
  "sections/sec-waitlist": dynamic(() =>
    import("./sections/sec-waitlist.preview").then((m) => m.SecWaitlistPreview),
  ),
  "sections/sec-changelog": dynamic(() =>
    import("./sections/sec-changelog.preview").then((m) => m.SecChangelogPreview),
  ),
  "sections/sec-roadmap": dynamic(() =>
    import("./sections/sec-roadmap.preview").then((m) => m.SecRoadmapPreview),
  ),
  "sections/sec-integrations": dynamic(() =>
    import("./sections/sec-integrations.preview").then((m) => m.SecIntegrationsPreview),
  ),
  "sections/sec-how-it-works": dynamic(() =>
    import("./sections/sec-how-it-works.preview").then((m) => m.SecHowItWorksPreview),
  ),
  "sections/sec-onboarding": dynamic(() =>
    import("./sections/sec-onboarding.preview").then((m) => m.SecOnboardingPreview),
  ),
  "sections/sec-auth-login": dynamic(() =>
    import("./sections/sec-auth-login.preview").then((m) => m.SecAuthLoginPreview),
  ),
  "sections/sec-auth-signup": dynamic(() =>
    import("./sections/sec-auth-signup.preview").then((m) => m.SecAuthSignupPreview),
  ),
  "sections/sec-settings": dynamic(() =>
    import("./sections/sec-settings.preview").then((m) => m.SecSettingsPreview),
  ),
  "sections/sec-profile": dynamic(() =>
    import("./sections/sec-profile.preview").then((m) => m.SecProfilePreview),
  ),
  "sections/sec-search-results": dynamic(() =>
    import("./sections/sec-search-results.preview").then((m) => m.SecSearchResultsPreview),
  ),
  "sections/sec-empty-state": dynamic(() =>
    import("./sections/sec-empty-state.preview").then((m) => m.SecEmptyStatePreview),
  ),
  "sections/sec-404": dynamic(() =>
    import("./sections/sec-404.preview").then((m) => m.Sec404Preview),
  ),
  "sections/sec-cookie": dynamic(() =>
    import("./sections/sec-cookie.preview").then((m) => m.SecCookiePreview),
  ),
  "sections/sec-banner": dynamic(() =>
    import("./sections/sec-banner.preview").then((m) => m.SecBannerPreview),
  ),
  "sections/sec-command": dynamic(() =>
    import("./sections/sec-command.preview").then((m) => m.SecCommandPreview),
  ),
  "app-kits/kit-chat": dynamic(() =>
    import("./app-kits/kit-chat.preview").then((m) => m.KitChatPreview),
  ),
  "app-kits/kit-ai-assistant": dynamic(() =>
    import("./app-kits/kit-ai-assistant.preview").then((m) => m.KitAiAssistantPreview),
  ),
  "app-kits/kit-banking": dynamic(() =>
    import("./app-kits/kit-banking.preview").then((m) => m.KitBankingPreview),
  ),
  "app-kits/kit-food-delivery": dynamic(() =>
    import("./app-kits/kit-food-delivery.preview").then((m) => m.KitFoodDeliveryPreview),
  ),
  "app-kits/kit-fitness": dynamic(() =>
    import("./app-kits/kit-fitness.preview").then((m) => m.KitFitnessPreview),
  ),
  "app-kits/kit-music": dynamic(() =>
    import("./app-kits/kit-music.preview").then((m) => m.KitMusicPreview),
  ),
  "app-kits/kit-photos": dynamic(() =>
    import("./app-kits/kit-photos.preview").then((m) => m.KitPhotosPreview),
  ),
  "app-kits/kit-social": dynamic(() =>
    import("./app-kits/kit-social.preview").then((m) => m.KitSocialPreview),
  ),
  "app-kits/kit-shop": dynamic(() =>
    import("./app-kits/kit-shop.preview").then((m) => m.KitShopPreview),
  ),
  "app-kits/kit-travel": dynamic(() =>
    import("./app-kits/kit-travel.preview").then((m) => m.KitTravelPreview),
  ),
  "app-kits/kit-health": dynamic(() =>
    import("./app-kits/kit-health.preview").then((m) => m.KitHealthPreview),
  ),
  "app-kits/kit-finance-dash": dynamic(() =>
    import("./app-kits/kit-finance-dash.preview").then((m) => m.KitFinanceDashPreview),
  ),
  "app-kits/kit-analytics": dynamic(() =>
    import("./app-kits/kit-analytics.preview").then((m) => m.KitAnalyticsPreview),
  ),
  "app-kits/kit-crm": dynamic(() =>
    import("./app-kits/kit-crm.preview").then((m) => m.KitCrmPreview),
  ),
  "app-kits/kit-projects": dynamic(() =>
    import("./app-kits/kit-projects.preview").then((m) => m.KitProjectsPreview),
  ),
  "app-kits/kit-calendar": dynamic(() =>
    import("./app-kits/kit-calendar.preview").then((m) => m.KitCalendarPreview),
  ),
  "app-kits/kit-mail": dynamic(() =>
    import("./app-kits/kit-mail.preview").then((m) => m.KitMailPreview),
  ),
  "app-kits/kit-settings": dynamic(() =>
    import("./app-kits/kit-settings.preview").then((m) => m.KitSettingsPreview),
  ),
  "app-kits/kit-onboarding": dynamic(() =>
    import("./app-kits/kit-onboarding.preview").then((m) => m.KitOnboardingPreview),
  ),
  "app-kits/kit-paywall": dynamic(() =>
    import("./app-kits/kit-paywall.preview").then((m) => m.KitPaywallPreview),
  ),
  "app-kits/kit-wallet": dynamic(() =>
    import("./app-kits/kit-wallet.preview").then((m) => m.KitWalletPreview),
  ),
  "app-kits/kit-notes": dynamic(() =>
    import("./app-kits/kit-notes.preview").then((m) => m.KitNotesPreview),
  ),
};

export function getPreview(category: string, slug: string) {
  return previews[`${category}/${slug}`];
}
