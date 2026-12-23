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
}
