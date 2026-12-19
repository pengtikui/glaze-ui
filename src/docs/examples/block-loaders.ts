import type * as React from 'react'

/**
 * Lazy per-block chunks for the standalone `/view/blocks/:slug` canvases (also embedded as
 * iframes on /blocks), so each canvas only downloads the one block it shows.
 * The eager equivalent for the /blocks index is `BLOCK_PREVIEW_RENDERERS`.
 */
export const BLOCK_LOADERS: Record<string, () => Promise<React.ComponentType>> = {
  'auth-login-block': () =>
    import('@/components/blocks/auth-login-block').then((m) => m.AuthLoginBlock),
  'dashboard-kpi-overview-block': () =>
    import('@/components/blocks/dashboard-kpi-overview-block').then((m) => m.DashboardKpiOverviewBlock),
  'data-management-block': () =>
    import('@/components/blocks/data-management-block').then((m) => m.DataManagementBlock),
  'pricing-comparison-block': () =>
    import('@/components/blocks/pricing-comparison-block').then((m) => m.PricingComparisonBlock),
  'settings-account-block': () =>
    import('@/components/blocks/settings-account-block').then((m) => m.SettingsAccountBlock),
  'calendar-booking-block': () =>
    import('@/components/blocks/calendar-booking-block').then((m) => m.CalendarBookingBlock),
  'ai-chat-workbench-block': () =>
    import('@/components/blocks/ai-chat-workbench-block').then((m) => m.AiChatWorkbenchBlock),
  'team-members-block': () =>
    import('@/components/blocks/team-members-block').then((m) => m.TeamMembersBlock),
  'split-inbox-block': () =>
    import('@/components/blocks/split-inbox-block').then((m) => m.SplitInboxBlock),
  'topology-health-panel-block': () =>
    import('@/components/blocks/topology-health-panel-block').then((m) => m.TopologyHealthPanelBlock),
  'kanban-board-block': () =>
    import('@/components/blocks/kanban-board-block').then((m) => m.KanbanBoardBlock),
  'sortable-list-block': () =>
    import('@/components/blocks/sortable-list-block').then((m) => m.SortableListBlock),
  'dashboard-arrange-block': () =>
    import('@/components/blocks/dashboard-arrange-block').then((m) => m.DashboardArrangeBlock),
  'schedule-assign-block': () =>
    import('@/components/blocks/schedule-assign-block').then((m) => m.ScheduleAssignBlock),
  'stock-trading-block': () =>
    import('@/components/blocks/stock-trading-block').then((m) => m.StockTradingBlock),
  'market-overview-block': () =>
    import('@/components/blocks/market-overview-block').then((m) => m.MarketOverviewBlock),
  'portfolio-overview-block': () =>
    import('@/components/blocks/portfolio-overview-block').then((m) => m.PortfolioOverviewBlock),
  'ai-agent-ops-block': () =>
    import('@/components/blocks/ai-agent-ops-block').then((m) => m.AiAgentOpsBlock),
  'roles-permissions-block': () =>
    import('@/components/blocks/roles-permissions-block').then((m) => m.RolesPermissionsBlock),
  'audit-log-block': () =>
    import('@/components/blocks/audit-log-block').then((m) => m.AuditLogBlock),
  'billing-usage-block': () =>
    import('@/components/blocks/billing-usage-block').then((m) => m.BillingUsageBlock),
  'file-browser-block': () =>
    import('@/components/blocks/file-browser-block').then((m) => m.FileBrowserBlock),
  'csv-import-block': () =>
    import('@/components/blocks/csv-import-block').then((m) => m.CsvImportBlock),
  'notifications-inbox-block': () =>
    import('@/components/blocks/notifications-inbox-block').then((m) => m.NotificationsInboxBlock),
  'devops-release-gate-block': () =>
    import('@/components/blocks/devops-release-gate-block').then((m) => m.DevOpsReleaseGateBlock),
}
