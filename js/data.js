/* Centralized Supplier Management System - Sample Data */

const CSMS_DATA = {
  company: {
    name: "Premier Supply Co.",
    tagline: "Quality Products, Reliable Delivery",
    address: "1234 Industrial Blvd, Metro City, MC 10001",
    phone: "+1 (555) 123-4567",
    email: "info@premiersupply.com",
    taxId: "TAX-2024-001234",
    logo: "PS"
  },

  dashboardStats: {
    todaysOrders: 12,
    pendingDeliveries: 8,
    outstandingReceivables: 45780.50,
    availableStocks: 2847,
    lowInventoryAlerts: 14,
    monthlyRevenue: 128450.00,
    totalCustomers: 156,
    pendingInvoices: 23
  },

  topCustomers: [
    { id: "C001", name: "Metro Retail Group", orders: 45, revenue: 28500 },
    { id: "C002", name: "GreenMart Superstores", orders: 38, revenue: 24200 },
    { id: "C003", name: "CityFresh Markets", orders: 32, revenue: 19800 },
    { id: "C004", name: "QuickServe Restaurants", orders: 28, revenue: 15600 },
    { id: "C005", name: "OfficePro Supplies", orders: 24, revenue: 12400 }
  ],

  recentOrders: [
    { id: "SO-2024-0892", customer: "Metro Retail Group", amount: 4250.00, status: "Confirmed", date: "2024-06-21" },
    { id: "SO-2024-0891", customer: "GreenMart Superstores", amount: 3180.50, status: "Preparing", date: "2024-06-21" },
    { id: "SO-2024-0890", customer: "CityFresh Markets", amount: 2890.00, status: "Out for Delivery", date: "2024-06-20" },
    { id: "SO-2024-0889", customer: "QuickServe Restaurants", amount: 1560.00, status: "Delivered", date: "2024-06-20" },
    { id: "SO-2024-0888", customer: "OfficePro Supplies", amount: 3420.75, status: "Pending Approval", date: "2024-06-19" }
  ],

  deliverySchedule: [
    { id: "DEL-2024-0456", customer: "Metro Retail Group", driver: "James Wilson", date: "2024-06-21", time: "09:00 AM", status: "In Transit" },
    { id: "DEL-2024-0457", customer: "GreenMart Superstores", driver: "Maria Garcia", date: "2024-06-21", time: "11:30 AM", status: "Scheduled" },
    { id: "DEL-2024-0458", customer: "CityFresh Markets", driver: "Robert Chen", date: "2024-06-21", time: "02:00 PM", status: "Loading" },
    { id: "DEL-2024-0459", customer: "QuickServe Restaurants", driver: "James Wilson", date: "2024-06-22", time: "08:00 AM", status: "Scheduled" }
  ],

  lowStockProducts: [
    { id: "P003", name: "Industrial Safety Gloves (Box)", sku: "SKU-SG-003", stock: 45, reorderLevel: 100 },
    { id: "P007", name: "Heavy Duty Packaging Tape", sku: "SKU-PT-007", stock: 28, reorderLevel: 75 },
    { id: "P012", name: "Stainless Steel Bolts M8", sku: "SKU-SS-012", stock: 0, reorderLevel: 200 },
    { id: "P015", name: "Premium Office Paper A4", sku: "SKU-OP-015", stock: 62, reorderLevel: 150 }
  ],

  paymentAlerts: [
    { id: "INV-2024-0345", customer: "Metro Retail Group", amount: 8500.00, dueDate: "2024-06-15", daysOverdue: 6 },
    { id: "INV-2024-0338", customer: "QuickServe Restaurants", amount: 2340.00, dueDate: "2024-06-18", daysOverdue: 3 },
    { id: "INV-2024-0329", customer: "OfficePro Supplies", amount: 5670.00, dueDate: "2024-06-10", daysOverdue: 11 }
  ],

  warehouses: [
    { id: "WH-01", name: "Main Warehouse", location: "Metro City - North", capacity: 5000, used: 3200 },
    { id: "WH-02", name: "East Distribution Center", location: "Metro City - East", capacity: 3000, used: 1850 },
    { id: "WH-03", name: "South Storage Facility", location: "Metro City - South", capacity: 2500, used: 1420 }
  ],

  products: [
    { id: "P001", name: "Premium Copy Paper A4 (500 sheets)", sku: "SKU-PP-001", barcode: "8901234567001", category: "Office Supplies", warehouse: "Main Warehouse", stock: 450, reorderLevel: 100, unitPrice: 12.99 },
    { id: "P002", name: "Industrial Cleaning Solution 5L", sku: "SKU-CS-002", barcode: "8901234567002", category: "Cleaning", warehouse: "Main Warehouse", stock: 280, reorderLevel: 50, unitPrice: 24.50 },
    { id: "P003", name: "Industrial Safety Gloves (Box of 100)", sku: "SKU-SG-003", barcode: "8901234567003", category: "Safety Equipment", warehouse: "East Distribution Center", stock: 45, reorderLevel: 100, unitPrice: 35.00 },
    { id: "P004", name: "Heavy Duty Pallet Wrap Roll", sku: "SKU-PW-004", barcode: "8901234567004", category: "Packaging", warehouse: "Main Warehouse", stock: 320, reorderLevel: 80, unitPrice: 18.75 },
    { id: "P005", name: "Commercial Hand Sanitizer 1L", sku: "SKU-HS-005", barcode: "8901234567005", category: "Hygiene", warehouse: "South Storage Facility", stock: 520, reorderLevel: 100, unitPrice: 8.99 },
    { id: "P006", name: "LED Warehouse Light Fixture", sku: "SKU-LL-006", barcode: "8901234567006", category: "Electrical", warehouse: "East Distribution Center", stock: 85, reorderLevel: 30, unitPrice: 89.00 },
    { id: "P007", name: "Heavy Duty Packaging Tape (48mm)", sku: "SKU-PT-007", barcode: "8901234567007", category: "Packaging", warehouse: "Main Warehouse", stock: 28, reorderLevel: 75, unitPrice: 4.50 },
    { id: "P008", name: "Adjustable Wrench Set (3pc)", sku: "SKU-WS-008", barcode: "8901234567008", category: "Tools", warehouse: "Main Warehouse", stock: 120, reorderLevel: 40, unitPrice: 45.00 },
    { id: "P009", name: "First Aid Kit - Industrial", sku: "SKU-FA-009", barcode: "8901234567009", category: "Safety Equipment", warehouse: "South Storage Facility", stock: 65, reorderLevel: 25, unitPrice: 55.00 },
    { id: "P010", name: "Disposable Face Masks (Box 50)", sku: "SKU-FM-010", barcode: "8901234567010", category: "Hygiene", warehouse: "East Distribution Center", stock: 890, reorderLevel: 200, unitPrice: 15.00 },
    { id: "P011", name: "Steel Shelving Unit 5-Tier", sku: "SKU-SU-011", barcode: "8901234567011", category: "Storage", warehouse: "Main Warehouse", stock: 42, reorderLevel: 15, unitPrice: 189.00 },
    { id: "P012", name: "Stainless Steel Bolts M8 (100pc)", sku: "SKU-SS-012", barcode: "8901234567012", category: "Hardware", warehouse: "East Distribution Center", stock: 0, reorderLevel: 200, unitPrice: 22.00 },
    { id: "P013", name: "Thermal Shipping Labels Roll", sku: "SKU-TL-013", barcode: "8901234567013", category: "Packaging", warehouse: "Main Warehouse", stock: 175, reorderLevel: 50, unitPrice: 32.00 },
    { id: "P014", name: "Forklift Battery Charger", sku: "SKU-FC-014", barcode: "8901234567014", category: "Electrical", warehouse: "South Storage Facility", stock: 8, reorderLevel: 5, unitPrice: 450.00 },
    { id: "P015", name: "Premium Office Paper A4 (Ream)", sku: "SKU-OP-015", barcode: "8901234567015", category: "Office Supplies", warehouse: "Main Warehouse", stock: 62, reorderLevel: 150, unitPrice: 9.99 }
  ],

  customers: [
    {
      id: "C001", name: "Metro Retail Group", company: "Metro Retail Group Inc.", contactPerson: "Sarah Johnson",
      phone: "+1 (555) 234-5678", email: "sarah.j@metroretail.com", totalOrders: 45, outstandingBalance: 8500.00,
      lastOrderDate: "2024-06-21", status: "Active",
      address: "500 Commerce Drive, Metro City", paymentTerms: "Net 30",
      contactPersons: [
        { name: "Sarah Johnson", role: "Purchasing Manager", phone: "+1 (555) 234-5678", email: "sarah.j@metroretail.com" },
        { name: "Michael Torres", role: "Accounts Payable", phone: "+1 (555) 234-5679", email: "m.torres@metroretail.com" }
      ],
      notes: "Preferred customer. Bulk orders every month. Request early delivery notifications.",
      recentOrders: [
        { id: "SO-2024-0892", date: "2024-06-21", amount: 4250.00, status: "Confirmed" },
        { id: "SO-2024-0875", date: "2024-06-15", amount: 6800.00, status: "Delivered" },
        { id: "SO-2024-0856", date: "2024-06-08", amount: 3200.00, status: "Delivered" }
      ],
      paymentHistory: [
        { id: "PAY-2024-0234", date: "2024-06-10", amount: 6800.00, method: "Bank Transfer", invoice: "INV-2024-0320" },
        { id: "PAY-2024-0210", date: "2024-05-28", amount: 4500.00, method: "Bank Transfer", invoice: "INV-2024-0298" }
      ]
    },
    {
      id: "C002", name: "GreenMart Superstores", company: "GreenMart Holdings LLC", contactPerson: "David Kim",
      phone: "+1 (555) 345-6789", email: "d.kim@greenmart.com", totalOrders: 38, outstandingBalance: 4200.00,
      lastOrderDate: "2024-06-21", status: "Active",
      address: "1200 Green Valley Road, Metro City", paymentTerms: "Net 15",
      contactPersons: [{ name: "David Kim", role: "Supply Chain Director", phone: "+1 (555) 345-6789", email: "d.kim@greenmart.com" }],
      notes: "Focus on eco-friendly and hygiene products.",
      recentOrders: [{ id: "SO-2024-0891", date: "2024-06-21", amount: 3180.50, status: "Preparing" }],
      paymentHistory: [{ id: "PAY-2024-0228", date: "2024-06-05", amount: 5200.00, method: "Online Payment", invoice: "INV-2024-0310" }]
    },
    {
      id: "C003", name: "CityFresh Markets", company: "CityFresh Markets Corp.", contactPerson: "Lisa Anderson",
      phone: "+1 (555) 456-7890", email: "l.anderson@cityfresh.com", totalOrders: 32, outstandingBalance: 1890.00,
      lastOrderDate: "2024-06-20", status: "Active",
      address: "88 Fresh Lane, Metro City", paymentTerms: "Net 30",
      contactPersons: [{ name: "Lisa Anderson", role: "Operations Manager", phone: "+1 (555) 456-7890", email: "l.anderson@cityfresh.com" }],
      notes: "", recentOrders: [{ id: "SO-2024-0890", date: "2024-06-20", amount: 2890.00, status: "Out for Delivery" }],
      paymentHistory: []
    },
    {
      id: "C004", name: "QuickServe Restaurants", company: "QuickServe Food Group", contactPerson: "Tom Bradley",
      phone: "+1 (555) 567-8901", email: "t.bradley@quickserve.com", totalOrders: 28, outstandingBalance: 2340.00,
      lastOrderDate: "2024-06-20", status: "Active",
      address: "340 Restaurant Row, Metro City", paymentTerms: "Net 15",
      contactPersons: [{ name: "Tom Bradley", role: "Procurement Lead", phone: "+1 (555) 567-8901", email: "t.bradley@quickserve.com" }],
      notes: "Weekly recurring orders for cleaning supplies.",
      recentOrders: [{ id: "SO-2024-0889", date: "2024-06-20", amount: 1560.00, status: "Delivered" }],
      paymentHistory: []
    },
    {
      id: "C005", name: "OfficePro Supplies", company: "OfficePro Distribution", contactPerson: "Emily Watson",
      phone: "+1 (555) 678-9012", email: "e.watson@officepro.com", totalOrders: 24, outstandingBalance: 5670.00,
      lastOrderDate: "2024-06-19", status: "Active",
      address: "770 Business Park, Metro City", paymentTerms: "Net 45",
      contactPersons: [{ name: "Emily Watson", role: "Buyer", phone: "+1 (555) 678-9012", email: "e.watson@officepro.com" }],
      notes: "Payment sometimes delayed. Follow up on overdue invoices.",
      recentOrders: [{ id: "SO-2024-0888", date: "2024-06-19", amount: 3420.75, status: "Pending Approval" }],
      paymentHistory: [{ id: "PAY-2024-0198", date: "2024-05-15", amount: 2800.00, method: "Check", invoice: "INV-2024-0265" }]
    },
    {
      id: "C006", name: "BuildRight Construction", company: "BuildRight LLC", contactPerson: "Mark Stevens",
      phone: "+1 (555) 789-0123", email: "m.stevens@buildright.com", totalOrders: 18, outstandingBalance: 0,
      lastOrderDate: "2024-06-12", status: "Active",
      address: "200 Construction Ave, Metro City", paymentTerms: "Net 30",
      contactPersons: [{ name: "Mark Stevens", role: "Site Manager", phone: "+1 (555) 789-0123", email: "m.stevens@buildright.com" }],
      notes: "Large hardware and tools orders.", recentOrders: [], paymentHistory: []
    },
    {
      id: "C007", name: "HealthFirst Clinics", company: "HealthFirst Medical Group", contactPerson: "Dr. Anna Reyes",
      phone: "+1 (555) 890-1234", email: "a.reyes@healthfirst.com", totalOrders: 15, outstandingBalance: 980.00,
      lastOrderDate: "2024-06-10", status: "Active",
      address: "45 Medical Center Blvd, Metro City", paymentTerms: "Net 30",
      contactPersons: [{ name: "Dr. Anna Reyes", role: "Admin Director", phone: "+1 (555) 890-1234", email: "a.reyes@healthfirst.com" }],
      notes: "", recentOrders: [], paymentHistory: []
    },
    {
      id: "C008", name: "Sunrise Hotels", company: "Sunrise Hospitality Group", contactPerson: "Carlos Mendez",
      phone: "+1 (555) 901-2345", email: "c.mendez@sunrisehotels.com", totalOrders: 12, outstandingBalance: 0,
      lastOrderDate: "2024-05-28", status: "Inactive",
      address: "1 Sunrise Boulevard, Metro City", paymentTerms: "Net 30",
      contactPersons: [{ name: "Carlos Mendez", role: "Facilities Manager", phone: "+1 (555) 901-2345", email: "c.mendez@sunrisehotels.com" }],
      notes: "Account on hold - seasonal business.", recentOrders: [], paymentHistory: []
    }
  ],

  quotations: [
    { id: "QT-2024-0156", customer: "Metro Retail Group", customerId: "C001", items: "Premium Copy Paper x50, Safety Gloves x20", validUntil: "2024-07-05", amount: 5200.00, status: "Sent" },
    { id: "QT-2024-0155", customer: "BuildRight Construction", customerId: "C006", items: "Steel Bolts x100, Wrench Set x15", validUntil: "2024-07-01", amount: 8900.00, status: "Draft" },
    { id: "QT-2024-0154", customer: "GreenMart Superstores", customerId: "C002", items: "Hand Sanitizer x200, Face Masks x50", validUntil: "2024-06-28", amount: 3450.00, status: "Accepted" },
    { id: "QT-2024-0153", customer: "OfficePro Supplies", customerId: "C005", items: "Office Paper x100, Packaging Tape x30", validUntil: "2024-06-25", amount: 2100.00, status: "Rejected" },
    { id: "QT-2024-0152", customer: "HealthFirst Clinics", customerId: "C007", items: "First Aid Kits x25, Face Masks x40", validUntil: "2024-07-10", amount: 4200.00, status: "Pending" },
    { id: "QT-2024-0151", customer: "QuickServe Restaurants", customerId: "C004", items: "Cleaning Solution x80, Safety Gloves x10", validUntil: "2024-06-30", amount: 2800.00, status: "Sent" }
  ],

  orders: {
    quotations: [
      { id: "QT-2024-0156", customer: "Metro Retail Group", products: "Premium Copy Paper, Safety Gloves", orderDate: "2024-06-18", totalAmount: 5200.00, paymentStatus: "N/A", fulfillmentStatus: "Draft", deliveryStatus: "N/A" }
    ],
    purchaseOrders: [
      { id: "PO-2024-0089", customer: "Internal - Supplier ABC", products: "Raw Materials Batch #45", orderDate: "2024-06-15", totalAmount: 15000.00, paymentStatus: "Paid", fulfillmentStatus: "Confirmed", deliveryStatus: "Scheduled" },
      { id: "PO-2024-0088", customer: "Internal - Supplier XYZ", products: "Packaging Materials", orderDate: "2024-06-10", totalAmount: 8500.00, paymentStatus: "Partially Paid", fulfillmentStatus: "Preparing", deliveryStatus: "In Transit" }
    ],
    salesOrders: [
      { id: "SO-2024-0892", customer: "Metro Retail Group", customerId: "C001", products: "Premium Copy Paper x30, Pallet Wrap x10", orderDate: "2024-06-21", totalAmount: 4250.00, paymentStatus: "Unpaid", fulfillmentStatus: "Confirmed", deliveryStatus: "Scheduled" },
      { id: "SO-2024-0891", customer: "GreenMart Superstores", customerId: "C002", products: "Hand Sanitizer x50, Face Masks x20", orderDate: "2024-06-21", totalAmount: 3180.50, paymentStatus: "Unpaid", fulfillmentStatus: "Preparing", deliveryStatus: "Scheduled" },
      { id: "SO-2024-0890", customer: "CityFresh Markets", customerId: "C003", products: "Cleaning Solution x40, Safety Gloves x15", orderDate: "2024-06-20", totalAmount: 2890.00, paymentStatus: "Unpaid", fulfillmentStatus: "Out for Delivery", deliveryStatus: "In Transit" },
      { id: "SO-2024-0889", customer: "QuickServe Restaurants", customerId: "C004", products: "Cleaning Solution x25, Packaging Tape x20", orderDate: "2024-06-20", totalAmount: 1560.00, paymentStatus: "Paid", fulfillmentStatus: "Delivered", deliveryStatus: "Delivered" },
      { id: "SO-2024-0888", customer: "OfficePro Supplies", customerId: "C005", products: "Office Paper x80, Thermal Labels x15", orderDate: "2024-06-19", totalAmount: 3420.75, paymentStatus: "Unpaid", fulfillmentStatus: "Pending Approval", deliveryStatus: "N/A" },
      { id: "SO-2024-0887", customer: "BuildRight Construction", customerId: "C006", products: "Steel Bolts x50, Wrench Set x8", orderDate: "2024-06-18", totalAmount: 5600.00, paymentStatus: "Partially Paid", fulfillmentStatus: "Preparing", deliveryStatus: "Scheduled" },
      { id: "SO-2024-0886", customer: "HealthFirst Clinics", customerId: "C007", products: "First Aid Kits x10, Face Masks x30", orderDate: "2024-06-17", totalAmount: 1890.00, paymentStatus: "Unpaid", fulfillmentStatus: "Confirmed", deliveryStatus: "Scheduled" },
      { id: "SO-2024-0885", customer: "Metro Retail Group", customerId: "C001", products: "LED Light Fixtures x12", orderDate: "2024-06-16", totalAmount: 1068.00, paymentStatus: "Paid", fulfillmentStatus: "Delivered", deliveryStatus: "Delivered" },
      { id: "SO-2024-0884", customer: "GreenMart Superstores", customerId: "C002", products: "Pallet Wrap x25", orderDate: "2024-06-15", totalAmount: 468.75, paymentStatus: "Unpaid", fulfillmentStatus: "Cancelled", deliveryStatus: "N/A" }
    ],
    tracking: [
      { id: "SO-2024-0890", customer: "CityFresh Markets", currentStatus: "Out for Delivery", location: "Route 7 - Downtown", eta: "2024-06-21 03:30 PM", driver: "Robert Chen" },
      { id: "SO-2024-0892", customer: "Metro Retail Group", currentStatus: "Confirmed", location: "Warehouse - Picking", eta: "2024-06-22 09:00 AM", driver: "James Wilson" },
      { id: "SO-2024-0891", customer: "GreenMart Superstores", currentStatus: "Preparing", location: "Warehouse - Packing", eta: "2024-06-22 11:00 AM", driver: "Maria Garcia" }
    ]
  },

  invoices: [
    { id: "INV-2024-0345", customer: "Metro Retail Group", customerId: "C001", relatedOrder: "SO-2024-0875", dueDate: "2024-06-15", amount: 8500.00, paidAmount: 0, balance: 8500.00, status: "Overdue" },
    { id: "INV-2024-0344", customer: "GreenMart Superstores", customerId: "C002", relatedOrder: "SO-2024-0870", dueDate: "2024-06-25", amount: 4200.00, paidAmount: 4200.00, balance: 0, status: "Paid" },
    { id: "INV-2024-0343", customer: "CityFresh Markets", customerId: "C003", relatedOrder: "SO-2024-0865", dueDate: "2024-06-28", amount: 2890.00, paidAmount: 1000.00, balance: 1890.00, status: "Partially Paid" },
    { id: "INV-2024-0342", customer: "QuickServe Restaurants", customerId: "C004", relatedOrder: "SO-2024-0889", dueDate: "2024-06-18", amount: 2340.00, paidAmount: 0, balance: 2340.00, status: "Overdue" },
    { id: "INV-2024-0341", customer: "OfficePro Supplies", customerId: "C005", relatedOrder: "SO-2024-0860", dueDate: "2024-06-10", amount: 5670.00, paidAmount: 0, balance: 5670.00, status: "Overdue" },
    { id: "INV-2024-0340", customer: "BuildRight Construction", customerId: "C006", relatedOrder: "SO-2024-0855", dueDate: "2024-07-05", amount: 5600.00, paidAmount: 2800.00, balance: 2800.00, status: "Partially Paid" },
    { id: "INV-2024-0339", customer: "HealthFirst Clinics", customerId: "C007", relatedOrder: "SO-2024-0850", dueDate: "2024-07-01", amount: 980.00, paidAmount: 0, balance: 980.00, status: "Unpaid" },
    { id: "INV-2024-0338", customer: "Metro Retail Group", customerId: "C001", relatedOrder: "SO-2024-0885", dueDate: "2024-07-15", amount: 1068.00, paidAmount: 1068.00, balance: 0, status: "Paid" }
  ],

  financeSummary: {
    totalReceivables: 45780.50,
    totalPaidThisMonth: 89450.00,
    overdueAmount: 16510.00,
    expenses: 42300.00,
    estimatedProfit: 86150.00
  },

  payments: [
    { id: "PAY-2024-0234", customer: "Metro Retail Group", invoice: "INV-2024-0320", method: "Bank Transfer", amount: 6800.00, date: "2024-06-10", status: "Completed" },
    { id: "PAY-2024-0233", customer: "GreenMart Superstores", invoice: "INV-2024-0344", method: "Online Payment", amount: 4200.00, date: "2024-06-18", status: "Completed" },
    { id: "PAY-2024-0232", customer: "CityFresh Markets", invoice: "INV-2024-0343", method: "Bank Transfer", amount: 1000.00, date: "2024-06-15", status: "Completed" },
    { id: "PAY-2024-0231", customer: "QuickServe Restaurants", invoice: "INV-2024-0330", method: "Cash", amount: 1560.00, date: "2024-06-12", status: "Completed" },
    { id: "PAY-2024-0230", customer: "BuildRight Construction", invoice: "INV-2024-0340", method: "Check", amount: 2800.00, date: "2024-06-08", status: "Completed" },
    { id: "PAY-2024-0229", customer: "Metro Retail Group", invoice: "INV-2024-0338", method: "Bank Transfer", amount: 1068.00, date: "2024-06-20", status: "Completed" },
    { id: "PAY-2024-0228", customer: "OfficePro Supplies", invoice: "INV-2024-0325", method: "Check", amount: 1500.00, date: "2024-06-05", status: "Pending" },
    { id: "PAY-2024-0227", customer: "HealthFirst Clinics", invoice: "INV-2024-0318", method: "Online Payment", amount: 750.00, date: "2024-06-01", status: "Completed" }
  ],

  deliveries: [
    {
      id: "DEL-2024-0456", customer: "Metro Retail Group", orderId: "SO-2024-0892", driver: "James Wilson", vehicle: "Van-001 (Ford Transit)",
      date: "2024-06-21", route: "Route 3 - North District", status: "In Transit",
      proof: { signature: true, photo: true, receiverName: "", remarks: "Awaiting delivery" }
    },
    {
      id: "DEL-2024-0457", customer: "GreenMart Superstores", orderId: "SO-2024-0891", driver: "Maria Garcia", vehicle: "Truck-002 (Isuzu NPR)",
      date: "2024-06-21", route: "Route 5 - East District", status: "Scheduled",
      proof: { signature: false, photo: false, receiverName: "", remarks: "" }
    },
    {
      id: "DEL-2024-0458", customer: "CityFresh Markets", orderId: "SO-2024-0890", driver: "Robert Chen", vehicle: "Van-003 (Mercedes Sprinter)",
      date: "2024-06-21", route: "Route 7 - Downtown", status: "Loading",
      proof: { signature: false, photo: false, receiverName: "", remarks: "" }
    },
    {
      id: "DEL-2024-0455", customer: "QuickServe Restaurants", orderId: "SO-2024-0889", driver: "James Wilson", vehicle: "Van-001 (Ford Transit)",
      date: "2024-06-20", route: "Route 2 - Restaurant Row", status: "Delivered",
      proof: { signature: true, photo: true, receiverName: "Tom Bradley", remarks: "Delivered to loading dock. All items verified." }
    },
    {
      id: "DEL-2024-0454", customer: "Metro Retail Group", orderId: "SO-2024-0885", driver: "Maria Garcia", vehicle: "Truck-002 (Isuzu NPR)",
      date: "2024-06-18", route: "Route 3 - North District", status: "Delivered",
      proof: { signature: true, photo: true, receiverName: "Sarah Johnson", remarks: "Signed and received in good condition." }
    },
    {
      id: "DEL-2024-0453", customer: "OfficePro Supplies", orderId: "SO-2024-0870", driver: "Robert Chen", vehicle: "Van-003 (Mercedes Sprinter)",
      date: "2024-06-16", route: "Route 8 - Business Park", status: "Failed Delivery",
      proof: { signature: false, photo: true, receiverName: "", remarks: "Customer unavailable. Rescheduled for 2024-06-23." }
    }
  ],

  employees: [
    { id: "E001", name: "John Richardson", role: "Owner", department: "Management", warehouse: "All Locations", phone: "+63 917 100 0001", status: "Active" },
    { id: "E002", name: "Patricia Moore", role: "Manager", department: "Operations", warehouse: "Main Warehouse", phone: "+63 918 100 0002", status: "Active" },
    { id: "E003", name: "Kevin Park", role: "Sales Agent", department: "Sales", warehouse: "N/A", phone: "+63 919 100 0003", status: "Active" },
    { id: "E004", name: "Amanda Foster", role: "Sales Agent", department: "Sales", warehouse: "N/A", phone: "+63 920 100 0004", status: "Active" },
    { id: "E005", name: "James Wilson", role: "Driver", department: "Delivery", warehouse: "Route 3, Route 2", phone: "+63 921 100 0005", status: "Active" },
    { id: "E006", name: "Maria Garcia", role: "Driver", department: "Delivery", warehouse: "Route 5, Route 3", phone: "+63 922 100 0006", status: "Active" },
    { id: "E007", name: "Robert Chen", role: "Driver", department: "Delivery", warehouse: "Route 7, Route 8", phone: "+63 923 100 0007", status: "Active" },
    { id: "E008", name: "Susan Lee", role: "Warehouse Staff", department: "Warehouse", warehouse: "Main Warehouse", phone: "+63 924 100 0008", status: "Active" },
    { id: "E009", name: "Daniel Wright", role: "Warehouse Staff", department: "Warehouse", warehouse: "East Distribution Center", phone: "+63 925 100 0009", status: "Active" },
    { id: "E010", name: "Rachel Green", role: "Accountant", department: "Finance", warehouse: "N/A", phone: "+63 926 100 0010", status: "Active" },
    { id: "E011", name: "Chris Thompson", role: "Warehouse Staff", department: "Warehouse", warehouse: "South Storage Facility", phone: "+63 927 100 0011", status: "On Leave" }
  ],

  messages: {
    channels: [
      { id: "ch-mgmt", name: "Management Team", type: "group", unread: 2, lastMessage: "Q2 review meeting at 3 PM today", lastTime: "10:30 AM" },
      { id: "ch-sales", name: "Sales Team", type: "group", unread: 0, lastMessage: "New quotation sent to Metro Retail", lastTime: "09:15 AM" },
      { id: "ch-wh", name: "Warehouse Team", type: "group", unread: 1, lastMessage: "Low stock alert: Steel Bolts M8", lastTime: "Yesterday" },
      { id: "ch-del", name: "Delivery Team", type: "group", unread: 0, lastMessage: "Route 7 delivery completed", lastTime: "Yesterday" },
      { id: "ch-support", name: "Customer Support", type: "group", unread: 3, lastMessage: "OfficePro inquiry about invoice", lastTime: "08:45 AM" },
      { id: "ch-c001", name: "Metro Retail Group", type: "customer", unread: 1, lastMessage: "Can we expedite order SO-0892?", lastTime: "11:00 AM" },
      { id: "ch-c002", name: "GreenMart Superstores", type: "customer", unread: 0, lastMessage: "Thanks for the quick delivery!", lastTime: "Jun 19" }
    ],
    chatMessages: {
      "ch-mgmt": [
        { id: 1, sender: "John Richardson", role: "Owner", text: "Good morning team. Please review the Q2 numbers before our meeting.", time: "09:00 AM", self: false },
        { id: 2, sender: "Patricia Moore", role: "Manager", text: "Inventory report is ready. We have 14 low stock items to address.", time: "09:45 AM", self: false },
        { id: 3, sender: "You", role: "Owner", text: "Thanks Patricia. Let's prioritize safety equipment restocking.", time: "10:00 AM", self: true },
        { id: 4, sender: "Rachel Green", role: "Accountant", text: "Q2 review meeting at 3 PM today. Conference room B.", time: "10:30 AM", self: false }
      ],
      "ch-sales": [
        { id: 1, sender: "Kevin Park", role: "Sales Agent", text: "New quotation sent to Metro Retail Group - ₱5,200", time: "09:15 AM", self: false },
        { id: 2, sender: "Amanda Foster", role: "Sales Agent", text: "GreenMart accepted their quote. Converting to sales order.", time: "08:30 AM", self: false }
      ],
      "ch-wh": [
        { id: 1, sender: "Susan Lee", role: "Warehouse Staff", text: "Low stock alert: Steel Bolts M8 - currently at 0 units.", time: "Yesterday", self: false },
        { id: 2, sender: "Daniel Wright", role: "Warehouse Staff", text: "Safety gloves restock arriving tomorrow.", time: "Yesterday", self: false }
      ],
      "ch-del": [
        { id: 1, sender: "James Wilson", role: "Driver", text: "Route 7 delivery to CityFresh in progress. ETA 3:30 PM.", time: "01:00 PM", self: false },
        { id: 2, sender: "Maria Garcia", role: "Driver", text: "GreenMart delivery scheduled for 11:30 AM.", time: "08:00 AM", self: false }
      ],
      "ch-support": [
        { id: 1, sender: "Emily Watson", role: "Customer", text: "OfficePro inquiry about invoice INV-0341 status.", time: "08:45 AM", self: false },
        { id: 2, sender: "You", role: "Support", text: "I'll check with accounting and get back to you today.", time: "09:00 AM", self: true }
      ],
      "ch-c001": [
        { id: 1, sender: "Sarah Johnson", role: "Customer", text: "Can we expedite order SO-0892? We need it by tomorrow.", time: "11:00 AM", self: false },
        { id: 2, sender: "You", role: "Sales", text: "Let me check with our warehouse team and confirm shortly.", time: "11:05 AM", self: true }
      ],
      "ch-c002": [
        { id: 1, sender: "David Kim", role: "Customer", text: "Thanks for the quick delivery on our last order!", time: "Jun 19", self: false }
      ]
    }
  },

  announcements: [
    { id: "ANN-001", title: "Warehouse Inventory Audit", message: "Annual inventory audit scheduled for June 28-29. All warehouse staff must be present.", targetGroup: "Warehouse Team", date: "2024-06-20" },
    { id: "ANN-002", title: "New Payment Terms Policy", message: "Effective July 1, standard payment terms will change to Net 30 for all new accounts.", targetGroup: "All Staff", date: "2024-06-18" },
    { id: "ANN-003", title: "Delivery Route Optimization", message: "New optimized routes starting next week. Drivers please review updated schedules.", targetGroup: "Delivery Team", date: "2024-06-15" }
  ],

  reports: {
    monthlyRevenue: [
      { month: "Jan", value: 98000 },
      { month: "Feb", value: 105000 },
      { month: "Mar", value: 112000 },
      { month: "Apr", value: 108000 },
      { month: "May", value: 118000 },
      { month: "Jun", value: 128450 }
    ],
    topSellingProducts: [
      { name: "Premium Copy Paper A4", units: 1250, revenue: 16237.50 },
      { name: "Commercial Hand Sanitizer 1L", units: 980, revenue: 8810.20 },
      { name: "Disposable Face Masks", units: 850, revenue: 12750.00 },
      { name: "Industrial Cleaning Solution", units: 620, revenue: 15190.00 },
      { name: "Heavy Duty Pallet Wrap", units: 540, revenue: 10125.00 }
    ],
    bestCustomers: [
      { name: "Metro Retail Group", revenue: 28500, orders: 45 },
      { name: "GreenMart Superstores", revenue: 24200, orders: 38 },
      { name: "CityFresh Markets", revenue: 19800, orders: 32 }
    ],
    slowMovingStocks: [
      { name: "Forklift Battery Charger", stock: 8, lastSold: "2024-04-15" },
      { name: "Steel Shelving Unit 5-Tier", stock: 42, lastSold: "2024-05-02" },
      { name: "LED Warehouse Light Fixture", stock: 85, lastSold: "2024-05-20" }
    ],
    overdueReceivables: [
      { customer: "Metro Retail Group", amount: 8500.00, days: 6 },
      { customer: "OfficePro Supplies", amount: 5670.00, days: 11 },
      { customer: "QuickServe Restaurants", amount: 2340.00, days: 3 }
    ],
    deliverySuccessRate: 94.5,
    profitSummary: { revenue: 128450, expenses: 42300, profit: 86150, margin: 67.1 }
  },

  settings: {
    companyProfile: {
      name: "Premier Supply Co.",
      address: "1234 Industrial Blvd, Metro City, MC 10001",
      phone: "+1 (555) 123-4567",
      email: "info@premiersupply.com",
      website: "www.premiersupply.com",
      taxId: "TAX-2024-001234"
    },
    notificationPreferences: {
      lowStockAlerts: true,
      newOrders: true,
      paymentReceived: true,
      deliveryUpdates: true,
      overdueInvoices: true,
      emailNotifications: true,
      smsNotifications: false
    },
    paymentTerms: {
      defaultTerms: "Net 30",
      earlyPaymentDiscount: "2% within 10 days",
      latePaymentPenalty: "1.5% per month"
    },
    documentNumbering: {
      quotationPrefix: "QT",
      salesOrderPrefix: "SO",
      invoicePrefix: "INV",
      deliveryPrefix: "DEL",
      paymentPrefix: "PAY"
    }
  }
};

/* Helper: compute stock status from product data */
function getStockStatus(product) {
  if (product.stock === 0) return "Out of Stock";
  if (product.stock <= product.reorderLevel) return "Low Stock";
  return "In Stock";
}

/* Apply stock status to all products */
CSMS_DATA.products.forEach(p => { p.status = getStockStatus(p); });
