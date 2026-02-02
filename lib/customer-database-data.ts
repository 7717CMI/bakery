// Customer Intelligence Database Data
// Add your customer records here

export interface CustomerData {
  // Customer Information (7 fields) - Proposition 1
  sNo: number
  customerCompanyName: string
  typeOfBusiness: string
  primaryFoodProductType: string
  facilityType: string
  installedSortingCapacity: string
  numberOfSortingLines: string
  keyContactPerson: string

  // Contact Details (5 fields) - Proposition 1
  designationRole: string
  emailAddress: string
  phoneWhatsApp: string
  linkedInProfile: string
  websiteUrl: string

  // Procurement & Purchase Metrics (4 fields) - Proposition 2
  annualProcurementBudget: string
  preferredProcurementModel: string
  averageProcurementLeadTime: string
  replacementCycle: string

  // Digital & Technology Adoption Metrics (5 fields) - Proposition 3
  levelOfAutomation: string
  aiMachineVisionAdoption: string
  roboticsAdoptionLevel: string
  predictiveMaintenanceTools: string
  remoteMonitoringCapability: string

  // Future Demand & Expansion Metrics (4 fields) - Proposition 3
  plannedCapacityExpansion: string
  expectedNewEquipmentPurchases: string
  newProductLaunchPlans: string
  newFacilityConstruction: string

  // CMI Insights (2 fields) - Proposition 3
  customerBenchmarkingSummary: string
  additionalComments: string
}

// ============================================
// SAMPLE CUSTOMER DATA
// ============================================

export const customerDatabaseRecords: CustomerData[] = [
  {
    sNo: 1,
    customerCompanyName: 'ABC Fresh Produce Ltd',
    typeOfBusiness: 'Food Processor',
    primaryFoodProductType: 'Fruits & Vegetables',
    facilityType: 'Processing Plant',
    installedSortingCapacity: '10 tons/hour',
    numberOfSortingLines: '3',
    keyContactPerson: 'John Smith',
    designationRole: 'Operations Manager',
    emailAddress: 'john.smith@abcfresh.com',
    phoneWhatsApp: '+91 98765 43210',
    linkedInProfile: 'linkedin.com/in/johnsmith',
    websiteUrl: 'www.abcfresh.com',
    annualProcurementBudget: '$500,000',
    preferredProcurementModel: 'OEM Direct',
    averageProcurementLeadTime: '12 weeks',
    replacementCycle: '7 years',
    levelOfAutomation: 'Semi Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoptionLevel: 'Medium',
    predictiveMaintenanceTools: 'Low',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: '25%',
    expectedNewEquipmentPurchases: '2 sorting lines',
    newProductLaunchPlans: 'Organic produce line',
    newFacilityConstruction: 'No',
    customerBenchmarkingSummary: 'High potential customer',
    additionalComments: 'Strong growth trajectory'
  },
  {
    sNo: 2,
    customerCompanyName: 'Global Grains Co',
    typeOfBusiness: 'Agribusiness Operator',
    primaryFoodProductType: 'Grains & Pulses',
    facilityType: 'Sorting Center',
    installedSortingCapacity: '15 tons/hour',
    numberOfSortingLines: '5',
    keyContactPerson: 'Sarah Johnson',
    designationRole: 'Plant Manager',
    emailAddress: 'sarah.j@globalgrains.com',
    phoneWhatsApp: '+91 98234 56789',
    linkedInProfile: 'linkedin.com/in/sarahjohnson',
    websiteUrl: 'www.globalgrains.com',
    annualProcurementBudget: '$750,000',
    preferredProcurementModel: 'Distributor',
    averageProcurementLeadTime: '16 weeks',
    replacementCycle: '8 years',
    levelOfAutomation: 'Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoptionLevel: 'High',
    predictiveMaintenanceTools: 'Medium',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: '40%',
    expectedNewEquipmentPurchases: '3 sorting lines + AI vision',
    newProductLaunchPlans: 'Premium snacks line',
    newFacilityConstruction: 'Yes',
    customerBenchmarkingSummary: 'Strategic account - High volume',
    additionalComments: 'Expanding to new regions'
  },
  {
    sNo: 3,
    customerCompanyName: 'Premium Nuts Ltd',
    typeOfBusiness: 'Food Processor',
    primaryFoodProductType: 'Nuts & Dates',
    facilityType: 'Processing Plant',
    installedSortingCapacity: '5 tons/hour',
    numberOfSortingLines: '2',
    keyContactPerson: 'Michael Brown',
    designationRole: 'Technical Director',
    emailAddress: 'm.brown@premiumnuts.com',
    phoneWhatsApp: '+91 99887 65432',
    linkedInProfile: 'linkedin.com/in/michaelbrown',
    websiteUrl: 'www.premiumnuts.com',
    annualProcurementBudget: '$300,000',
    preferredProcurementModel: 'System Integrator',
    averageProcurementLeadTime: '10 weeks',
    replacementCycle: '6 years',
    levelOfAutomation: 'Semi Automatic',
    aiMachineVisionAdoption: 'No',
    roboticsAdoptionLevel: 'None',
    predictiveMaintenanceTools: 'Low',
    remoteMonitoringCapability: 'No',
    plannedCapacityExpansion: '15%',
    expectedNewEquipmentPurchases: '1 sorting line',
    newProductLaunchPlans: 'Premiumization focus',
    newFacilityConstruction: 'No',
    customerBenchmarkingSummary: 'Premium segment player',
    additionalComments: 'Quality over volume'
  },
  {
    sNo: 4,
    customerCompanyName: 'Fresh Valley Packagers',
    typeOfBusiness: 'Packager',
    primaryFoodProductType: 'Fruits & Vegetables',
    facilityType: 'Packaging Center',
    installedSortingCapacity: '8 tons/hour',
    numberOfSortingLines: '3',
    keyContactPerson: 'Emily Davis',
    designationRole: 'Packaging Manager',
    emailAddress: 'emily.d@freshvalley.com',
    phoneWhatsApp: '+91 98102 34567',
    linkedInProfile: 'linkedin.com/in/emilydavis',
    websiteUrl: 'www.freshvalley.com',
    annualProcurementBudget: '$400,000',
    preferredProcurementModel: 'OEM Direct',
    averageProcurementLeadTime: '14 weeks',
    replacementCycle: '7 years',
    levelOfAutomation: 'Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoptionLevel: 'Medium',
    predictiveMaintenanceTools: 'High',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: '30%',
    expectedNewEquipmentPurchases: '2 sorting + packaging lines',
    newProductLaunchPlans: 'Ready-to-eat snacks',
    newFacilityConstruction: 'No',
    customerBenchmarkingSummary: 'Fast growing packager',
    additionalComments: 'Technology focused'
  },
  {
    sNo: 5,
    customerCompanyName: 'AgriTech Distribution',
    typeOfBusiness: 'Distributor',
    primaryFoodProductType: 'Grains & Pulses',
    facilityType: 'Distribution Center',
    installedSortingCapacity: '20 tons/hour',
    numberOfSortingLines: '6',
    keyContactPerson: 'Robert Williams',
    designationRole: 'Supply Chain Head',
    emailAddress: 'robert.w@agritechdist.com',
    phoneWhatsApp: '+91 97654 32109',
    linkedInProfile: 'linkedin.com/in/robertwilliams',
    websiteUrl: 'www.agritechdist.com',
    annualProcurementBudget: '$1,000,000',
    preferredProcurementModel: 'Distributor',
    averageProcurementLeadTime: '18 weeks',
    replacementCycle: '10 years',
    levelOfAutomation: 'Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoptionLevel: 'High',
    predictiveMaintenanceTools: 'High',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: '50%',
    expectedNewEquipmentPurchases: '4 sorting lines + automation',
    newProductLaunchPlans: 'Regional expansion',
    newFacilityConstruction: 'Yes',
    customerBenchmarkingSummary: 'Market leader - High priority',
    additionalComments: 'Long-term partnership potential'
  },
  {
    sNo: 6,
    customerCompanyName: 'Golden Harvest Foods',
    typeOfBusiness: 'Agribusiness Operator',
    primaryFoodProductType: 'Grains & Pulses',
    facilityType: 'Processing Plant',
    installedSortingCapacity: '12 tons/hour',
    numberOfSortingLines: '4',
    keyContactPerson: 'David Martinez',
    designationRole: 'Production Director',
    emailAddress: 'd.martinez@goldenfoods.com',
    phoneWhatsApp: '+91 98111 22333',
    linkedInProfile: 'linkedin.com/in/davidmartinez',
    websiteUrl: 'www.goldenfoods.com',
    annualProcurementBudget: '$600,000',
    preferredProcurementModel: 'OEM Direct',
    averageProcurementLeadTime: '15 weeks',
    replacementCycle: '8 years',
    levelOfAutomation: 'Semi Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoptionLevel: 'Medium',
    predictiveMaintenanceTools: 'Medium',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: '35%',
    expectedNewEquipmentPurchases: '2 sorting lines',
    newProductLaunchPlans: 'Organic grains line',
    newFacilityConstruction: 'No',
    customerBenchmarkingSummary: 'Growing mid-tier player',
    additionalComments: 'Looking for automation upgrades'
  },
  {
    sNo: 7,
    customerCompanyName: 'Tropical Fruits International',
    typeOfBusiness: 'Food Processor',
    primaryFoodProductType: 'Fruits & Vegetables',
    facilityType: 'Processing Plant',
    installedSortingCapacity: '18 tons/hour',
    numberOfSortingLines: '7',
    keyContactPerson: 'Jennifer Lee',
    designationRole: 'Operations Head',
    emailAddress: 'j.lee@tropicalfruits.com',
    phoneWhatsApp: '+91 99222 33444',
    linkedInProfile: 'linkedin.com/in/jenniferlee',
    websiteUrl: 'www.tropicalfruits.com',
    annualProcurementBudget: '$850,000',
    preferredProcurementModel: 'Distributor',
    averageProcurementLeadTime: '20 weeks',
    replacementCycle: '9 years',
    levelOfAutomation: 'Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoptionLevel: 'High',
    predictiveMaintenanceTools: 'High',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: '45%',
    expectedNewEquipmentPurchases: '3 sorting lines + robotics',
    newProductLaunchPlans: 'Export-ready premium fruits',
    newFacilityConstruction: 'Yes',
    customerBenchmarkingSummary: 'Export-focused major player',
    additionalComments: 'Interested in latest AI technology'
  },
  {
    sNo: 8,
    customerCompanyName: 'Heritage Nuts & Dates Co',
    typeOfBusiness: 'Packager',
    primaryFoodProductType: 'Nuts & Dates',
    facilityType: 'Packaging Center',
    installedSortingCapacity: '6 tons/hour',
    numberOfSortingLines: '2',
    keyContactPerson: 'Ahmed Hassan',
    designationRole: 'Quality Manager',
    emailAddress: 'a.hassan@heritagenuts.com',
    phoneWhatsApp: '+91 98333 44555',
    linkedInProfile: 'linkedin.com/in/ahmedhassan',
    websiteUrl: 'www.heritagenuts.com',
    annualProcurementBudget: '$250,000',
    preferredProcurementModel: 'System Integrator',
    averageProcurementLeadTime: '8 weeks',
    replacementCycle: '5 years',
    levelOfAutomation: 'Manual',
    aiMachineVisionAdoption: 'No',
    roboticsAdoptionLevel: 'None',
    predictiveMaintenanceTools: 'Low',
    remoteMonitoringCapability: 'No',
    plannedCapacityExpansion: '10%',
    expectedNewEquipmentPurchases: '1 sorting line',
    newProductLaunchPlans: 'Premium date packaging',
    newFacilityConstruction: 'No',
    customerBenchmarkingSummary: 'Niche premium segment',
    additionalComments: 'Traditional methods, gradual modernization'
  },
  {
    sNo: 9,
    customerCompanyName: 'MegaMart Supply Chain',
    typeOfBusiness: 'Distributor',
    primaryFoodProductType: 'Fruits & Vegetables',
    facilityType: 'Distribution Center',
    installedSortingCapacity: '25 tons/hour',
    numberOfSortingLines: '8',
    keyContactPerson: 'Linda Thompson',
    designationRole: 'VP Logistics',
    emailAddress: 'l.thompson@megamart.com',
    phoneWhatsApp: '+91 98444 55666',
    linkedInProfile: 'linkedin.com/in/lindathompson',
    websiteUrl: 'www.megamart.com',
    annualProcurementBudget: '$1,200,000',
    preferredProcurementModel: 'OEM Direct',
    averageProcurementLeadTime: '22 weeks',
    replacementCycle: '12 years',
    levelOfAutomation: 'Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoptionLevel: 'High',
    predictiveMaintenanceTools: 'High',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: '60%',
    expectedNewEquipmentPurchases: '5 sorting lines + full automation',
    newProductLaunchPlans: 'Multi-channel distribution expansion',
    newFacilityConstruction: 'Yes',
    customerBenchmarkingSummary: 'Major retail chain - Top priority',
    additionalComments: 'Enterprise-level contract opportunity'
  },
  {
    sNo: 10,
    customerCompanyName: 'Sunrise Grains Processing',
    typeOfBusiness: 'Agribusiness Operator',
    primaryFoodProductType: 'Grains & Pulses',
    facilityType: 'Sorting Center',
    installedSortingCapacity: '14 tons/hour',
    numberOfSortingLines: '5',
    keyContactPerson: 'Rajiv Patel',
    designationRole: 'Facility Manager',
    emailAddress: 'r.patel@sunrisegrains.com',
    phoneWhatsApp: '+91 98555 66777',
    linkedInProfile: 'linkedin.com/in/rajivpatel',
    websiteUrl: 'www.sunrisegrains.com',
    annualProcurementBudget: '$450,000',
    preferredProcurementModel: 'Distributor',
    averageProcurementLeadTime: '13 weeks',
    replacementCycle: '7 years',
    levelOfAutomation: 'Semi Automatic',
    aiMachineVisionAdoption: 'No',
    roboticsAdoptionLevel: 'Low',
    predictiveMaintenanceTools: 'Low',
    remoteMonitoringCapability: 'No',
    plannedCapacityExpansion: '20%',
    expectedNewEquipmentPurchases: '2 sorting lines',
    newProductLaunchPlans: 'Value-added grain products',
    newFacilityConstruction: 'No',
    customerBenchmarkingSummary: 'Mid-tier growth potential',
    additionalComments: 'Budget-conscious, seeking value'
  }
]

// ============================================
// INSTRUCTIONS FOR ADDING DATA
// ============================================
//
// 1. Copy the example structure above
// 2. Fill in all fields with your customer data
// 3. For fields not applicable, use 'N/A' or empty string ''
// 4. Email addresses should be valid format: 'name@domain.com'
// 5. LinkedIn profiles: 'linkedin.com/in/username' (no https://)
// 6. Website URLs: 'www.example.com' (no https://)
// 7. Phone numbers: Use format '+XX XXXXX XXXXX'
//
// Field Groups by Proposition Level:
// - Proposition 1 (Basic): Shows first 13 fields (Customer Info + Contact Details)
// - Proposition 2 (Advanced): Adds 3 more fields (Needs & Pain Points)
// - Proposition 3 (Premium): Adds 7 more fields (Purchasing + Opportunity + Insights)
//
// All 23 fields must be provided for each customer record.
