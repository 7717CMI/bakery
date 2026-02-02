'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { customerDatabaseRecords, type CustomerData } from '@/lib/customer-database-data'

interface PrepositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Preposition({ title, isOpen, onToggle, children }: PrepositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openPreposition, setOpenPreposition] = useState<number | null>(1)

  const togglePreposition = (num: number) => {
    setOpenPreposition(openPreposition === num ? null : num)
  }

  // Preposition 1 Table - Customer Information + Contact Details
  const renderPreposition1Table = () => {
    if (customerDatabaseRecords.length === 0) {
      return (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <p className="text-gray-700 mb-2">No customer data available</p>
          <p className="text-sm text-gray-600">
            Add your customer data in <code className="bg-white px-2 py-1 rounded">lib/customer-database-data.ts</code>
          </p>
        </div>
      )
    }

    return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={8} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={5} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr className="bg-gray-100">
            {/* Customer Information */}
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[60px]">
              S.No.
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[180px]">
              Customer/Company Name
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[140px]">
              <div>Type of Business</div>
              <div className="font-normal text-[9px] text-gray-700">(Food Processor, Agribusiness Operator, Packager, Distributor)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[140px]">
              <div>Primary Food Product Type</div>
              <div className="font-normal text-[9px] text-gray-700">(Fruits & Vegetables, Grains & Pulses, Nuts & Dates)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[140px]">
              <div>Facility Type</div>
              <div className="font-normal text-[9px] text-gray-700">(Processing Plant, Sorting Center, Packaging Center, Distribution Center, Packaging...)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[120px]">
              <div>Installed Sorting</div>
              <div>Capacity</div>
              <div className="font-normal text-[9px] text-gray-700">(Tons per Hour)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[110px]">
              <div>Number of</div>
              <div>Sorting Lines</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[130px]">
              <div>Key Contact</div>
              <div>Person</div>
            </th>
            {/* Contact Details */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[120px]">
              <div>Designation/</div>
              <div>Role</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[150px]">
              <div>Email</div>
              <div>Address</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[140px]">
              <div>Phone/WhatsApp</div>
              <div>Number</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[130px]">
              <div>LinkedIn</div>
              <div>Profile</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[130px]">
              <div>Website URL</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {customerDatabaseRecords.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerCompanyName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.typeOfBusiness}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryFoodProductType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.facilityType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.installedSortingCapacity}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.numberOfSortingLines}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designationRole}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneWhatsApp}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    )
  }

  // Preposition 2 Table - Everything from Prop 1 + Procurement & Purchase Metrics
  const renderPreposition2Table = () => {
    if (customerDatabaseRecords.length === 0) {
      return (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <p className="text-gray-700 mb-2">No customer data available</p>
          <p className="text-sm text-gray-600">
            Add your customer data in <code className="bg-white px-2 py-1 rounded">lib/customer-database-data.ts</code>
          </p>
        </div>
      )
    }

    return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={8} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={5} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={4} className="bg-[#D8BFD8] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Procurement & Purchase Metrics
            </th>
          </tr>
          <tr className="bg-gray-100">
            {/* Customer Information */}
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[50px]">S.No.</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[150px]">Customer/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[130px]">
              <div>Type of Business</div>
              <div className="font-normal text-[9px] text-gray-700">(Food Processor, Agribusiness Operator, Packager, Distributor)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[130px]">
              <div>Primary Food Product Type</div>
              <div className="font-normal text-[9px] text-gray-700">(Fruits & Vegetables, Grains & Pulses, Nuts & Dates)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[130px]">
              <div>Facility Type</div>
              <div className="font-normal text-[9px] text-gray-700">(Processing Plant, Sorting Center, Packaging Center...)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[110px]">
              <div>Installed Sorting Capacity</div>
              <div className="font-normal text-[9px] text-gray-700">(Tons per Hour)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[100px]">
              <div>Number of Sorting Lines</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[110px]">Key Contact Person</th>
            {/* Contact Details */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[110px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[130px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[120px]">Phone/WhatsApp</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[110px]">LinkedIn</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[110px]">Website</th>
            {/* Procurement & Purchase Metrics */}
            <th className="bg-[#E6D5F0] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[130px]">
              <div>Annual Sorting Machine Procurement Budget (US$)</div>
            </th>
            <th className="bg-[#E6D5F0] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[140px]">
              <div>Preferred Procurement Model</div>
              <div className="font-normal text-[9px] text-gray-700">(OEM Direct, Distributor, System Integrator)</div>
            </th>
            <th className="bg-[#E6D5F0] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[130px]">
              <div>Average Procurement Lead Time (Weeks)</div>
            </th>
            <th className="bg-[#E6D5F0] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black min-w-[130px]">
              <div>Replacement Cycle of Machines (Years)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {customerDatabaseRecords.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerCompanyName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.typeOfBusiness}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryFoodProductType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.facilityType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.installedSortingCapacity}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.numberOfSortingLines}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designationRole}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneWhatsApp}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.annualProcurementBudget}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredProcurementModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.averageProcurementLeadTime}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.replacementCycle}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    )
  }

  // Preposition 3 Table - All fields including Digital & Technology, Future Demand & Expansion, CMI Insights
  const renderPreposition3Table = () => {
    if (customerDatabaseRecords.length === 0) {
      return (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <p className="text-gray-700 mb-2">No customer data available</p>
          <p className="text-sm text-gray-600">
            Add your customer data in <code className="bg-white px-2 py-1 rounded">lib/customer-database-data.ts</code>
          </p>
        </div>
      )
    }

    return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={8} className="bg-[#E8C4A0] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black">Customer Information</th>
            <th colSpan={5} className="bg-[#87CEEB] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black">Contact Details</th>
            <th colSpan={4} className="bg-[#D8BFD8] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black">Procurement & Purchase Metrics</th>
            <th colSpan={5} className="bg-[#B8D4E8] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black">Digital & Technology Adoption Metrics</th>
            <th colSpan={4} className="bg-[#FFE4B5] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black">Future Demand & Expansion Metrics</th>
            <th colSpan={2} className="bg-[#87CEEB] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black">CMI Insights</th>
          </tr>
          <tr className="bg-gray-100">
            {/* Customer Information */}
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[40px]">S.No.</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[120px]">Customer/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">
              <div>Type of Business</div>
              <div className="font-normal text-[8px] text-gray-700">(Food Processor, Agribusiness...)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">
              <div>Primary Food Product Type</div>
              <div className="font-normal text-[8px] text-gray-700">(Fruits & Veg...)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">
              <div>Facility Type</div>
              <div className="font-normal text-[8px] text-gray-700">(Processing Plant...)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[90px]">
              <div>Installed Sorting Capacity</div>
              <div className="font-normal text-[8px] text-gray-700">(Tons per Hour)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[80px]">Number of Lines</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[100px]">Key Contact</th>
            {/* Contact Details */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[90px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">Email</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[100px]">Phone/WhatsApp</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[90px]">LinkedIn</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[90px]">Website</th>
            {/* Procurement & Purchase Metrics */}
            <th className="bg-[#E6D5F0] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">
              <div>Annual Sorting Machine Procurement Budget (US$)</div>
            </th>
            <th className="bg-[#E6D5F0] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[120px]">
              <div>Preferred Procurement Model</div>
              <div className="font-normal text-[8px] text-gray-700">(OEM Direct, Distributor...)</div>
            </th>
            <th className="bg-[#E6D5F0] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">
              <div>Average Procurement Lead Time (Weeks)</div>
            </th>
            <th className="bg-[#E6D5F0] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">
              <div>Replacement Cycle of Machines (Years)</div>
            </th>
            {/* Digital & Technology Adoption Metrics */}
            <th className="bg-[#D4E8F5] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[90px]">
              <div>Level of Automation</div>
              <div className="font-normal text-[8px] text-gray-700">(Manual, Semi Automatic...)</div>
            </th>
            <th className="bg-[#D4E8F5] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[100px]">AI or Machine Vision Adoption</th>
            <th className="bg-[#D4E8F5] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[100px]">
              <div>Robotics Adoption Level</div>
              <div className="font-normal text-[8px] text-gray-700">(None, Medium, High)</div>
            </th>
            <th className="bg-[#D4E8F5] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">
              <div>Predictive Maintenance Tools Adoption</div>
              <div className="font-normal text-[8px] text-gray-700">(Low, Medium, High)</div>
            </th>
            <th className="bg-[#D4E8F5] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">Remote Monitoring and Diagnostics Capability</th>
            {/* Future Demand & Expansion Metrics */}
            <th className="bg-[#FFEFD5] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">
              <div>Planned Capacity Expansion in Next 3 Years (Percentage)</div>
            </th>
            <th className="bg-[#FFEFD5] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[120px]">
              <div>Expected New Equipment or System Purchases in Next 3 Years</div>
            </th>
            <th className="bg-[#FFEFD5] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[110px]">
              <div>New Product Launch Plans</div>
              <div className="font-normal text-[8px] text-gray-700">(Premiumization, new snacks...)</div>
            </th>
            <th className="bg-[#FFEFD5] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[100px]">
              <div>New Facility Construction Planned</div>
              <div className="font-normal text-[8px] text-gray-700">(Yes or No)</div>
            </th>
            {/* CMI Insights */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[130px]">
              <div>Customer Benchmarking Summary</div>
              <div className="font-normal text-[8px] text-gray-700">(Potential Customers / Peer Group)</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-center text-[10px] font-semibold text-black min-w-[130px]">
              <div>Additional Comments/Notes on Account by CMI team</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {customerDatabaseRecords.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.customerCompanyName}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.typeOfBusiness}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.primaryFoodProductType}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.facilityType}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black text-center">{customer.installedSortingCapacity}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black text-center">{customer.numberOfSortingLines}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.designationRole}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.phoneWhatsApp}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.annualProcurementBudget}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.preferredProcurementModel}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.averageProcurementLeadTime}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.replacementCycle}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.levelOfAutomation}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.aiMachineVisionAdoption}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.roboticsAdoptionLevel}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.predictiveMaintenanceTools}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.remoteMonitoringCapability}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.plannedCapacityExpansion}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.expectedNewEquipmentPurchases}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.newProductLaunchPlans}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.newFacilityConstruction}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.customerBenchmarkingSummary}</td>
              <td className="border border-gray-300 px-2 py-2 text-sm text-black">{customer.additionalComments}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    )
  }

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      <Preposition
        title="Proposition 1 - Basic"
        isOpen={openPreposition === 1}
        onToggle={() => togglePreposition(1)}
      >
        {renderPreposition1Table()}
      </Preposition>

      <Preposition
        title="Proposition 2 - Advanced"
        isOpen={openPreposition === 2}
        onToggle={() => togglePreposition(2)}
      >
        {renderPreposition2Table()}
      </Preposition>

      <Preposition
        title="Proposition 3 - Premium"
        isOpen={openPreposition === 3}
        onToggle={() => togglePreposition(3)}
      >
        {renderPreposition3Table()}
      </Preposition>
    </div>
  )
}
