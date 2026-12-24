import type * as React from 'react'

/**
 * Lazy per-page chunks for the standalone `/view/pages/:slug` canvases, so opening one demo
 * page (or embedding it in an iframe) does not download the others.
 */
export const PAGE_LOADERS: Record<string, () => Promise<React.ComponentType>> = {
  'mail-desk': () => import('@/registry/glaze/pages/mail-desk-page').then((m) => m.MailDeskPage),
  'calendar-planner': () =>
    import('@/registry/glaze/pages/calendar-planner-page').then((m) => m.CalendarPlannerPage),
  'crm-pipeline': () => import('@/registry/glaze/pages/crm-pipeline-page').then((m) => m.CrmPipelinePage),
  'settings-portal': () =>
    import('@/registry/glaze/pages/settings-portal-page').then((m) => m.SettingsPortalPage),
  'auth-onboarding': () =>
    import('@/registry/glaze/pages/auth-onboarding-page').then((m) => m.AuthOnboardingPage),
  'admin-shell': () => import('@/registry/glaze/pages/admin-shell-demo').then((m) => m.AdminShellDemoPage),
  'ai-studio': () => import('@/registry/glaze/pages/ai-studio-demo').then((m) => m.AiStudioDemoPage),
  'network-topology': () =>
    import('@/registry/glaze/pages/network-topology-demo').then((m) => m.NetworkTopologyDemoPage),
  'home-network': () => import('@/registry/glaze/pages/home-network-demo').then((m) => m.HomeNetworkDemoPage),
  homelab: () => import('@/registry/glaze/pages/homelab-demo').then((m) => m.HomelabDemoPage),
  workspace: () => import('@/registry/glaze/pages/workspace-demo').then((m) => m.WorkspaceDemoPage),
  'smart-home': () => import('@/registry/glaze/pages/smart-home-demo').then((m) => m.SmartHomeDemoPage),
  analytics: () => import('@/registry/glaze/pages/analytics-demo').then((m) => m.AnalyticsDemoPage),
  'personal-os': () => import('@/registry/glaze/pages/personal-os-demo').then((m) => m.PersonalOsDemoPage),
  'cloud-ops': () => import('@/registry/glaze/pages/cloud-ops-demo').then((m) => m.CloudOpsDemoPage),
  'project-kanban': () =>
    import('@/registry/glaze/pages/project-kanban-page').then((m) => m.ProjectKanbanPage),
  'dashboard-builder': () =>
    import('@/registry/glaze/pages/dashboard-builder-page').then((m) => m.DashboardBuilderPage),
  'stock-terminal': () =>
    import('@/registry/glaze/pages/stock-terminal-page').then((m) => m.StockTerminalPage),
  'wealth-dashboard': () =>
    import('@/registry/glaze/pages/wealth-dashboard-page').then((m) => m.WealthDashboardPage),
  landing: () => import('@/registry/glaze/pages/landing-page').then((m) => m.LandingPage),
  'article-reader': () =>
    import('@/registry/glaze/pages/article-reader-page').then((m) => m.ArticleReaderPage),
  'product-detail': () =>
    import('@/registry/glaze/pages/product-detail-page').then((m) => m.ProductDetailPage),
  checkout: () => import('@/registry/glaze/pages/checkout-page').then((m) => m.CheckoutPage),
  'pos-register': () => import('@/registry/glaze/pages/pos-register-page').then((m) => m.PosRegisterPage),
  inventory: () => import('@/registry/glaze/pages/inventory-page').then((m) => m.InventoryPage),
  'support-inbox': () => import('@/registry/glaze/pages/support-inbox-page').then((m) => m.SupportInboxPage),
  recruiting: () => import('@/registry/glaze/pages/recruiting-page').then((m) => m.RecruitingPage),
  'course-player': () => import('@/registry/glaze/pages/course-player-page').then((m) => m.CoursePlayerPage),
  'trip-planner': () => import('@/registry/glaze/pages/trip-planner-page').then((m) => m.TripPlannerPage),
  'health-report': () => import('@/registry/glaze/pages/health-report-page').then((m) => m.HealthReportPage),
  'sql-console': () => import('@/registry/glaze/pages/sql-console-page').then((m) => m.SqlConsolePage),
  'music-player': () => import('@/registry/glaze/pages/music-player-page').then((m) => m.MusicPlayerPage),
  'magazine': () => import('@/registry/glaze/pages/magazine-page').then((m) => m.MagazinePage),
  'stay-booking': () => import('@/registry/glaze/pages/stay-booking-page').then((m) => m.StayBookingPage),
  'portfolio': () => import('@/registry/glaze/pages/portfolio-page').then((m) => m.PortfolioPage),
  'event-invite': () => import('@/registry/glaze/pages/event-invite-page').then((m) => m.EventInvitePage),
  'kiosk-order': () => import('@/registry/glaze/pages/kiosk-order-page').then((m) => m.KioskOrderPage),
  'design-editor': () => import('@/registry/glaze/pages/design-editor-page').then((m) => m.DesignEditorPage),
  'factory-board': () => import('@/registry/glaze/pages/factory-board-page').then((m) => m.FactoryBoardPage),
  'learning-path': () => import('@/registry/glaze/pages/learning-path-page').then((m) => m.LearningPathPage),
  'dispatch-map': () => import('@/registry/glaze/pages/dispatch-map-page').then((m) => m.DispatchMapPage),
}
