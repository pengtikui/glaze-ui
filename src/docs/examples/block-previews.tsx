import * as React from 'react'
import { AiAgentOpsBlock } from '@/components/blocks/ai-agent-ops-block'
import { AiChatWorkbenchBlock } from '@/components/blocks/ai-chat-workbench-block'
import { AuditLogBlock } from '@/components/blocks/audit-log-block'
import { AuthLoginBlock } from '@/components/blocks/auth-login-block'
import { BillingUsageBlock } from '@/components/blocks/billing-usage-block'
import { CalendarBookingBlock } from '@/components/blocks/calendar-booking-block'
import { CsvImportBlock } from '@/components/blocks/csv-import-block'
import { DashboardArrangeBlock } from '@/components/blocks/dashboard-arrange-block'
import { DashboardKpiOverviewBlock } from '@/components/blocks/dashboard-kpi-overview-block'
import { DataManagementBlock } from '@/components/blocks/data-management-block'
import { DevOpsReleaseGateBlock } from '@/components/blocks/devops-release-gate-block'
import { FileBrowserBlock } from '@/components/blocks/file-browser-block'
import { KanbanBoardBlock } from '@/components/blocks/kanban-board-block'
import { MarketOverviewBlock } from '@/components/blocks/market-overview-block'
import { NotificationsInboxBlock } from '@/components/blocks/notifications-inbox-block'
import { PortfolioOverviewBlock } from '@/components/blocks/portfolio-overview-block'
import { PricingComparisonBlock } from '@/components/blocks/pricing-comparison-block'
import { RolesPermissionsBlock } from '@/components/blocks/roles-permissions-block'
import { ScheduleAssignBlock } from '@/components/blocks/schedule-assign-block'
import { SettingsAccountBlock } from '@/components/blocks/settings-account-block'
import { SortableListBlock } from '@/components/blocks/sortable-list-block'
import { SplitInboxBlock } from '@/components/blocks/split-inbox-block'
import { StockTradingBlock } from '@/components/blocks/stock-trading-block'
import { TeamMembersBlock } from '@/components/blocks/team-members-block'
import { TopologyHealthPanelBlock } from '@/components/blocks/topology-health-panel-block'

export const BLOCK_PREVIEW_RENDERERS: Record<string, () => React.ReactNode> = {
  'auth-login-block': () => <AuthLoginBlock />,
  'dashboard-kpi-overview-block': () => <DashboardKpiOverviewBlock />,
  'data-management-block': () => <DataManagementBlock />,
  'pricing-comparison-block': () => <PricingComparisonBlock />,
  'settings-account-block': () => <SettingsAccountBlock />,
  'calendar-booking-block': () => <CalendarBookingBlock />,
  'ai-chat-workbench-block': () => <AiChatWorkbenchBlock />,
  'team-members-block': () => <TeamMembersBlock />,
  'split-inbox-block': () => <SplitInboxBlock />,
  'topology-health-panel-block': () => <TopologyHealthPanelBlock />,
  'kanban-board-block': () => <KanbanBoardBlock />,
  'sortable-list-block': () => <SortableListBlock />,
  'dashboard-arrange-block': () => <DashboardArrangeBlock />,
  'schedule-assign-block': () => <ScheduleAssignBlock />,
  'stock-trading-block': () => <StockTradingBlock />,
  'market-overview-block': () => <MarketOverviewBlock />,
  'portfolio-overview-block': () => <PortfolioOverviewBlock />,
  'ai-agent-ops-block': () => <AiAgentOpsBlock />,
  'roles-permissions-block': () => <RolesPermissionsBlock />,
  'audit-log-block': () => <AuditLogBlock />,
  'billing-usage-block': () => <BillingUsageBlock />,
  'file-browser-block': () => <FileBrowserBlock />,
  'csv-import-block': () => <CsvImportBlock />,
  'notifications-inbox-block': () => <NotificationsInboxBlock />,
  'devops-release-gate-block': () => <DevOpsReleaseGateBlock />,
}
