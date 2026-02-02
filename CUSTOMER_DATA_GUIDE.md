# Customer Intelligence Database - Data Guide

## Overview
The Customer Intelligence Database has **3 propositions** with expandable tables:

1. **Proposition 1 - Basic** (13 fields)
   - Customer Information (7 fields)
   - Contact Details (6 fields)

2. **Proposition 2 - Advanced** (16 fields)
   - Everything from Proposition 1
   - Needs & Pain Points (3 fields)

3. **Proposition 3 - Premium** (23 fields)
   - Everything from Proposition 2
   - Purchasing Behaviour (3 fields)
   - Opportunity & Project Status (3 fields)
   - CMI Insights (1 field)

## How to Add Your Customer Data

### Step 1: Open the Data File
Navigate to and open: `lib/customer-database-data.ts`

### Step 2: Add Customer Records
Add your customer data to the `customerDatabaseRecords` array. Here's an example:

```typescript
export const customerDatabaseRecords: CustomerData[] = [
  {
    // Customer Information
    sNo: 1,
    customerPlantOrganizationName: 'ABC Fresh Produce Ltd',
    parentGroupHoldingCompany: 'ABC Group',
    country: 'India',
    cityIndustrialCluster: 'Jamshedpur Industrial Zone',
    endUseIndustry: 'Food Processing',
    facilityType: 'Processing Plant',

    // Product/Service Information
    primaryDoorType: 'Food Processor',
    automationLevel: 'Fully Automated',
    material: 'Fruits & Vegetables',
    installedIndustrialDoorBase: '10 tons/hour',

    // Contact Details
    keyContactPerson: 'John Smith',
    designation: 'Operations Manager',
    emailAddress: 'john@abc.com',
    phoneNumber: '+91 98765 43210',
    linkedInProfile: 'linkedin.com/in/johnsmith',
    websiteUrl: 'www.abc.com',

    // Needs & Pain Points (Proposition 2+)
    primaryNeedFocus: 'Products',
    keyProductNeeds: 'Sorting machines, packaging equipment',
    keyServiceNeeds: 'Installation, maintenance, training',

    // Purchasing Behaviour (Proposition 3)
    decisionMakers: 'Operations Manager, Plant Head',
    currentSupplierSetup: 'OEM / Multi-vendor',
    currentMaintenanceModel: 'Mixed',

    // Opportunity & Project Status (Proposition 3)
    priorityLevel: 'High',
    expectedOpportunitySize: 'Large (₹50L+)',
    plannedProjects: 'Plant expansion, Automation upgrade',

    // CMI Insights (Proposition 3)
    customerBenchmarkingSummary: 'High potential - Strategic account'
  },
  // Add more customers here...
]
```

### Step 3: Field Guidelines

#### Required Format:
- **Email**: `name@domain.com` (valid email format)
- **LinkedIn**: `linkedin.com/in/username` (no https://)
- **Website**: `www.example.com` (no https://)
- **Phone**: `+XX XXXXX XXXXX` (with country code)

#### For Fields Not Applicable:
- Use `'N/A'` or empty string `''`
- Do not leave fields undefined

#### Priority Level Options:
- `'Low'`, `'Medium'`, `'High'`

#### Primary Need Focus Options:
- `'Products'`, `'Services'`, `'Both'`

### Step 4: Save and View
1. Save the `customer-database-data.ts` file
2. Your dashboard will automatically reload
3. Open the Customer Intelligence section
4. Click on any proposition to view your data

## Table Structure

### Proposition 1 - Basic (13 columns)
| Section | Columns | Color |
|---------|---------|-------|
| Customer Information | 7 columns | Tan |
| Contact Details | 6 columns | Sky Blue |

### Proposition 2 - Advanced (16 columns)
| Section | Columns | Color |
|---------|---------|-------|
| Customer Information | 7 columns | Tan |
| Contact Details | 6 columns | Sky Blue |
| Needs & Pain Points | 3 columns | Sky Blue |

### Proposition 3 - Premium (23 columns)
| Section | Columns | Color |
|---------|---------|-------|
| Customer Information | 7 columns | Tan |
| Contact Details | 6 columns | Sky Blue |
| Needs & Pain Points | 3 columns | Sky Blue |
| Purchasing Behaviour | 3 columns | Purple |
| Opportunity & Project Status | 3 columns | Burlywood |
| CMI Insights | 1 column | Sky Blue |

## Tips

1. **Start Small**: Add 2-3 customers first to test the structure
2. **Copy Template**: Use the commented example in the data file as a template
3. **Check Syntax**: Make sure each record ends with a comma except the last one
4. **Valid Data**: Ensure email addresses and phone numbers are in correct format
5. **Consistent Values**: Use consistent values for dropdown-type fields (Priority Level, Primary Need Focus, etc.)

## Troubleshooting

**Data not showing?**
- Check for syntax errors in your TypeScript file
- Ensure all fields are provided for each record
- Check the browser console for any errors

**Table looks broken?**
- Verify all string values are in quotes
- Check that commas are properly placed between records
- Ensure the array brackets `[]` are correctly closed

## Need Help?
The data structure is defined in `lib/customer-database-data.ts` with detailed TypeScript interfaces that show all required fields.
