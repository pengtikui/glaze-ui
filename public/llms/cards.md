# Glaze 242 Specialized Cards Catalog

Cards are specialized Bento components on the same dimension as UI components. Install any card via `npx shadcn@latest add @glaze/<slug>` and import from `@/components/cards/<slug>`.

| Code | Component | Registry Name | Size | Domain | Slots / Structure |
| --- | --- | --- | --- | --- | --- |
| S1 | `StatusCard` | `@glaze/status-card` | S | ops | System Status — Label · large status text · status dot |
| S2 | `MetricCard` | `@glaze/metric-card` | S | metrics | KPI Metric — Label · primary figure · unit · icon |
| S3 | `ProgressCard` | `@glaze/progress-card` | S | metrics | Progress & Quota — Label · percentage or used/total · linear progress bar · caption |
| S4 | `RingCard` | `@glaze/ring-card` | S | metrics | Ring Progress & Score — Single or multi-ring radial progress · center metric · legend |
| S5 | `SparkMetricCard` | `@glaze/spark-metric-card` | S | metrics | Sparkline Metric — KPI · delta pill · area, bar, or line sparkline |
| S6 | `DotMatrixCard` | `@glaze/dot-matrix-card` | S | metrics | Dot Matrix — Label · 24-dot matrix · summary stat |
| S7 | `GaugeCard` | `@glaze/gauge-card` | S | metrics | Arc Gauge — Label · arc gauge · percentage |
| S8 | `QuickEntryCard` | `@glaze/quick-entry-card` | S | controls | Quick Entry — Icon or platform badge · title · count badge · arrow |
| S9 | `CompareCard` | `@glaze/compare-card` | S | metrics | Two-Item Compare — Paired comparison bars · delta |
| S10 | `CountdownCard` | `@glaze/countdown-card` | S | life | Countdown — Event name · days remaining · progress blocks |
| S11 | `SwitchCard` | `@glaze/switch-card` | S | controls | Quick Switch — Icon · live Switch toggle |
| S12 | `MembersCard` | `@glaze/members-card` | S | workspace | Team Members — Headcount · avatar group · activity note |
| S13 | `ClockCard` | `@glaze/clock-card` | S | life | World Clock — City · live time · date |
| S14 | `WeatherCard` | `@glaze/weather-card` | S | life | Weather — City · temperature · feels-like and humidity |
| S15 | `BatteryCard` | `@glaze/battery-card` | S | life | Battery Level — Device · 5-cell charge bar · remaining runtime |
| S16 | `TemperatureCard` | `@glaze/temperature-card` | S | life | Thermostat — Room · interactive +/- temperature controls |
| S17 | `StreakCard` | `@glaze/streak-card` | S | life | Daily Streak — Day count · 7-day completion dots |
| S18 | `RatingCard` | `@glaze/rating-card` | S | metrics | Star Rating — Large score · 5-star display · review count |
| S19 | `SliderControlCard` | `@glaze/slider-control-card` | S | controls | Slider Control — Live value · embedded Slider |
| S20 | `MiniCalendarDayCard` | `@glaze/mini-calendar-day-card` | S | life | Today Date — Month pill · oversized day number · event count |
| S21 | `HealthPulseCard` | `@glaze/health-pulse-card` | S | health | Heart Rate — Large BPM value · ECG sparkline |
| S22 | `WaterIntakeCard` | `@glaze/water-intake-card` | S | health | Water Intake — Cup count · interactive +1 increment |
| S23 | `SignalStrengthCard` | `@glaze/signal-strength-card` | S | ops | Signal Strength — SSID · 4-bar signal indicator · latency |
| S24 | `DiskTempCard` | `@glaze/disk-temp-card` | S | ops | Hardware Temp — Temperature · vertical thermometer bar · device name |
| S25 | `TagCloudCard` | `@glaze/tag-cloud-card` | S | workspace | Tag Cloud — Title · multi-hue HueTag cluster |
| S26 | `QuickActionGridCard` | `@glaze/quick-action-grid-card` | S | controls | Quick Actions — 4 high-density shortcut buttons |
| S27 | `AiTokenBudgetCard` | `@glaze/ai-token-budget-card` | S | ai | Token Budget — Radial token usage · cache hit rate · cost |
| S28 | `AiAgentStatusCard` | `@glaze/ai-agent-status-card` | S | ai | Agent Status — Model badge · status dot · active subagent count |
| S29 | `SocialFollowerCard` | `@glaze/social-follower-card` | S | social | Followers — Platform preset · follower count · growth pill · follow button |
| S30 | `SocialStatusCard` | `@glaze/social-status-card` | S | social | Social Status — Platform badge · status dot · current activity |
| S31 | `SocialQrCard` | `@glaze/social-qr-card` | S | social | QR Contact — Brand badge · adaptive dot QR code · one-click handle copy |
| S32 | `SocialSupportCard` | `@glaze/social-support-card` | S | social | Creator Support — Supporter avatars · goal progress bar · tiered tip options |
| S33 | `SocialCommunityInviteCard` | `@glaze/social-community-invite-card` | S | social | Community Invite — Online status dot · member avatars · one-click join button |
| S34 | `QuoteCard` | `@glaze/quote-card` | S | finance | Market Quote — Ticker/pair · change pill · last price · intraday sparkline · high/low |
| S35 | `MarketSentimentCard` | `@glaze/market-sentiment-card` | S | finance | Market Sentiment — Sentiment pill · 4-segment arc gauge with needle · prior day/week delta |
| S36 | `HoldActionCard` | `@glaze/hold-action-card` | S | controls | Hold to Confirm — Risky action note · press-and-hold confirmation button |
| S37 | `SslCertExpiryCard` | `@glaze/ssl-cert-expiry-card` | S | ops | SSL Certificate — Domain · days left · auto-renew status · expiry bar |
| S38 | `SavingsGoalCard` | `@glaze/savings-goal-card` | S | finance | Savings Goal — Saved amount · target percentage · progress bar · monthly contribution |
| S39 | `PollCard` | `@glaze/poll-card` | S | workspace | Quick Poll — Question · votable option bars · live percentages and vote counts |
| S40 | `BrandColorCard` | `@glaze/brand-color-card` | S | controls | Brand Color — Color sample · contrast ratio · color picker |
| S41 | `AirQualityCard` | `@glaze/air-quality-card` | S | life | Air Quality — Location · AQI and level · six-level scale · pollutant readings |
| S42 | `MedicationCard` | `@glaze/medication-card` | S | health | Medication Reminder — Medicine and dosage · doses of the day · take button |
| S43 | `BloodPressureCard` | `@glaze/blood-pressure-card` | S | health | Blood Pressure — Systolic and diastolic · normal range scale · pulse and time |
| S44 | `ReadingProgressCard` | `@glaze/reading-progress-card` | S | learning | Reading Progress — Cover · title and author · page progress · time left |
| S45 | `FlashcardCard` | `@glaze/flashcard-card` | S | learning | Flashcard — Word and pronunciation · reveal meaning · known or not |
| S46 | `ParkingCard` | `@glaze/parking-card` | S | travel | Parking — Space and car park · time parked · fee · pay button |
| S47 | `LeaveBalanceCard` | `@glaze/leave-balance-card` | S | workspace | Leave Balance — Kinds of leave · days left and granted · progress bars |
| S48 | `VinylCard` | `@glaze/vinyl-card` | S | media | Vinyl Record — Record label cover · track and artist · spins while playing |
| S49 | `MoonPhaseCard` | `@glaze/moon-phase-card` | S | life | Moon Phase — Moon shape · phase name · moonrise and moonset |
| S50 | `WindCompassCard` | `@glaze/wind-compass-card` | S | life | Wind Compass — Compass · wind direction and speed · gusts |
| S51 | `MoodCard` | `@glaze/mood-card` | S | health | Mood — Face · mood slider · color that follows the mood |
| S52 | `TypeSpecimenCard` | `@glaze/type-specimen-card` | S | media | Type Specimen — Large letters · typeface name · weights |
| W1 | `AreaTrendCard` | `@glaze/area-trend-card` | W | charts | Area Trend — Single or stacked area chart · current value · legend |
| W2 | `LineTrendCard` | `@glaze/line-trend-card` | W | charts | Line Trend & Target — Dual-line comparison or target reference line · status pill |
| W3 | `AppLauncherCard` | `@glaze/app-launcher-card` | W | controls | App Launcher — 8-tile colorful app shortcut grid |
| W4 | `StepsCard` | `@glaze/steps-card` | W | workspace | Step Flow — Numbered progress steps · active step indicator |
| W5 | `ObjectDetailCard` | `@glaze/object-detail-card` | W | ops | Object Details — Icon · title · key-value attributes |
| W6 | `MultiMetricCard` | `@glaze/multi-metric-card` | W | metrics | Multi-Metric — 3-column metrics · optional deltas and mini bars |
| W7 | `HeatmapCard` | `@glaze/heatmap-card` | W | charts | Activity Heatmap — 7×24 intensity matrix grid |
| W8 | `AlertBannerCard` | `@glaze/alert-banner-card` | W | ops | Alert Banner — Title · description · action button |
| W9 | `DistributionBarCard` | `@glaze/distribution-bar-card` | W | metrics | Distribution Bar — Stacked proportional color bar · horizontal legend or vertical breakdown |
| W10 | `MediaPlayerCard` | `@glaze/media-player-card` | W | life | Media Player — Cover art · play/pause/skip · scrubber bar · compact S mode |
| W11 | `UptimeStripCard` | `@glaze/uptime-strip-card` | W | ops | 30-Day Uptime — 30 daily availability bars · hover tooltip |
| W12 | `ProfileCard` | `@glaze/profile-card` | W | social | Profile Bio — Verified avatar · bio/role · follow/share actions or 3-column stats |
| W13 | `CommandLauncherCard` | `@glaze/command-launcher-card` | W | controls | Command Search — Inline fuzzy command filtering and execution |
| W14 | `FlightRouteCard` | `@glaze/flight-route-card` | W | travel | Flight Route — Airport codes · dashed flight path · gate info |
| W15 | `WeatherForecastCard` | `@glaze/weather-forecast-card` | W | life | 5-Day Forecast — 5-day high/low temperatures and precipitation chance |
| W16 | `ServerResourceCard` | `@glaze/server-resource-card` | W | ops | Server Resources — Node name · status · resource usage rings |
| W17 | `BudgetMeterCard` | `@glaze/budget-meter-card` | W | commerce | Budget Meter — Threshold-aware semantic Meter · category tags |
| W18 | `PomodoroCard` | `@glaze/pomodoro-card` | W | life | Pomodoro Timer — Live countdown timer · start/reset controls |
| W19 | `QuickNoteCard` | `@glaze/quick-note-card` | W | life | Quick Note — Editable note area · character count |
| W20 | `DeviceControlStripCard` | `@glaze/device-control-strip-card` | W | life | Device Switches — 3 toggleable smart device switches |
| W21 | `MilestoneBannerCard` | `@glaze/milestone-banner-card` | W | workspace | Milestone — Version tag · progress bar · owner avatars |
| W22 | `CodeDeployCard` | `@glaze/code-deploy-card` | W | ops | Deployment Status — Repository · branch · commit SHA · build duration |
| W23 | `NotificationDigestCard` | `@glaze/notification-digest-card` | W | workspace | Notification Digest — Unread count · category tags · latest preview |
| W24 | `HorizontalBarRankCard` | `@glaze/horizontal-bar-rank-card` | W | charts | Horizontal Bar Rank — Rounded horizontal bar chart · hover tooltips |
| W25 | `AiPromptBarCard` | `@glaze/ai-prompt-bar-card` | W | ai | AI Prompt Bar — Model selector · reasoning and web-search toggles · quick suggestions |
| W26 | `AiApprovalCard` | `@glaze/ai-approval-card` | W | ai | Agent Approval — Risk level · command preview · approve/reject buttons |
| W27 | `DateRangeCard` | `@glaze/date-range-card` | W | workspace | Date Range — Cross-month range selection and quick preset switcher |
| W28 | `OtpVerifyCard` | `@glaze/otp-verify-card` | W | controls | Two-Factor Verify — 6-digit verification code input with live validation |
| W29 | `NodeHealthChainCard` | `@glaze/node-health-chain-card` | W | ops | Service Chain — Upstream dependency chain with hop latency |
| W30 | `SocialPlatformRowCard` | `@glaze/social-platform-row-card` | W | social | Platform Followers — Total audience · 4-platform follower counts and growth rates |
| W31 | `SocialPostHighlightCard` | `@glaze/social-post-highlight-card` | W | social | Pinned Post — Account handle · pinned post body · interactive like and engagement counts |
| W32 | `SocialNewsletterCard` | `@glaze/social-newsletter-card` | W | social | Newsletter Signup — Reader avatars · latest issue · pill email input and subscribe button |
| W33 | `SocialVideoDropCard` | `@glaze/social-video-drop-card` | W | social | Latest Video — Pastel thumbnail · subscribe and watch-later controls · view metrics |
| W34 | `SocialGithubContribCard` | `@glaze/social-github-contrib-card` | W | social | GitHub Contributions — 7×18 contribution heatmap · streak · language bar and follow button |
| W35 | `SocialAppDownloadCard` | `@glaze/social-app-download-card` | W | social | App Download — App icon · star rating · interactive install/download button |
| W36 | `PortfolioSummaryCard` | `@glaze/portfolio-summary-card` | W | finance | Portfolio Summary — Total equity · PnL pill and return rate · timeframe switcher · NAV area chart |
| W37 | `SectorHeatmapCard` | `@glaze/sector-heatmap-card` | W | finance | Sector Heatmap — Trend legend bar · sector grid tiles · name and percentage change |
| W38 | `CurrencyConverterCard` | `@glaze/currency-converter-card` | W | finance | Currency Converter — Amount input · source/target currency selects · swap button · converted output |
| W39 | `BankCardCard` | `@glaze/bank-card-card` | W | finance | Bank Card — Bank and network · chip · masked number with reveal toggle · available balance |
| W40 | `PowerFlowCard` | `@glaze/power-flow-card` | W | life | Energy Flow — Solar, battery, grid, and load nodes with animated power flow dots |
| W41 | `SinceLastVisitCard` | `@glaze/since-last-visit-card` | W | charts | Since Last Visit — Delta event pill · trend area chart with last-visit reference line |
| W42 | `ForecastAlertCard` | `@glaze/forecast-alert-card` | W | commerce | Quota Forecast Alert — Usage summary · alert pill · dashed forecast curve and quota threshold line |
| W43 | `WebhookRetryCard` | `@glaze/webhook-retry-card` | W | ops | Webhook Retry — Endpoint URL · backoff retry timeline · error code and retry button |
| W44 | `FileDropzoneCard` | `@glaze/file-dropzone-card` | W | controls | File Dropzone — Drag-and-drop area · format limit note · queued file list |
| W45 | `BulletTargetCard` | `@glaze/bullet-target-card` | W | charts | Target Bullet Chart — Actual vs target markers across multiple metrics with range bands |
| W46 | `AiVoiceCard` | `@glaze/ai-voice-card` | W | ai | AI Voice — Animated voice orb and audio bars · state switcher · live captions |
| W47 | `AiGuardrailCard` | `@glaze/ai-guardrail-card` | W | ai | AI Guardrail — Matched policy type · redacted excerpt · allow/block controls |
| W48 | `AiClarifyCard` | `@glaze/ai-clarify-card` | W | ai | AI Clarify — Shortcut-enabled option picker · custom follow-up input |
| W49 | `SubscriptionPlanCard` | `@glaze/subscription-plan-card` | W | commerce | Current Plan — Plan tier · renewal date · seat usage bar · upgrade action |
| W50 | `OrderTrackingCard` | `@glaze/order-tracking-card` | W | commerce | Order Tracking — Order ID · carrier · horizontal milestone track · ETA |
| W51 | `ExperimentCard` | `@glaze/experiment-card` | W | charts | A/B Experiment — Variant vs control conversion rates · confidence · rollout button |
| W52 | `ApiKeyCard` | `@glaze/api-key-card` | W | ops | API Key — Masked key reveal · one-click copy · scopes · rotate button |
| W53 | `OnCallCard` | `@glaze/on-call-card` | W | ops | On-Call Rotation — Primary/backup responder avatars · handoff countdown · page button |
| W54 | `ApprovalRequestCard` | `@glaze/approval-request-card` | W | workspace | Approval Request — Requester avatar · summary · amount/scope · approve/reject actions |
| W55 | `NpsScoreCard` | `@glaze/nps-score-card` | W | metrics | NPS Score — NPS figure · promoter/passive/detractor 3-segment distribution bar |
| W56 | `MemberCodeCard` | `@glaze/member-code-card` | W | commerce | Membership Barcode — Brand and level · points · barcode |
| W57 | `SwipeTransferCard` | `@glaze/swipe-transfer-card` | W | finance | Transfer Confirmation — Recipient and account · amount · slide to confirm |
| W58 | `SleepStagesCard` | `@glaze/sleep-stages-card` | W | health | Sleep Stages — Time asleep · awake, REM, light, and deep stages over the night |
| W59 | `CourseProgressCard` | `@glaze/course-progress-card` | W | learning | Course Progress — Course and current chapter · progress per chapter · continue button |
| W60 | `HotelStayCard` | `@glaze/hotel-stay-card` | W | travel | Hotel Stay — Hotel and address · check-in and check-out · room type · directions and call |
| W61 | `RideTripCard` | `@glaze/ride-trip-card` | W | travel | Ride Trip — Status and arrival · car position · driver and plate · contact buttons |
| W62 | `EvChargingCard` | `@glaze/ev-charging-card` | W | travel | EV Charging — Battery level and time left · target level · power, energy, and cost · stop button |
| W63 | `CouponCard` | `@glaze/coupon-card` | W | commerce | Coupon — Amount and condition · scope · expiry date · claim button |
| W64 | `SupportTicketCard` | `@glaze/support-ticket-card` | W | workspace | Support Ticket — Number and subject · priority · response deadline · customer · accept button |
| W65 | `MeetingRoomCard` | `@glaze/meeting-room-card` | W | workspace | Meeting Room — Room and capacity · current status · bookings of the day · book button |
| W66 | `FeatureFlagCard` | `@glaze/feature-flag-card` | W | ops | Feature Flag — Key and environment · on or off · rollout percentage · segments always on |
| W67 | `LoanRepaymentCard` | `@glaze/loan-repayment-card` | W | finance | Loan Repayment — Principal left · installments paid · next payment · repay early |
| W68 | `LiveStreamCard` | `@glaze/live-stream-card` | W | social | Live Stream — Time on air · current viewers · viewer trend · likes and sales |
| W69 | `BookQuoteCard` | `@glaze/book-quote-card` | W | media | Book Quote — Quote with a highlight · book and author · copy and like |
| W70 | `VoiceMemoCard` | `@glaze/voice-memo-card` | W | media | Voice Memo — Draggable waveform · playback position · length |
| W71 | `StampRewardCard` | `@glaze/stamp-reward-card` | W | commerce | Stamp Card — Shop · stamps · how many are left for the reward |
| W72 | `ScoreboardCard` | `@glaze/scoreboard-card` | W | health | Scoreboard — Score of both teams · match clock · goals |
| W73 | `PostcardCard` | `@glaze/postcard-card` | W | travel | Postcard — Picture · stamp and postmark · message · address |
| W74 | `SunPathCard` | `@glaze/sun-path-card` | W | life | Sunrise and Sunset — Day length · path of the sun · sunrise and sunset times |
| W75 | `TruckLoadCard` | `@glaze/truck-load-card` | W | industry | Truck Load — Plate and dock · pallet spaces · pallets per stop |
| W76 | `AssetLabelCard` | `@glaze/asset-label-card` | W | industry | Asset Label — Part number · Data Matrix code · fields · warning stripe |
| W77 | `PaletteStripCard` | `@glaze/palette-strip-card` | W | controls | Color Palette — Five color strips · lock and shuffle · click to copy |
| T1 | `BarListCard` | `@glaze/bar-list-card` | T | metrics | Ranked Bar List — Total metric · ranked horizontal progress rows |
| T2 | `EventTimelineCard` | `@glaze/event-timeline-card` | T | workspace | Event Timeline — Timestamps · status dots · event descriptions |
| T3 | `BarTrendCard` | `@glaze/bar-trend-card` | T | charts | Bar Trend — Headline number · single or stacked vertical bar chart |
| T4 | `ChecklistCard` | `@glaze/checklist-card` | T | workspace | Checklist — Checkboxes · completion count · category tags |
| T5 | `LeaderboardCard` | `@glaze/leaderboard-card` | T | workspace | Leaderboard — Rank badges · avatars · scores |
| T6 | `FileListCard` | `@glaze/file-list-card` | T | workspace | Recent Files — File type icons · file sizes and timestamps |
| T7 | `ScheduleAgendaCard` | `@glaze/schedule-agenda-card` | T | workspace | Daily Agenda — Color markers · time slots · meeting locations |
| T8 | `DiskPartitionsCard` | `@glaze/disk-partitions-card` | T | ops | Disk Partitions — Per-volume Meters · mount paths |
| T9 | `ContactListCard` | `@glaze/contact-list-card` | T | workspace | Contacts — Avatars · roles · online status dots |
| T10 | `HabitTrackerCard` | `@glaze/habit-tracker-card` | T | life | Habit Tracker — Multiple habits × 7-day pill completion grid |
| T11 | `QuickSettingsCard` | `@glaze/quick-settings-card` | T | controls | Quick Settings — Multiple live Switch preference rows |
| T12 | `FunnelCard` | `@glaze/funnel-card` | T | charts | Conversion Funnel — 4 tapered stage bars · conversion percentages |
| T13 | `RadialGoalsCard` | `@glaze/radial-goals-card` | T | charts | Radial Goals — 3-ring radial progress · goal breakdown rows |
| T14 | `AiPlanQueueCard` | `@glaze/ai-plan-queue-card` | T | ai | AI Plan & Queue — Stage progress bar · execution steps · pending task queue |
| T15 | `AiSourcesCard` | `@glaze/ai-sources-card` | T | ai | Reference Sources — Matched documents · relevance scores · snippet links |
| T16 | `SocialLinksStackCard` | `@glaze/social-links-stack-card` | T | social | Link Stack — Avatar header · stacked pill links · social icon footer |
| T17 | `SocialPresenceListCard` | `@glaze/social-presence-list-card` | T | social | Multi-Platform Presence — Overall availability status · live platform activity and follower rows |
| T18 | `SocialMilestoneFeedCard` | `@glaze/social-milestone-feed-card` | T | social | Follower Milestones — Cross-platform achievement timeline · platform icons and stat pills |
| T19 | `MarketMoversCard` | `@glaze/market-movers-card` | T | finance | Market Movers — List switcher · ranked rows with ticker, price, and percent change |
| T20 | `OrderBookCard` | `@glaze/order-book-card` | T | finance | Order Book — 5 ask depth levels · last price and spread · 5 bid depth levels |
| T21 | `TransactionListCard` | `@glaze/transaction-list-card` | T | finance | Transactions — Type icon · title/memo · signed amount · timestamp |
| T22 | `InvoiceHistoryCard` | `@glaze/invoice-history-card` | T | commerce | Invoice History — Billing period · amount · payment status pill · invoice download |
| T23 | `EventTicketCard` | `@glaze/event-ticket-card` | T | life | Event Ticket — Event and venue · date and seat · entry QR code |
| T24 | `PhotoAdjustCard` | `@glaze/photo-adjust-card` | T | controls | Photo Adjustments — Photo preview · exposure, contrast, and saturation · reset |
| T25 | `NutritionCard` | `@glaze/nutrition-card` | T | health | Nutrition — Calories left · protein, carbs, and fat · meals of the day |
| T26 | `QuizCard` | `@glaze/quiz-card` | T | learning | Quiz — Question progress · options with right or wrong · score |
| T27 | `TransitBoardCard` | `@glaze/transit-board-card` | T | travel | Transit Board — Stop · lines and directions · minutes to arrival · next departure |
| T28 | `ProductCard` | `@glaze/product-card` | T | commerce | Product — Picture · color options · price and rating · favorite · add to cart |
| T29 | `CartSummaryCard` | `@glaze/cart-summary-card` | T | commerce | Cart Summary — Products and quantities · shipping · total · checkout button |
| T30 | `ReviewSummaryCard` | `@glaze/review-summary-card` | T | commerce | Review Summary — Average score · distribution of five ratings · frequent keywords |
| T31 | `SplitBillCard` | `@glaze/split-bill-card` | T | finance | Split Bill — Total and received · amount per person · payment status · remind button |
| T32 | `CandidateCard` | `@glaze/candidate-card` | T | workspace | Candidate — Name and position · hiring stage · key facts · skills · advance or reject |
| T33 | `AiMemoryCard` | `@glaze/ai-memory-card` | T | ai | AI Memory — Remembered facts with dates · main switch · delete each one |
| T34 | `DestinationCard` | `@glaze/destination-card` | T | travel | Destination — Full-bleed picture · place and region · price · save |
| T35 | `StoryCard` | `@glaze/story-card` | T | social | Story — Full-bleed picture · segmented progress · moves on by itself |
| T36 | `LyricsCard` | `@glaze/lyrics-card` | T | media | Lyrics — Lyrics lit line by line · track · play button |
| T37 | `ReceiptCard` | `@glaze/receipt-card` | T | commerce | Receipt — Store · items · total and payment · barcode |
| T38 | `RecipeCard` | `@glaze/recipe-card` | T | life | Recipe — Picture · servings that scale amounts · ingredients |
| T39 | `KeypadCard` | `@glaze/keypad-card` | T | controls | Door Keypad — Code dots · number keys · opened and wrong states |
| T40 | `ReadingStackCard` | `@glaze/reading-stack-card` | T | media | Reading Stack — Pile of articles · swipe to keep or skip · progress |
| T41 | `FloorDirectoryCard` | `@glaze/floor-directory-card` | T | commerce | Floor Directory — Building section · shops · lift position |
| L1 | `HeroMetricCard` | `@glaze/hero-metric-card` | L | metrics | Hero Metric — Dark surface · trend line · 3 secondary metrics |
| L2 | `DonutChartCard` | `@glaze/donut-chart-card` | L | charts | Donut Chart — Multi-segment donut · center total · legend |
| L3 | `ItemListCard` | `@glaze/item-list-card` | L | workspace | Item List — Icons · titles · status pill rows |
| L4 | `CalendarCard` | `@glaze/calendar-card` | L | workspace | Calendar — Month switcher · event dots · date selection |
| L5 | `GroupedBarChartCard` | `@glaze/grouped-bar-chart-card` | L | charts | Grouped Bar Chart — Two-tone side-by-side grouped bars |
| L6 | `KanbanMiniCard` | `@glaze/kanban-mini-card` | L | workspace | Mini Kanban — Column counters · stacked task cards |
| L7 | `ActivityFeedCard` | `@glaze/activity-feed-card` | L | workspace | Activity Feed — Avatars · action targets · timestamps |
| L8 | `ServerRackCard` | `@glaze/server-rack-card` | L | ops | Server Rack — Dark rack bay · status LEDs · load bars |
| L9 | `FloorPlanSensorCard` | `@glaze/floor-plan-sensor-card` | L | life | Room Sensors — 4-room temperature, humidity, and lighting status |
| L10 | `ChatPreviewCard` | `@glaze/chat-preview-card` | L | workspace | Chat Preview — Team message thread · quick reply input |
| L11 | `GalleryShowcaseCard` | `@glaze/gallery-showcase-card` | L | social | Gallery Showcase — 2×2 media tiles or interactive portfolio gallery |
| L12 | `IncidentLogCard` | `@glaze/incident-log-card` | L | ops | Incident Log — Incident IDs · affected services · status badges |
| L13 | `ComposedChartCard` | `@glaze/composed-chart-card` | L | charts | Dual-Axis Composed Chart — Bar, area, and line series with dual Y-axes · supports L/F sizes |
| L14 | `ScatterBubbleCard` | `@glaze/scatter-bubble-card` | L | charts | Scatter & Bubble Chart — Multi-series X/Y points · Z-axis bubble sizing |
| L15 | `MultiRadarCompareCard` | `@glaze/multi-radar-compare-card` | L | charts | Radar Compare — Single/dual series radar · polygon or circular grid toggle |
| L16 | `AiAssistantCard` | `@glaze/ai-assistant-card` | L | ai | AI Assistant — Collapsible streaming reasoning · message stream · live composer |
| L17 | `AiTraceInspectorCard` | `@glaze/ai-trace-inspector-card` | L | ai | AI Trace Inspector — Chain-of-thought steps · retrieval chips · tool inputs and outputs |
| L18 | `ServiceMeshCard` | `@glaze/service-mesh-card` | L | ops | Service Mesh — Core KPI strip · compact interactive topology preview |
| L19 | `QuickFormCard` | `@glaze/quick-form-card` | L | controls | Quick Form — Lightweight ticket submission with live validation |
| L20 | `SocialAudienceTrendCard` | `@glaze/social-audience-trend-card` | L | social | Audience Trend — Platform segmented switcher · area trend · engagement rate and daily net gain |
| L21 | `CandlestickChartCard` | `@glaze/candlestick-chart-card` | L | finance | Candlestick Chart — Timeframe switcher · OHLC candles + MA5 + volume bars · hover crosshair |
| L22 | `AssetAllocationCard` | `@glaze/asset-allocation-card` | L | finance | Asset Allocation — Donut chart with center total · legend rows with weight, value, and delta |
| L23 | `WatchlistCard` | `@glaze/watchlist-card` | L | finance | Watchlist — Group switcher · sparklines · last price · percent change · star toggle |
| L24 | `TradeTicketCard` | `@glaze/trade-ticket-card` | L | finance | Trade Ticket — Buy/sell toggle · order type · stepped quantity · position presets · fee summary |
| L25 | `WaterfallChartCard` | `@glaze/waterfall-chart-card` | L | charts | Waterfall Chart — Positive/negative step bars and total columns for financial attribution |
| L26 | `SankeyFlowCard` | `@glaze/sankey-flow-card` | L | charts | Sankey Flow — Multi-level nodes and proportional flow bands for funnels and cost allocation |
| L27 | `TreemapCard` | `@glaze/treemap-card` | L | charts | Treemap — Proportional area blocks for storage, market cap, or cost share |
| L28 | `AiTraceWaterfallCard` | `@glaze/ai-trace-waterfall-card` | L | ai | AI Trace Waterfall — Multi-stage span latency waterfall · click to inspect details |
| L29 | `JsonInspectorCard` | `@glaze/json-inspector-card` | L | ops | JSON Inspector — Collapsible structured JSON tree · one-click payload copy |
| L30 | `LiveLogCard` | `@glaze/live-log-card` | L | ops | Live Log Stream — Dark monospace log stream · level filter · pause and clear controls |
| L31 | `PnlCalendarCard` | `@glaze/pnl-calendar-card` | L | finance | PnL Calendar — Monthly daily profit/loss heatmap · win rate and net monthly return |
| L32 | `HoldingsCard` | `@glaze/holdings-card` | L | finance | Holdings — Share quantity · cost vs market price · unrealized PnL · weight bars |
| L33 | `OnboardingChecklistCard` | `@glaze/onboarding-checklist-card` | L | workspace | Onboarding Checklist — Activation progress bar · interactive step checklist and quick actions |
| L34 | `GeoRegionCard` | `@glaze/geo-region-card` | L | charts | Regional Distribution — Region code badges · proportional bars · values and YoY change |
| L35 | `GlobeVisitorsCard` | `@glaze/globe-visitors-card` | L | charts | Live Visitors — People online · list of cities · draggable globe |
| L36 | `RunSplitsCard` | `@glaze/run-splits-card` | L | health | Run Splits — Distance, time, pace, and heart rate · pace bar per kilometer |
| L37 | `TripItineraryCard` | `@glaze/trip-itinerary-card` | L | travel | Trip Itinerary — Trip and dates · one tab per day · times, places, and transport |
| L38 | `StockLevelCard` | `@glaze/stock-level-card` | L | commerce | Stock Levels — Products and stock · safety stock marker · days of cover · reorder button |
| L39 | `SeatMapCard` | `@glaze/seat-map-card` | L | travel | Seat Map — Show and time · seat map · selected seats · confirm with price |
| L40 | `ErrorGroupCard` | `@glaze/error-group-card` | L | ops | Error Groups — Error and source · trend of events · affected users · mark as resolved |
| L41 | `PhotoCarouselCard` | `@glaze/photo-carousel-card` | L | media | Photo Carousel — Edge-to-edge pictures · album name · click to enlarge |
| L42 | `CameraFeedCard` | `@glaze/camera-feed-card` | L | life | Camera Feed — Live picture · pan and tilt pad · zoom |
| L43 | `PrizeWheelCard` | `@glaze/prize-wheel-card` | L | commerce | Prize Wheel — Wheel of prizes · spins left · result |
| L44 | `SunburstCard` | `@glaze/sunburst-card` | L | charts | Sunburst — Two rings of shares · items per group |
| L45 | `YearPixelsCard` | `@glaze/year-pixels-card` | L | health | Year in Pixels — One pixel per day · year picker · filter by level |
| L46 | `WarehouseMapCard` | `@glaze/warehouse-map-card` | L | industry | Warehouse Map — Shelves from above · how full each bin is · docks |
| F1 | `DataTableCard` | `@glaze/data-table-card` | F | workspace | Data Table — Full-width table with sorting, search, filters, and column visibility |
| F2 | `HierarchyCard` | `@glaze/hierarchy-card` | F | ops | Hierarchy Tree — Root node · branching child node tree |
| F3 | `PhaseTimelineCard` | `@glaze/phase-timeline-card` | F | workspace | Phase Timeline — Horizontal milestone nodes with connecting track |
| F4 | `KpiStripCard` | `@glaze/kpi-strip-card` | F | metrics | KPI Strip — 4-column full-width headline numbers and period deltas |
| F5 | `PricingPlansCard` | `@glaze/pricing-plans-card` | F | commerce | Pricing Plans — 3-column plan comparison · highlighted recommended tier |
| F6 | `ServiceStatusMatrixCard` | `@glaze/service-status-matrix-card` | F | ops | Service Status Matrix — Per-service uptime strips and status pills |
| F7 | `GanttScheduleCard` | `@glaze/gantt-schedule-card` | F | workspace | Gantt Schedule — Multi-lane timeline bars · assignees |
| F8 | `ReleaseChangelogCard` | `@glaze/release-changelog-card` | F | ops | Release Changelog — 3-column release cards · highlight lists |
| F9 | `ResourceAllocationCard` | `@glaze/resource-allocation-card` | F | metrics | Resource Allocation — Stacked share bar · 4 department quotas and avatars |
| F10 | `CommandPaletteBarCard` | `@glaze/command-palette-bar-card` | F | controls | Command Bar — Dark command trigger bar · ⌘K palette dialog |
| F11 | `MetricComparisonTableCard` | `@glaze/metric-comparison-table-card` | F | metrics | Metric Comparison Table — Horizontal metric matrix · best-value highlights |
| F12 | `InteractiveAnalyticsCard` | `@glaze/interactive-analytics-card` | F | charts | Multi-View Analytics — Instant area/line/bar switcher · 3-KPI summary strip |
| F13 | `AiWorkspaceConsoleCard` | `@glaze/ai-workspace-console-card` | F | ai | AI Code Workspace — Changed file tree · code/diff review · terminal output |
| F14 | `AiModelEvalCard` | `@glaze/ai-model-eval-card` | F | ai | Model Evaluation — Latency, throughput, and reasoning score table · one-click primary route switch |
| F15 | `TopologyMapCard` | `@glaze/topology-map-card` | F | ops | Network Topology — Live traffic edges · upstream/downstream path trace · zoom toolbar |
| F16 | `SplitCompareCard` | `@glaze/split-compare-card` | F | ops | Split Compare — Side-by-side canary configuration and metric comparison with draggable divider |
| F17 | `SocialHubBannerCard` | `@glaze/social-hub-banner-card` | F | social | Social Hub Banner — Creator profile · total followers · 4-column platform grid · featured bar |
| F18 | `StockScreenerCard` | `@glaze/stock-screener-card` | F | finance | Stock Screener — Search + sector filter · multi-metric columns · 7-day sparklines · pagination |
| F19 | `TickerTapeCard` | `@glaze/ticker-tape-card` | F | finance | Ticker Tape — Live label pill + status dot · continuous marquee quote strip |
| F20 | `CohortRetentionCard` | `@glaze/cohort-retention-card` | F | charts | Cohort Retention — Weekly/monthly cohort retention heatmap table |
| F21 | `PipelineRunCard` | `@glaze/pipeline-run-card` | F | ops | CI/CD Pipeline — Multi-stage build and deploy chain · durations, statuses, and retry action |
| F22 | `ShiftRosterCard` | `@glaze/shift-roster-card` | F | workspace | Shift Roster — Staff · shifts of the week · color and hours per shift |
| F23 | `DepartureBoardCard` | `@glaze/departure-board-card` | F | travel | Departure Board — Time and flight · destination · gate · remark |
| F24 | `TournamentBracketCard` | `@glaze/tournament-bracket-card` | F | health | Tournament Bracket — Matches and scores by round · lines to the next round · champion |
| F25 | `StepSequencerCard` | `@glaze/step-sequencer-card` | F | media | Step Sequencer — Tracks · 16 steps · tempo · playback |
| F26 | `MenuBoardCard` | `@glaze/menu-board-card` | F | commerce | Menu Board — Restaurant · dishes by section · prices · spicy and vegetarian marks |
