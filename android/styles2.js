// Safety Screen Styles
const safetyStyles = StyleSheet.create({
  safetyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  periodButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  periodButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#E5E7EB',
  },
  periodButtonActive: {
    backgroundColor: '#3B82F6',
  },
  periodButtonText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: '#FFFFFF',
  },

  // Score Container
  scoreContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  scoreCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  scoreCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 8,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 16,
  },
  scoreValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  scoreSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 12,
  },
  savingsCard: {
    backgroundColor: '#DCFCE7',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  savingsTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#166534',
  },
  savingsAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#15803D',
  },

  // Metrics Card
  metricsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  metricsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  metricItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    flex: 1,
  },
  metricRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metricBar: {
    width: 40,
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
  },
  metricProgress: {
    height: 6,
    borderRadius: 3,
  },
  metricScore: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
    minWidth: 20,
  },
  metricTrend: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  // Driving Events
  drivingEvents: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  eventPositive: {
    backgroundColor: '#DCFCE7',
  },
  eventNegative: {
    backgroundColor: '#FEE2E2',
  },
  eventLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  eventIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  eventType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  eventLocation: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  eventDetails: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },
  eventImpact: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  eventImpactPositive: {
    backgroundColor: '#BBF7D0',
  },
  eventImpactNegative: {
    backgroundColor: '#FECACA',
  },
  eventImpactText: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  // Achievements
  achievements: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  achievementGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementCard: {
    width: (width - 64) / 2,
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 2,
  },
  achievementEarned: {
    backgroundColor: '#DCFCE7',
    borderColor: '#10B981',
  },
  achievementLocked: {
    backgroundColor: '#F9FAFB',
    borderColor: '#E5E7EB',
  },
  achievementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  achievementIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  achievementName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  achievementDescription: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  achievementDate: {
    fontSize: 10,
    color: '#10B981',
  },
  achievementProgress: {
    marginTop: 4,
  },
  achievementProgressBar: {
    width: '100%',
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    marginBottom: 4,
  },
  achievementProgressFill: {
    height: 4,
    backgroundColor: '#3B82F6',
    borderRadius: 2,
  },
  achievementProgressText: {
    fontSize: 10,
    color: '#6B7280',
    textAlign: 'right',
  },

  // Safety Tips
  safetyTips: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipsToggle: {
    backgroundColor: '#3B82F6',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 12,
  },
  tipsToggleText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  tipsContainer: {
    gap: 8,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    borderRadius: 8,
  },
  tipHigh: {
    backgroundColor: '#FEE2E2',
  },
  tipMedium: {
    backgroundColor: '#FEF3C7',
  },
  tipLow: {
    backgroundColor: '#DBEAFE',
  },
  tipIcon: {
    fontSize: 16,
    marginRight: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 4,
  },
  tipPriority: {
    fontSize: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  tipPriorityHigh: {
    backgroundColor: '#FECACA',
    color: '#991B1B',
  },
  tipPriorityMedium: {
    backgroundColor: '#FDE68A',
    color: '#92400E',
  },
  tipPriorityLow: {
    backgroundColor: '#BFDBFE',
    color: '#1E40AF',
  },

  // Emergency Contacts
  emergencyContacts: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emergencyButton: {
    backgroundColor: '#FEE2E2',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  emergencyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#991B1B',
    marginBottom: 4,
  },
  emergencyNumber: {
    fontSize: 12,
    color: '#DC2626',
  },

  // Insurance Benefits
  insuranceBenefits: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  benefitCard: {
    backgroundColor: '#DCFCE7',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  benefitTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#166534',
  },
  benefitValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#15803D',
  },
  benefitSavings: {
    fontSize: 10,
    color: '#16A34A',
  },
});

// Profile Screen Styles
const profileStyles = StyleSheet.create({
  profileHeader: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarContainer: {
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#6B7280',
  },

  // Profile Form
  profileForm: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 6,
  },
  formInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#1F2937',
  },
  formInputDisabled: {
    backgroundColor: '#F9FAFB',
    color: '#6B7280',
  },
  formHint: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 4,
  },
  formActions: {
    flexDirection: 'row',
    gap: 12,
  },
  formButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  formButtonPrimary: {
    backgroundColor: '#3B82F6',
  },
  formButtonSecondary: {
    backgroundColor: '#6B7280',
  },
  formButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  formButtonTextSecondary: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  // Profile Settings
  profileSettings: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingText: {
    fontSize: 14,
    color: '#1F2937',
  },
  settingArrow: {
    fontSize: 18,
    color: '#9CA3AF',
  },

  // Profile Actions
  profileActions: {
    marginBottom: 20,
  },
  actionButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: '#EF4444',
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

// Admin Dashboard Styles
const adminStyles = StyleSheet.create({
  adminHeader: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  adminTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  adminHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  systemStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  systemStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  systemStatusText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1F2937',
  },
  logoutButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },

  // Admin Navigation
  adminNavigation: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 8,
  },
  adminNavItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 80,
  },
  adminNavItemActive: {
    backgroundColor: '#3B82F6',
  },
  adminNavIcon: {
    fontSize: 16,
    marginBottom: 4,
  },
  adminNavText: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '500',
  },
  adminNavTextActive: {
    color: '#FFFFFF',
  },

  // Admin Content
  adminContent: {
    flex: 1,
    padding: 16,
  },
  adminStatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  adminStatCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    width: (width - 48) / 2,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  adminStatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  adminStatIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  adminStatTitle: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '500',
  },
  adminStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },

  // Admin Sections
  adminSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  adminSectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },

  // Traffic Items
  trafficItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
    borderRadius: 6,
    marginBottom: 6,
  },
  trafficRoute: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1F2937',
  },
  trafficSpeed: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  // Traffic Status Items
  trafficStatusItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  trafficStatusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trafficStatusIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  trafficStatusRoute: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  trafficStatusText: {
    fontSize: 12,
    color: '#6B7280',
    textTransform: 'capitalize',
  },
  trafficStatusRight: {
    alignItems: 'flex-end',
  },
  trafficStatusSpeed: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  trafficStatusLabel: {
    fontSize: 10,
    color: '#6B7280',
  },

  // Prediction Stats
  predictionStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  predictionStat: {
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
  },
  predictionValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E40AF',
  },
  predictionLabel: {
    fontSize: 10,
    color: '#3730A3',
    textAlign: 'center',
  },

  // Violation Items
  violationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  violationLeft: {
    flex: 1,
  },
  violationPlate: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
  },
  violationDetails: {
    fontSize: 10,
    color: '#6B7280',
  },
  violationRight: {
    alignItems: 'flex-end',
  },
  violationAmount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  violationStatus: {
    fontSize: 10,
    fontWeight: '500',
  },

  // Incident Styles
  incidentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  incidentStats: {
    flexDirection: 'row',
    gap: 16,
  },
  incidentStat: {
    alignItems: 'center',
  },
  incidentStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  incidentStatLabel: {
    fontSize: 10,
    color: '#6B7280',
  },
  incidentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  incidentId: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
  },
  incidentSeverity: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  severityHigh: {
    backgroundColor: '#FEE2E2',
  },
  severityMedium: {
    backgroundColor: '#FEF3C7',
  },
  severityLow: {
    backgroundColor: '#DCFCE7',
  },
  incidentSeverityText: {
    fontSize: 10,
    fontWeight: '600',
  },
  incidentType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 8,
  },
  incidentLocation: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  incidentTime: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },
  incidentActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  incidentStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusActive: {
    backgroundColor: '#FEE2E2',
  },
  statusDispatched: {
    backgroundColor: '#FEF3C7',
  },
  statusResolved: {
    backgroundColor: '#DCFCE7',
  },
  incidentStatusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  dispatchButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
  },
  dispatchButtonText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  resolveButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
  },
  resolveButtonText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },

  // Revenue Styles
  revenueSourceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  revenueSourceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  revenueSourceColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  revenueSourceName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  revenueSourceRight: {
    alignItems: 'flex-end',
  },
  revenueSourceAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  revenueSourcePercentage: {
    fontSize: 12,
    color: '#6B7280',
  },
  revenueAnalytics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  revenueAnalyticItem: {
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
  },
  revenueAnalyticValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#15803D',
  },
  revenueAnalyticLabel: {
    fontSize: 10,
    color: '#166534',
    textAlign: 'center',
  },

  // User Styles
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  userAvatarText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  userEmail: {
    fontSize: 12,
    color: '#6B7280',
  },
  userStatus: {
    alignItems: 'flex-end',
  },
  userStatusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  userStatusActive: {
    backgroundColor: '#DCFCE7',
  },
  userStatusInactive: {
    backgroundColor: '#F3F4F6',
  },
  userStatusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  userTime: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
  },
  userStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  userStatItem: {
    alignItems: 'center',
    backgroundColor: '#F5F3FF',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
  },
  userStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#7C3AED',
  },
  userStatLabel: {
    fontSize: 10,
    color: '#5B21B6',
    textAlign: 'center',
  },

  // System Health Styles
  serviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  serviceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceStatus: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 12,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  serviceRight: {
    alignItems: 'flex-end',
  },
  serviceStatusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#15803D',
  },
  serviceUptime: {
    fontSize: 10,
    color: '#166534',
  },
  systemEvent: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  systemEventSuccess: {
    backgroundColor: '#DCFCE7',
  },
  systemEventWarning: {
    backgroundColor: '#FEF3C7',
  },
  systemEventInfo: {
    backgroundColor: '#DBEAFE',
  },
  systemEventText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 4,
  },
  systemEventTime: {
    fontSize: 10,
    color: '#6B7280',
  },
});

// Combine all styles
export const allStyles = StyleSheet.create({
  ...styles,
  ...safetyStyles,
  ...profileStyles,
  ...adminStyles,
});