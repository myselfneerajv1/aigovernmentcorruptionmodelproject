// Mock data for the Indian Government Corruption Detection system

export interface Tender {
  id: string;
  refNo: string;
  title: string;
  department: string;
  state: string;
  value: number;
  publishedDate: string;
  closingDate: string;
  status: "open" | "closed" | "awarded" | "flagged";
  riskScore: number;
  riskFlags: string[];
  bidsReceived: number;
  awardedTo?: string;
  awardedAmount?: number;
}

export interface Vendor {
  id: string;
  name: string;
  cin: string;
  registrationDate: string;
  address: string;
  state: string;
  riskScore: number;
  totalContracts: number;
  totalValue: number;
  isShellCompany: boolean;
  politicalLinks: string[];
  directors: string[];
  flags: string[];
}

export interface Alert {
  id: string;
  type: "high" | "medium" | "low";
  title: string;
  description: string;
  tenderId?: string;
  vendorId?: string;
  createdAt: string;
  status: "new" | "investigating" | "resolved";
}

export interface Politician {
  id: string;
  name: string;
  party: string;
  constituency: string;
  state: string;
  declaredAssets: number;
  declaredLiabilities: number;
  suspiciousIncome: number;
  relatedContracts: number;
  riskScore: number;
  flags: string[];
}

export interface GraphNode {
  id: string;
  label: string;
  type: "tender" | "vendor" | "person" | "bank" | "contract";
  riskScore?: number;
  x?: number;
  y?: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  label: string;
  amount?: number;
}

export const mockTenders: Tender[] = [
  { id: "T001", refNo: "CPPP/2026/MoRTH/NH-48-PKG3", title: "Construction of 4-Lane Highway NH-48 Package 3 (Rajasthan)", department: "MoRTH", state: "Rajasthan", value: 245_00_00_000, publishedDate: "2026-01-15", closingDate: "2026-02-28", status: "flagged", riskScore: 0.89, riskFlags: ["Price 42% above market", "Single qualified bidder", "Vendor linked to PEP"], bidsReceived: 3, awardedTo: "Apex Infra Pvt Ltd", awardedAmount: 267_00_00_000 },
  { id: "T002", refNo: "CPPP/2026/DRDO/EQP-2026-07", title: "Supply of Electronic Surveillance Equipment – Phase II", department: "DRDO", state: "Delhi", value: 87_50_00_000, publishedDate: "2026-02-01", closingDate: "2026-03-15", status: "open", riskScore: 0.34, riskFlags: [], bidsReceived: 7 },
  { id: "T003", refNo: "CPPP/2026/MoHUA/SWCH-MH-12", title: "Swachh Bharat Urban Sanitation – Maharashtra Cluster 12", department: "MoHUA", state: "Maharashtra", value: 52_30_00_000, publishedDate: "2025-12-20", closingDate: "2026-01-30", status: "awarded", riskScore: 0.72, riskFlags: ["Vendor registered 6 months before bid", "Common address with another bidder"], bidsReceived: 4, awardedTo: "GreenTech Solutions", awardedAmount: 54_80_00_000 },
  { id: "T004", refNo: "CPPP/2026/MoE/SCHOOL-UP-45", title: "Construction of Model Schools – Uttar Pradesh Phase 45", department: "MoE", state: "Uttar Pradesh", value: 128_00_00_000, publishedDate: "2026-01-10", closingDate: "2026-02-20", status: "flagged", riskScore: 0.91, riskFlags: ["Cartel detected – 3 bidders share directors", "Price inflated by 55%", "Restrictive tender clause"], bidsReceived: 3, awardedTo: "Bharat Builders Consortium", awardedAmount: 142_00_00_000 },
  { id: "T005", refNo: "CPPP/2026/MoH/HOSP-KA-08", title: "Supply of Medical Equipment to District Hospitals – Karnataka", department: "MoH&FW", state: "Karnataka", value: 34_20_00_000, publishedDate: "2026-02-05", closingDate: "2026-03-10", status: "open", riskScore: 0.21, riskFlags: [], bidsReceived: 12 },
  { id: "T006", refNo: "CPPP/2026/MoRD/PMGSY-BR-22", title: "PMGSY Rural Road Construction – Bihar Lot 22", department: "MoRD", state: "Bihar", value: 67_40_00_000, publishedDate: "2026-01-25", closingDate: "2026-03-01", status: "flagged", riskScore: 0.83, riskFlags: ["Vendor win rate 94%", "Same vendor won last 8 contracts"], bidsReceived: 5, awardedTo: "Patna Road Works Ltd", awardedAmount: 71_20_00_000 },
  { id: "T007", refNo: "CPPP/2026/MoJS/COURT-TN-03", title: "Digitisation of Court Records – Tamil Nadu Phase 3", department: "MoJS", state: "Tamil Nadu", value: 15_80_00_000, publishedDate: "2026-02-10", closingDate: "2026-03-20", status: "open", riskScore: 0.15, riskFlags: [], bidsReceived: 9 },
  { id: "T008", refNo: "CPPP/2026/MoD/AMMO-2026-14", title: "Procurement of Ammunition – Defence Lot 14", department: "MoD", state: "Delhi", value: 312_00_00_000, publishedDate: "2025-11-15", closingDate: "2026-01-15", status: "awarded", riskScore: 0.56, riskFlags: ["Limited competition – 2 bidders"], bidsReceived: 2, awardedTo: "Defence Systems India", awardedAmount: 318_00_00_000 },
  { id: "T009", refNo: "CPPP/2026/MoR/TRACK-WB-19", title: "Modernization of Railway Tracks - Eastern Division (West Bengal)", department: "MoR", state: "West Bengal", value: 450_00_00_000, publishedDate: "2026-01-05", closingDate: "2026-02-15", status: "flagged", riskScore: 0.88, riskFlags: ["Subcontractor linked to ruling party official", "Unjustified timeline extension"], bidsReceived: 4, awardedTo: "Bengal Steel & Infra", awardedAmount: 485_00_00_000 },
  { id: "T010", refNo: "CPPP/2026/MoC/EAUCTION-JH-02", title: "Leasing of Coal Blocks - Jharia Sector 4", department: "MoC", state: "Jharkhand", value: 1200_00_00_000, publishedDate: "2025-12-10", closingDate: "2026-01-25", status: "flagged", riskScore: 0.95, riskFlags: ["Bid rigging suspected", "Winning bid exactly matches reserve price"], bidsReceived: 2, awardedTo: "Eastern Mining Corp", awardedAmount: 1200_00_00_000 },
  { id: "T011", refNo: "CPPP/2026/MeitY/DATACENTER-MH", title: "Setup of National Data Center Node - Mumbai", department: "MeitY", state: "Maharashtra", value: 850_00_00_000, publishedDate: "2026-02-18", closingDate: "2026-04-01", status: "open", riskScore: 0.42, riskFlags: ["Hardware over-invoicing pattern detected in previous bids"], bidsReceived: 6 },
  { id: "T012", refNo: "CPPP/2026/MHA/BORD-FENCE-PB", title: "Enhancement of Border Security Fencing - Punjab Sector", department: "MHA", state: "Punjab", value: 175_00_00_000, publishedDate: "2026-01-20", closingDate: "2026-03-05", status: "awarded", riskScore: 0.31, riskFlags: [], bidsReceived: 8, awardedTo: "SecureLine Defensystems", awardedAmount: 168_50_00_000 },
  { id: "T013", refNo: "CPPP/2026/MoP/GRID-GUJ-11", title: "Solar Power Grid Integration Phase III - Gujarat", department: "MoP", state: "Gujarat", value: 620_00_00_000, publishedDate: "2025-11-01", closingDate: "2025-12-15", status: "awarded", riskScore: 0.68, riskFlags: ["Vendor address matched with fictitious entities"], bidsReceived: 5, awardedTo: "Surya Urja Pvt Ltd", awardedAmount: 645_00_00_000 },
  { id: "T014", refNo: "CPPP/2026/NHAI/EXPRESS-UP-08", title: "Ganga Expressway Package 8 Civil Works", department: "NHAI", state: "Uttar Pradesh", value: 2100_00_00_000, publishedDate: "2025-10-15", closingDate: "2025-12-01", status: "flagged", riskScore: 0.92, riskFlags: ["Environmental clearance bypassed", "Cartel bidding detected (3 entities)"], bidsReceived: 3, awardedTo: "National Builders Group", awardedAmount: 2350_00_00_000 }
];

export const mockVendors: Vendor[] = [
  { id: "V001", name: "Apex Infra Pvt Ltd", cin: "U45200RJ2019PTC067890", registrationDate: "2019-03-15", address: "Plot 45, Industrial Area, Jaipur", state: "Rajasthan", riskScore: 0.87, totalContracts: 23, totalValue: 1450_00_00_000, isShellCompany: false, politicalLinks: ["Rajesh Meena (MLA, Jaipur Rural)"], directors: ["Vikram Singh Shekhawat", "Priya Sharma"], flags: ["Linked to PEP", "Abnormal win rate"] },
  { id: "V002", name: "GreenTech Solutions", cin: "U74999MH2025PTC098765", registrationDate: "2025-06-10", address: "301, Trade Tower, Pune", state: "Maharashtra", riskScore: 0.71, totalContracts: 2, totalValue: 54_80_00_000, isShellCompany: true, politicalLinks: [], directors: ["Amit Deshmukh", "Sunil Patil"], flags: ["Shell company indicators", "Registered < 1 year before bid"] },
  { id: "V003", name: "Bharat Builders Consortium", cin: "U45201UP2017PTC054321", registrationDate: "2017-08-22", address: "12-B, Hazratganj, Lucknow", state: "Uttar Pradesh", riskScore: 0.92, totalContracts: 45, totalValue: 3200_00_00_000, isShellCompany: false, politicalLinks: ["Arvind Yadav (MP, Lucknow)", "Sangeeta Mishra (MLC)"], directors: ["Rajan Kumar", "Deepak Gupta", "Mohit Agarwal"], flags: ["Cartel member", "Political donations to ruling party", "Shared directors with V004"] },
  { id: "V004", name: "Patna Road Works Ltd", cin: "U45100BR2015PTC043210", registrationDate: "2015-04-01", address: "Boring Road, Patna", state: "Bihar", riskScore: 0.81, totalContracts: 34, totalValue: 890_00_00_000, isShellCompany: false, politicalLinks: ["Manoj Kumar (MLA, Patna Sahib)"], directors: ["Deepak Gupta", "Sanjay Prasad"], flags: ["94% win rate", "Shared director with V003"] },
  { id: "V005", name: "Defence Systems India", cin: "U29100DL2010PTC089012", registrationDate: "2010-01-20", address: "Sector 25, Noida", state: "Delhi", riskScore: 0.45, totalContracts: 18, totalValue: 5600_00_00_000, isShellCompany: false, politicalLinks: [], directors: ["Col. (Retd.) Ashok Mehta", "Dr. Priyanka Verma"], flags: ["Limited competition concern"] },
  { id: "V006", name: "Digital Infoway Solutions", cin: "U72200TN2018PTC076543", registrationDate: "2018-11-05", address: "45, Anna Salai, Chennai", state: "Tamil Nadu", riskScore: 0.12, totalContracts: 8, totalValue: 45_00_00_000, isShellCompany: false, politicalLinks: [], directors: ["Karthik Raman", "Lakshmi Narayanan"], flags: [] },
  { id: "V007", name: "Bengal Steel & Infra", cin: "U27100WB2010PTC451278", registrationDate: "2010-08-14", address: "18, Park Street, Kolkata", state: "West Bengal", riskScore: 0.85, totalContracts: 11, totalValue: 980_00_00_000, isShellCompany: false, politicalLinks: ["TMC District Official"], directors: ["Subrato Das", "Animesh Roy"], flags: ["Subcontracting >70% to shell entities", "Timeline extensions pattern"] },
  { id: "V008", name: "Eastern Mining Corp", cin: "U14101JH2020PTC099112", registrationDate: "2020-03-05", address: "Dhanbad Colliery Road, Dhanbad", state: "Jharkhand", riskScore: 0.94, totalContracts: 4, totalValue: 2400_00_00_000, isShellCompany: false, politicalLinks: ["Hemant Soren (former associate)"], directors: ["Rajiv Ranjan", "Kiran Devi"], flags: ["Bid exactly matched reserve price (Collusion risk)"] },
  { id: "V009", name: "National Builders Group", cin: "U45202UP2005PTC022345", registrationDate: "2005-11-12", address: "Gomti Nagar, Lucknow", state: "Uttar Pradesh", riskScore: 0.89, totalContracts: 62, totalValue: 12500_00_00_000, isShellCompany: false, politicalLinks: ["Cabinet Minister (UP)"], directors: ["Rakesh Tiwari", "Sunita Tiwari"], flags: ["Cartel detected", "Environmental clearances bypassed"] },
];

export const mockAlerts: Alert[] = [
  { id: "A001", type: "high", title: "Cartel Detected in UP School Construction", description: "GNN model detected 3 bidders (V003, V004, V007) sharing common directors and registered addresses. Combined contracts worth ₹3,200 Cr.", tenderId: "T004", vendorId: "V003", createdAt: "2026-03-10T14:30:00Z", status: "new" },
  { id: "A002", type: "high", title: "Shell Company Won ₹54.8 Cr Contract", description: "GreenTech Solutions (V002) registered just 6 months before winning a ₹54.8 Cr sanitation contract. No prior experience.", tenderId: "T003", vendorId: "V002", createdAt: "2026-03-09T09:15:00Z", status: "investigating" },
  { id: "A003", type: "medium", title: "Price Inflation: NH-48 Highway", description: "Awarded amount ₹267 Cr is 42% above market estimate of ₹188 Cr for similar projects.", tenderId: "T001", vendorId: "V001", createdAt: "2026-03-08T16:45:00Z", status: "new" },
  { id: "A004", type: "high", title: "Bid Rigging Suspected in Jharia Coal Blocks", description: "Winning bid by Eastern Mining Corp for T010 exactly matched the confidential reserve price of ₹1200 Cr. Clear indicator of leak.", tenderId: "T010", vendorId: "V008", createdAt: "2026-03-07T11:00:00Z", status: "investigating" },
  { id: "A005", type: "high", title: "Subcontracting to Shell Entities", description: "Bengal Steel & Infra (V007) subcontracted 72% of Railway project (T009) to deregistered entities within 15 days of award.", tenderId: "T009", vendorId: "V007", createdAt: "2026-03-07T09:30:00Z", status: "new" },
  { id: "A006", type: "medium", title: "Hardware Over-invoicing - MeitY Servers", description: "NLP engine detected server units priced at 300% regular market rate in the National Data Center setup (T011).", tenderId: "T011", createdAt: "2026-03-06T14:20:00Z", status: "new" },
  { id: "A007", type: "high", title: "Politician-Vendor Nexus in NHAI Expressway", description: "Graph analytics found direct financial transactions between National Builders Group directors and UP Cabinet Minister linked accounts.", tenderId: "T014", vendorId: "V009", createdAt: "2026-03-05T10:15:00Z", status: "investigating" },
];

export const mockPoliticians: Politician[] = [
  { id: "P001", name: "Rajesh Meena", party: "BJP", constituency: "Jaipur Rural", state: "Rajasthan", declaredAssets: 12_50_00_000, declaredLiabilities: 2_30_00_000, suspiciousIncome: 8_40_00_000, relatedContracts: 5, riskScore: 0.78, flags: ["Assets grew 340% in 5 years", "Linked vendor Apex Infra"] },
  { id: "P002", name: "Arvind Yadav", party: "SP", constituency: "Lucknow", state: "Uttar Pradesh", declaredAssets: 45_00_00_000, declaredLiabilities: 5_00_00_000, suspiciousIncome: 22_00_00_000, relatedContracts: 12, riskScore: 0.94, flags: ["₹3,200 Cr in contracts to linked vendors", "Undisclosed property in Dubai"] },
  { id: "P003", name: "Sangeeta Mishra", party: "BJP", constituency: "MLC - UP", state: "Uttar Pradesh", declaredAssets: 8_70_00_000, declaredLiabilities: 1_20_00_000, suspiciousIncome: 4_50_00_000, relatedContracts: 3, riskScore: 0.65, flags: ["Family member is director at V003"] },
  { id: "P004", name: "Manoj Kumar", party: "JDU", constituency: "Patna Sahib", state: "Bihar", declaredAssets: 18_00_00_000, declaredLiabilities: 3_50_00_000, suspiciousIncome: 9_80_00_000, relatedContracts: 8, riskScore: 0.82, flags: ["Patron of Patna Road Works", "Cash deposits during demonetisation"] },
  { id: "P005", name: "Devendra Singh", party: "BJP", constituency: "Kanpur Nagar", state: "Uttar Pradesh", declaredAssets: 55_40_00_000, declaredLiabilities: 12_00_00_000, suspiciousIncome: 18_50_00_000, relatedContracts: 9, riskScore: 0.91, flags: ["Frequent timeline extensions for linked entities", "TMC links in WB projects"] },
  { id: "P006", name: "Sushil Banerjee", party: "TMC", constituency: "Howrah South", state: "West Bengal", declaredAssets: 21_00_00_000, declaredLiabilities: 4_20_00_000, suspiciousIncome: 7_60_00_000, relatedContracts: 4, riskScore: 0.85, flags: ["Unexplained cash flow from V007 subcontractors"] },
];

export const mockGraphNodes: GraphNode[] = [
  { id: "T004", label: "School Construction UP", type: "tender", riskScore: 0.91 },
  { id: "V003", label: "Bharat Builders", type: "vendor", riskScore: 0.92 },
  { id: "V004", label: "Patna Road Works", type: "vendor", riskScore: 0.81 },
  { id: "P002", label: "Arvind Yadav (MP)", type: "person", riskScore: 0.94 },
  { id: "P003", label: "Sangeeta Mishra (MLC)", type: "person", riskScore: 0.65 },
  { id: "B001", label: "SBI A/c ****4521", type: "bank" },
  { id: "B002", label: "PNB A/c ****8903", type: "bank" },
  { id: "C001", label: "Contract ₹142 Cr", type: "contract" },
  { id: "V007", label: "UP Construction Co.", type: "vendor", riskScore: 0.76 },
  { id: "P004", label: "Manoj Kumar (MLA)", type: "person", riskScore: 0.82 },
  { id: "T006", label: "PMGSY Bihar Road", type: "tender", riskScore: 0.83 },
  { id: "C002", label: "Contract ₹71.2 Cr", type: "contract" },
];

export const mockGraphEdges: GraphEdge[] = [
  { source: "T004", target: "V003", label: "AWARDED_TO", amount: 142_00_00_000 },
  { source: "V003", target: "B001", label: "PAID_TO", amount: 85_00_00_000 },
  { source: "B001", target: "P002", label: "OWNED_BY" },
  { source: "V003", target: "P003", label: "DIRECTOR_LINKED" },
  { source: "V003", target: "V004", label: "SHARED_DIRECTOR" },
  { source: "V004", target: "B002", label: "PAID_TO", amount: 45_00_00_000 },
  { source: "B002", target: "P004", label: "OWNED_BY" },
  { source: "T004", target: "V007", label: "BID_BY" },
  { source: "V007", target: "V003", label: "COMMON_ADDRESS" },
  { source: "T006", target: "V004", label: "AWARDED_TO", amount: 71_20_00_000 },
  { source: "T004", target: "C001", label: "CONTRACT" },
  { source: "T006", target: "C002", label: "CONTRACT" },
];

export const dashboardStats = {
  totalTenders: 12847,
  flaggedTenders: 1893,
  amountAtRisk: 47_320_00_00_000,
  totalVendors: 8432,
  shellCompanies: 342,
  activeAlerts: 47,
  monthlyTrend: [
    { month: "Oct", tenders: 980, flagged: 142, amount: 3200 },
    { month: "Nov", tenders: 1120, flagged: 178, amount: 4100 },
    { month: "Dec", tenders: 1340, flagged: 215, amount: 5200 },
    { month: "Jan", tenders: 1180, flagged: 198, amount: 4500 },
    { month: "Feb", tenders: 1050, flagged: 167, amount: 3800 },
    { month: "Mar", tenders: 890, flagged: 153, amount: 3400 },
  ],
  riskByDepartment: [
    { dept: "MoRTH", tenders: 2340, flagged: 456, percentage: 19.5 },
    { dept: "NHAI", tenders: 1850, flagged: 512, percentage: 27.6 },
    { dept: "MoR", tenders: 1890, flagged: 312, percentage: 16.5 },
    { dept: "MoP", tenders: 1560, flagged: 234, percentage: 15.0 },
    { dept: "MoC", tenders: 420, flagged: 198, percentage: 47.1 },
    { dept: "MeitY", tenders: 980, flagged: 89, percentage: 9.1 },
    { dept: "MHA", tenders: 450, flagged: 67, percentage: 14.9 },
  ],
  riskDistribution: [
    { range: "0-20%", count: 6842 },
    { range: "20-40%", count: 2456 },
    { range: "40-60%", count: 1654 },
    { range: "60-80%", count: 1243 },
    { range: "80-100%", count: 652 },
  ],
};

export const formatINR = (amount: number): string => {
  if (amount >= 1_00_00_00_000) return `₹${(amount / 1_00_00_00_000).toFixed(1)} K Cr`;
  if (amount >= 1_00_00_000) return `₹${(amount / 1_00_00_000).toFixed(1)} Cr`;
  if (amount >= 1_00_000) return `₹${(amount / 1_00_000).toFixed(1)} L`;
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const getRiskColor = (score: number): string => {
  if (score >= 0.8) return "destructive";
  if (score >= 0.6) return "warning";
  if (score >= 0.4) return "default";
  return "success";
};

export const getRiskLabel = (score: number): string => {
  if (score >= 0.8) return "Critical";
  if (score >= 0.6) return "High";
  if (score >= 0.4) return "Medium";
  return "Low";
};
