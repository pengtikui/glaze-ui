import * as React from 'react'
import { AiAgentOpsBlock } from '@/components/blocks/ai-agent-ops-block'
import { AiChatWorkbenchBlock } from '@/components/blocks/ai-chat-workbench-block'
import { AiEvalGuardrailBlock } from '@/components/blocks/ai-eval-guardrail-block'
import { AiKnowledgeRagBlock } from '@/components/blocks/ai-knowledge-rag-block'
import { AiPromptPlaygroundBlock } from '@/components/blocks/ai-prompt-playground-block'
import { AnalyticsFinancialReportBlock } from '@/components/blocks/analytics-financial-report-block'
import { AnalyticsGrowthBlock } from '@/components/blocks/analytics-growth-block'
import { AuditLogBlock } from '@/components/blocks/audit-log-block'
import { AuthLoginBlock } from '@/components/blocks/auth-login-block'
import { AuthOnboardingWizardBlock } from '@/components/blocks/auth-onboarding-wizard-block'
import { AuthSecurityRecoveryBlock } from '@/components/blocks/auth-security-recovery-block'
import { BillingUsageBlock } from '@/components/blocks/billing-usage-block'
import { CalendarBookingBlock } from '@/components/blocks/calendar-booking-block'
import { CommerceCheckoutFlowBlock } from '@/components/blocks/commerce-checkout-flow-block'
import { CommerceOrderFulfillmentBlock } from '@/components/blocks/commerce-order-fulfillment-block'
import { CommerceProductCatalogBlock } from '@/components/blocks/commerce-product-catalog-block'
import { CsvImportBlock } from '@/components/blocks/csv-import-block'
import { DashboardArrangeBlock } from '@/components/blocks/dashboard-arrange-block'
import { DashboardCommandSearchBlock } from '@/components/blocks/dashboard-command-search-block'
import { DashboardKpiOverviewBlock } from '@/components/blocks/dashboard-kpi-overview-block'
import { DataManagementBlock } from '@/components/blocks/data-management-block'
import { DevOpsReleaseGateBlock } from '@/components/blocks/devops-release-gate-block'
import { FileBrowserBlock } from '@/components/blocks/file-browser-block'
import { FinancePnlJournalBlock } from '@/components/blocks/finance-pnl-journal-block'
import { FinanceTransferFxBlock } from '@/components/blocks/finance-transfer-fx-block'
import { GanttBlock } from '@/components/blocks/gantt-block'
import { KanbanBoardBlock } from '@/components/blocks/kanban-board-block'
import { MarketOverviewBlock } from '@/components/blocks/market-overview-block'
import { NotificationsInboxBlock } from '@/components/blocks/notifications-inbox-block'
import { OpsCicdConsoleBlock } from '@/components/blocks/ops-cicd-console-block'
import { OpsIncidentCommandBlock } from '@/components/blocks/ops-incident-command-block'
import { PortfolioOverviewBlock } from '@/components/blocks/portfolio-overview-block'
import { PricingComparisonBlock } from '@/components/blocks/pricing-comparison-block'
import { RolesPermissionsBlock } from '@/components/blocks/roles-permissions-block'
import { ScheduleAssignBlock } from '@/components/blocks/schedule-assign-block'
import { SettingsAccountBlock } from '@/components/blocks/settings-account-block'
import { SettingsApiWebhooksBlock } from '@/components/blocks/settings-api-webhooks-block'
import { SettingsIntegrationsBlock } from '@/components/blocks/settings-integrations-block'
import { SocialCreatorHubBlock } from '@/components/blocks/social-creator-hub-block'
import { SocialFeedComposerBlock } from '@/components/blocks/social-feed-composer-block'
import { SocialLandingShowcaseBlock } from '@/components/blocks/social-landing-showcase-block'
import { SortableListBlock } from '@/components/blocks/sortable-list-block'
import { SplitInboxBlock } from '@/components/blocks/split-inbox-block'
import { StockTradingBlock } from '@/components/blocks/stock-trading-block'
import { TeamMembersBlock } from '@/components/blocks/team-members-block'
import { TopologyHealthPanelBlock } from '@/components/blocks/topology-health-panel-block'
import { WorkspaceApprovalCenterBlock } from '@/components/blocks/workspace-approval-center-block'
import { WorkspaceOnboardingHubBlock } from '@/components/blocks/workspace-onboarding-hub-block'
import { WorkspaceReviewCommentsBlock } from '@/components/blocks/workspace-review-comments-block'
import { WorkspaceRoadmapBlock } from '@/components/blocks/workspace-roadmap-block'
import { CommerceProductDetailBlock } from '@/components/blocks/commerce-product-detail-block'
import { CommerceProductReviewsBlock } from '@/components/blocks/commerce-product-reviews-block'
import { CommerceFoodMenuBlock } from '@/components/blocks/commerce-food-menu-block'
import { FinanceTransactionListBlock } from '@/components/blocks/finance-transaction-list-block'
import { FinanceInvoiceBlock } from '@/components/blocks/finance-invoice-block'
import { FinanceExpenseClaimBlock } from '@/components/blocks/finance-expense-claim-block'
import { WorkspaceCustomerProfileBlock } from '@/components/blocks/workspace-customer-profile-block'
import { WorkspaceLeaveRequestBlock } from '@/components/blocks/workspace-leave-request-block'
import { OpsStatusPageBlock } from '@/components/blocks/ops-status-page-block'
import { OpsLogSearchBlock } from '@/components/blocks/ops-log-search-block'
import { OpsFeatureFlagsBlock } from '@/components/blocks/ops-feature-flags-block'
import { AiMeetingNotesBlock } from '@/components/blocks/ai-meeting-notes-block'
import { SettingsNotificationPreferencesBlock } from '@/components/blocks/settings-notification-preferences-block'
import { SettingsAppearanceBlock } from '@/components/blocks/settings-appearance-block'
import { SocialHelpCenterBlock } from '@/components/blocks/social-help-center-block'
import { SocialChangelogBlock } from '@/components/blocks/social-changelog-block'
import { LifeCourseOutlineBlock } from '@/components/blocks/life-course-outline-block'
import { LifeWorkoutSessionBlock } from '@/components/blocks/life-workout-session-block'
import { LifeFlightSearchBlock } from '@/components/blocks/life-flight-search-block'
import { LifeEventRegistrationBlock } from '@/components/blocks/life-event-registration-block'
import { SiteHeaderBlock } from '@/components/blocks/site-header-block'
import { SiteTestimonialsBlock } from '@/components/blocks/site-testimonials-block'
import { SiteFooterBlock } from '@/components/blocks/site-footer-block'
import { MediaPhotoWallBlock } from '@/components/blocks/media-photo-wall-block'
import { MediaMagazineBlock } from '@/components/blocks/media-magazine-block'
import { MediaStreamShelfBlock } from '@/components/blocks/media-stream-shelf-block'
import { SiteSurveyBlock } from '@/components/blocks/site-survey-block'
import { LifeStaySearchBlock } from '@/components/blocks/life-stay-search-block'
import { LifeClinicBookingBlock } from '@/components/blocks/life-clinic-booking-block'
import { AuthProfileSelectBlock } from '@/components/blocks/auth-profile-select-block'
import { WorkspaceDocEditorBlock } from '@/components/blocks/workspace-doc-editor-block'
import { WorkspaceSpreadsheetBlock } from '@/components/blocks/workspace-spreadsheet-block'
import { WorkspaceOrgChartBlock } from '@/components/blocks/workspace-org-chart-block'
import { AiCodeReviewBlock } from '@/components/blocks/ai-code-review-block'
import { WorkspaceLocalePreviewBlock } from '@/components/blocks/workspace-locale-preview-block'
import { DashboardPeriodReportBlock } from '@/components/blocks/dashboard-period-report-block'
import { LifeIntakeFormBlock } from '@/components/blocks/life-intake-form-block'
import { FinanceChartAnalysisBlock } from '@/components/blocks/finance-chart-analysis-block'
import { OpsWorkflowBuilderBlock } from '@/components/blocks/ops-workflow-builder-block'
import { SocialLiveRoomBlock } from '@/components/blocks/social-live-room-block'

export type BlockPreviewRenderers = Record<string, () => React.ReactNode>

export const BLOCK_PREVIEW_RENDERERS: BlockPreviewRenderers = {
  'auth-login-block': () => <AuthLoginBlock />,
  'auth-onboarding-wizard-block': () => <AuthOnboardingWizardBlock />,
  'auth-security-recovery-block': () => <AuthSecurityRecoveryBlock />,
  'dashboard-kpi-overview-block': () => <DashboardKpiOverviewBlock />,
  'data-management-block': () => <DataManagementBlock />,
  'dashboard-arrange-block': () => <DashboardArrangeBlock />,
  'csv-import-block': () => <CsvImportBlock />,
  'analytics-growth-block': () => <AnalyticsGrowthBlock />,
  'analytics-financial-report-block': () => <AnalyticsFinancialReportBlock />,
  'dashboard-command-search-block': () => <DashboardCommandSearchBlock />,
  'calendar-booking-block': () => <CalendarBookingBlock />,
  'split-inbox-block': () => <SplitInboxBlock />,
  'file-browser-block': () => <FileBrowserBlock />,
  'notifications-inbox-block': () => <NotificationsInboxBlock />,
  'kanban-board-block': () => <KanbanBoardBlock />,
  'gantt-block': () => <GanttBlock today={new Date(2026, 10, 19)} />,
  'sortable-list-block': () => <SortableListBlock />,
  'schedule-assign-block': () => <ScheduleAssignBlock />,
  'workspace-approval-center-block': () => <WorkspaceApprovalCenterBlock />,
  'workspace-onboarding-hub-block': () => <WorkspaceOnboardingHubBlock />,
  'workspace-roadmap-block': () => <WorkspaceRoadmapBlock />,
  'workspace-review-comments-block': () => <WorkspaceReviewCommentsBlock />,
  'ai-chat-workbench-block': () => <AiChatWorkbenchBlock />,
  'ai-agent-ops-block': () => <AiAgentOpsBlock />,
  'ai-knowledge-rag-block': () => <AiKnowledgeRagBlock />,
  'ai-eval-guardrail-block': () => <AiEvalGuardrailBlock />,
  'ai-prompt-playground-block': () => <AiPromptPlaygroundBlock />,
  'topology-health-panel-block': () => <TopologyHealthPanelBlock />,
  'devops-release-gate-block': () => <DevOpsReleaseGateBlock />,
  'ops-incident-command-block': () => <OpsIncidentCommandBlock />,
  'ops-cicd-console-block': () => <OpsCicdConsoleBlock />,
  'settings-account-block': () => <SettingsAccountBlock />,
  'team-members-block': () => <TeamMembersBlock />,
  'roles-permissions-block': () => <RolesPermissionsBlock />,
  'audit-log-block': () => <AuditLogBlock />,
  'settings-integrations-block': () => <SettingsIntegrationsBlock />,
  'settings-api-webhooks-block': () => <SettingsApiWebhooksBlock />,
  'pricing-comparison-block': () => <PricingComparisonBlock />,
  'billing-usage-block': () => <BillingUsageBlock />,
  'commerce-checkout-flow-block': () => <CommerceCheckoutFlowBlock />,
  'commerce-order-fulfillment-block': () => <CommerceOrderFulfillmentBlock />,
  'commerce-product-catalog-block': () => <CommerceProductCatalogBlock />,
  'stock-trading-block': () => <StockTradingBlock />,
  'market-overview-block': () => <MarketOverviewBlock />,
  'portfolio-overview-block': () => <PortfolioOverviewBlock />,
  'finance-transfer-fx-block': () => <FinanceTransferFxBlock />,
  'finance-pnl-journal-block': () => <FinancePnlJournalBlock />,
  'social-creator-hub-block': () => <SocialCreatorHubBlock />,
  'social-feed-composer-block': () => <SocialFeedComposerBlock />,
  'social-landing-showcase-block': () => <SocialLandingShowcaseBlock />,
  'commerce-product-detail-block': () => <CommerceProductDetailBlock />,
  'commerce-product-reviews-block': () => <CommerceProductReviewsBlock />,
  'commerce-food-menu-block': () => <CommerceFoodMenuBlock />,
  'finance-transaction-list-block': () => <FinanceTransactionListBlock />,
  'finance-invoice-block': () => <FinanceInvoiceBlock />,
  'finance-expense-claim-block': () => <FinanceExpenseClaimBlock />,
  'workspace-customer-profile-block': () => <WorkspaceCustomerProfileBlock />,
  'workspace-leave-request-block': () => <WorkspaceLeaveRequestBlock />,
  'ops-status-page-block': () => <OpsStatusPageBlock />,
  'ops-log-search-block': () => <OpsLogSearchBlock />,
  'ops-feature-flags-block': () => <OpsFeatureFlagsBlock />,
  'ai-meeting-notes-block': () => <AiMeetingNotesBlock />,
  'settings-notification-preferences-block': () => <SettingsNotificationPreferencesBlock />,
  'settings-appearance-block': () => <SettingsAppearanceBlock />,
  'social-help-center-block': () => <SocialHelpCenterBlock />,
  'social-changelog-block': () => <SocialChangelogBlock />,
  'life-course-outline-block': () => <LifeCourseOutlineBlock />,
  'life-workout-session-block': () => <LifeWorkoutSessionBlock />,
  'life-flight-search-block': () => <LifeFlightSearchBlock />,
  'life-event-registration-block': () => <LifeEventRegistrationBlock />,
  'site-header-block': () => <SiteHeaderBlock />,
  'site-testimonials-block': () => <SiteTestimonialsBlock />,
  'site-footer-block': () => <SiteFooterBlock />,
  'media-photo-wall-block': () => <MediaPhotoWallBlock />,
  'media-magazine-block': () => <MediaMagazineBlock />,
  'media-stream-shelf-block': () => <MediaStreamShelfBlock />,
  'site-survey-block': () => <SiteSurveyBlock />,
  'life-stay-search-block': () => <LifeStaySearchBlock />,
  'life-clinic-booking-block': () => <LifeClinicBookingBlock />,
  'auth-profile-select-block': () => <AuthProfileSelectBlock />,
  'workspace-doc-editor-block': () => <WorkspaceDocEditorBlock />,
  'workspace-spreadsheet-block': () => <WorkspaceSpreadsheetBlock />,
  'workspace-org-chart-block': () => <WorkspaceOrgChartBlock />,
  'ai-code-review-block': () => <AiCodeReviewBlock />,
  'workspace-locale-preview-block': () => <WorkspaceLocalePreviewBlock />,
  'dashboard-period-report-block': () => <DashboardPeriodReportBlock />,
  'life-intake-form-block': () => <LifeIntakeFormBlock />,
  'finance-chart-analysis-block': () => <FinanceChartAnalysisBlock />,
  'ops-workflow-builder-block': () => <OpsWorkflowBuilderBlock />,
  'social-live-room-block': () => <SocialLiveRoomBlock />,
}
