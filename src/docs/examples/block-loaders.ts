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
}
