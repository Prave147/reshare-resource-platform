import {
  Utensils,
  BookOpen,
  Laptop,
  Armchair,
  Shirt,
  Trophy,
  Wrench,
  HeartPulse,
  GraduationCap,
  Home
} from 'lucide-react';

export const SIDEBAR_CATEGORIES = [
  {
    id: 'food',
    label: 'Food & Groceries',
    icon: Utensils,
    backendCategory: 'FOOD & GROCERIES',
    color: 'text-emerald-500 bg-emerald-50'
  },
  {
    id: 'books',
    label: 'Books & Educational Materials',
    icon: BookOpen,
    backendCategory: 'BOOKS',
    color: 'text-blue-500 bg-blue-50'
  },
  {
    id: 'electronics',
    label: 'Electronics & Digital Devices',
    icon: Laptop,
    backendCategory: 'ELECTRONICS & DIGITAL DEVICES',
    color: 'text-amber-500 bg-amber-50'
  },
  {
    id: 'furniture',
    label: 'Furniture & Home Items',
    icon: Armchair,
    backendCategory: 'FURNITURE',
    color: 'text-orange-500 bg-orange-50'
  },
  {
    id: 'clothing',
    label: 'Clothing & Personal Items',
    icon: Shirt,
    backendCategory: 'CLOTHING & ESSENTIALS',
    color: 'text-pink-500 bg-pink-50'
  },
  {
    id: 'sports',
    label: 'Sports & Recreation',
    icon: Trophy,
    backendCategory: 'TOOLS, SPORTS & REUSABLE EQUIPMENT',
    color: 'text-purple-500 bg-purple-50'
  },
  {
    id: 'tools',
    label: 'Tools & Community Equipment',
    icon: Wrench,
    backendCategory: 'TOOLS, SPORTS & REUSABLE EQUIPMENT',
    color: 'text-indigo-500 bg-indigo-50'
  },
  {
    id: 'medical',
    label: 'Medical & Accessibility Equipment',
    icon: HeartPulse,
    backendCategory: 'HOUSEHOLD & COMMUNITY ITEMS',
    color: 'text-red-500 bg-red-50'
  }
];

export const getCategoryBySlug = (slug) => {
  if (!slug) return null;
  return SIDEBAR_CATEGORIES.find((cat) => cat.id === slug.toLowerCase());
};

export const getSlugByBackendCategory = (backendCategory) => {
  if (!backendCategory) return '';
  const match = SIDEBAR_CATEGORIES.find((cat) => cat.backendCategory === backendCategory);
  return match ? match.id : '';
};

export const CATEGORIES_CONFIG = {
  'FOOD & GROCERIES': {
    id: 'food',
    name: 'FOOD & GROCERIES',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    icon: 'Utensils',
    subcategories: [
      'Cooked Food',
      'Packaged Food',
      'Groceries',
      'Fruits & Vegetables',
      'Bakery Items',
      'Beverages'
    ],
    fields: [
      { name: 'foodType', label: 'Food Type', type: 'select', options: ['Packaged Food', 'Cooked Food', 'Groceries', 'Fresh Produce', 'Bakery Items', 'Beverages'], required: true },
      { name: 'unit', label: 'Unit (kg, Liters, Packs, Meals)', type: 'text', placeholder: 'e.g. kg, boxes, packs', required: true },
      { name: 'preparationDate', label: 'Preparation Date', type: 'date' },
      { name: 'packagingDate', label: 'Packaging Date', type: 'date' },
      { name: 'expiryDate', label: 'Expiry / Use-by Date', type: 'date', required: true },
      { name: 'storageRequirement', label: 'Storage Requirement', type: 'select', options: ['Room Temperature', 'Refrigerated', 'Frozen', 'Dry Place'] },
      { name: 'dietaryInformation', label: 'Dietary Information', type: 'select', options: ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Eggless', 'Gluten-Free'] }
    ]
  },
  'BOOKS': {
    id: 'books',
    name: 'BOOKS',
    color: 'bg-blue-100 text-blue-800 border-blue-300',
    icon: 'BookOpen',
    subcategories: [
      'Academic Books',
      'School Books',
      'College Textbooks',
      'Competitive Exam Books',
      'Novels',
      'Reference Books',
      "Children's Books"
    ],
    fields: [
      { name: 'author', label: 'Author Name', type: 'text', required: true },
      { name: 'ISBN', label: 'ISBN Number (Optional)', type: 'text' },
      { name: 'edition', label: 'Book Edition / Year', type: 'text', placeholder: 'e.g. 5th Edition 2024' },
      { name: 'subject', label: 'Subject / Genre', type: 'text', required: true },
      { name: 'language', label: 'Language', type: 'select', options: ['English', 'Tamil', 'Hindi', 'Other'] }
    ]
  },
  'EDUCATIONAL SUPPLIES': {
    id: 'education',
    name: 'EDUCATIONAL SUPPLIES',
    color: 'bg-purple-100 text-purple-800 border-purple-300',
    icon: 'GraduationCap',
    subcategories: [
      'Notebooks',
      'Stationery',
      'School Bags',
      'Drawing Materials',
      'Lab Materials',
      'Calculators',
      'Educational Kits',
      'School Supplies'
    ],
    fields: [
      { name: 'type', label: 'Supply Type', type: 'text', placeholder: 'e.g. Geometry kit, Backpack, Notebook set', required: true },
      { name: 'brand', label: 'Brand Name', type: 'text' },
      { name: 'age', label: 'Suitable Age Group / Class', type: 'text', placeholder: 'e.g. Class 1-5, College' }
    ]
  },
  'ELECTRONICS & DIGITAL DEVICES': {
    id: 'electronics',
    name: 'ELECTRONICS & DIGITAL DEVICES',
    color: 'bg-amber-100 text-amber-800 border-amber-300',
    icon: 'Laptop',
    subcategories: [
      'Laptops',
      'Desktops',
      'Monitors',
      'Mobile Phones',
      'Tablets',
      'Keyboards',
      'Mouse',
      'Printers',
      'Routers',
      'Speakers',
      'Cameras',
      'Other Devices'
    ],
    fields: [
      { name: 'brand', label: 'Brand', type: 'text', required: true },
      { name: 'model', label: 'Model Name / Number', type: 'text', required: true },
      { name: 'year', label: 'Manufacturing Year', type: 'text' },
      { name: 'workingStatus', label: 'Working Status', type: 'select', options: ['Fully Working', 'Partially Working', 'Needs Minor Repair'], required: true },
      { name: 'processor', label: 'Processor (For Laptops/Desktops)', type: 'text', placeholder: 'e.g. Intel i5 10th Gen' },
      { name: 'RAM', label: 'RAM Memory', type: 'text', placeholder: 'e.g. 8GB, 16GB' },
      { name: 'storage', label: 'Storage Capacity', type: 'text', placeholder: 'e.g. 256GB SSD, 1TB HDD' },
      { name: 'screenSize', label: 'Display Size', type: 'text', placeholder: 'e.g. 15.6 inch, 24 inch' },
      { name: 'operatingSystem', label: 'Operating System', type: 'text', placeholder: 'e.g. Windows 11, Linux, Ubuntu' },
      { name: 'batteryCondition', label: 'Battery Health / Backup', type: 'text', placeholder: 'e.g. 2+ Hours, Excellent' },
      { name: 'chargerAvailable', label: 'Charger / Power Adapter Included', type: 'select', options: ['Yes', 'No'] },
      { name: 'knownDefects', label: 'Known Defects / Scratches', type: 'text', placeholder: 'Disclose any defect transparently' }
    ]
  },
  'FURNITURE': {
    id: 'furniture',
    name: 'FURNITURE',
    color: 'bg-orange-100 text-orange-800 border-orange-300',
    icon: 'Armchair',
    subcategories: [
      'Chairs',
      'Tables',
      'Desks',
      'Beds',
      'Sofas',
      'Cupboards',
      'Shelves',
      'Office Furniture'
    ],
    fields: [
      { name: 'material', label: 'Material (Wood, Metal, Plastic)', type: 'text', required: true },
      { name: 'length', label: 'Length', type: 'text', placeholder: 'e.g. 4 feet' },
      { name: 'width', label: 'Width', type: 'text', placeholder: 'e.g. 2 feet' },
      { name: 'height', label: 'Height', type: 'text', placeholder: 'e.g. 3 feet' },
      { name: 'weight', label: 'Estimated Weight', type: 'text', placeholder: 'e.g. 15 kg' },
      { name: 'disassemblyRequired', label: 'Disassembly Required for Transport', type: 'select', options: ['No', 'Yes'] },
      { name: 'pickupRequirements', label: 'Pickup Vehicle Requirement', type: 'select', options: ['Two Wheeler Suitable', 'Auto / Small Van Required', 'Large Truck Required'] }
    ]
  },
  'CLOTHING & ESSENTIALS': {
    id: 'clothing',
    name: 'CLOTHING & ESSENTIALS',
    color: 'bg-pink-100 text-pink-800 border-pink-300',
    icon: 'Shirt',
    subcategories: [
      'Clothes',
      'Shoes',
      'Bags',
      'Blankets',
      'School Uniforms',
      'Winter Wear',
      'Personal Essentials'
    ],
    fields: [
      { name: 'itemType', label: 'Item Type', type: 'text', required: true },
      { name: 'brand', label: 'Brand', type: 'text' },
      { name: 'size', label: 'Size (S, M, L, XL, Shoe Size)', type: 'text', required: true },
      { name: 'material', label: 'Fabric / Material', type: 'text' }
    ]
  },
  'HOUSEHOLD & COMMUNITY ITEMS': {
    id: 'household',
    name: 'HOUSEHOLD & COMMUNITY ITEMS',
    color: 'bg-teal-100 text-teal-800 border-teal-300',
    icon: 'Home',
    subcategories: [
      'Kitchen Items',
      'Appliances',
      'Storage Items',
      'Utensils',
      'Home Accessories',
      'Community Supplies',
      'Office Supplies'
    ],
    fields: [
      { name: 'brand', label: 'Brand Name', type: 'text' },
      { name: 'workingStatus', label: 'Working Status (For Appliances)', type: 'select', options: ['Working Perfectly', 'Needs Minor Repair', 'N/A'] },
      { name: 'dimensions', label: 'Dimensions / Capacity', type: 'text', placeholder: 'e.g. 5 Liters, 30x40 cm' }
    ]
  },
  'TOOLS, SPORTS & REUSABLE EQUIPMENT': {
    id: 'tools',
    name: 'TOOLS, SPORTS & REUSABLE EQUIPMENT',
    color: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    icon: 'Wrench',
    subcategories: [
      'Hand Tools',
      'Power Tools',
      'Sports Equipment',
      'Fitness Equipment',
      'Gardening Tools',
      'Workshop Equipment',
      'Outdoor Equipment'
    ],
    fields: [
      { name: 'type', label: 'Equipment Type', type: 'text', required: true },
      { name: 'brand', label: 'Brand / Manufacturer', type: 'text' },
      { name: 'model', label: 'Model Number', type: 'text' },
      { name: 'workingStatus', label: 'Functional Condition', type: 'select', options: ['Fully Working', 'Needs Minor Repair', 'Manual Tool'] },
      { name: 'safetyInformation', label: 'Safety Guidelines / Protective Gear Included', type: 'text' }
    ]
  }
};
