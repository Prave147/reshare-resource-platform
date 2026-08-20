import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Resource from '../models/Resource.js';
import ResourceNeed from '../models/ResourceNeed.js';
import ResourceRequest from '../models/ResourceRequest.js';
import DeliveryTask from '../models/DeliveryTask.js';
import Notification from '../models/Notification.js';
import Review from '../models/Review.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();
    console.log('Clearing existing data...');

    await User.deleteMany({});
    await Resource.deleteMany({});
    await ResourceNeed.deleteMany({});
    await ResourceRequest.deleteMany({});
    await DeliveryTask.deleteMany({});
    await Notification.deleteMany({});
    await Review.deleteMany({});

    console.log('Seeding Demo Accounts...');

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('password123', salt);

    // 1. Admin
    const admin = await User.create({
      name: 'System Administrator',
      email: 'admin@reshare.demo',
      phone: '+91 9876543210',
      passwordHash,
      role: 'ADMIN',
      isVerified: true,
      verificationStatus: 'VERIFIED',
      location: {
        type: 'Point',
        coordinates: [78.1460, 11.6643],
        address: 'ReShare HQ, Salem',
        city: 'Salem',
        state: 'Tamil Nadu'
      }
    });

    // 2. Provider (Green Hope Foundation)
    const provider = await User.create({
      name: 'Ramesh Kumar (Green Foundation)',
      email: 'provider@reshare.demo',
      phone: '+91 9876543211',
      passwordHash,
      role: 'PROVIDER',
      isVerified: true,
      verificationStatus: 'VERIFIED',
      organizationDetails: {
        organizationName: 'Green Hope Trust',
        organizationType: 'Trust / Community Provider',
        registrationNumber: 'REG-2023-SALEM-44',
        address: '42 Broad Way, Fairlands, Salem',
        verificationDocs: ['https://images.unsplash.com/photo-1554224155-8d04cb21cd6c']
      },
      location: {
        type: 'Point',
        coordinates: [78.1480, 11.6660],
        address: 'Fairlands, Salem',
        city: 'Salem',
        state: 'Tamil Nadu'
      }
    });

    // 3. NGO (Salem Care Community NGO)
    const ngo = await User.create({
      name: 'Anita Roy (Salem Children NGO)',
      email: 'ngo@reshare.demo',
      phone: '+91 9876543212',
      passwordHash,
      role: 'NGO',
      isVerified: true,
      verificationStatus: 'VERIFIED',
      organizationDetails: {
        organizationName: 'Salem Hope Children Center',
        organizationType: 'Non-Profit NGO',
        registrationNumber: 'NGO-8872-TN',
        address: '15 Gandhi Nagar, Salem',
        verificationDocs: ['https://images.unsplash.com/photo-1554224155-8d04cb21cd6c']
      },
      location: {
        type: 'Point',
        coordinates: [78.1420, 11.6620],
        address: 'Gandhi Nagar, Salem',
        city: 'Salem',
        state: 'Tamil Nadu'
      }
    });

    // 4. Individual Recipient
    const individual = await User.create({
      name: 'Priya Sundaram',
      email: 'user@reshare.demo',
      phone: '+91 9876543213',
      passwordHash,
      role: 'INDIVIDUAL',
      isVerified: true,
      verificationStatus: 'VERIFIED',
      location: {
        type: 'Point',
        coordinates: [78.1500, 11.6700],
        address: 'Hasthampatti, Salem',
        city: 'Salem',
        state: 'Tamil Nadu'
      }
    });

    // 5. Delivery Partner
    const deliveryPartner = await User.create({
      name: 'Suresh Express Delivery',
      email: 'delivery@reshare.demo',
      phone: '+91 9876543214',
      passwordHash,
      role: 'DELIVERY_PARTNER',
      isVerified: true,
      verificationStatus: 'VERIFIED',
      vehicleDetails: {
        vehicleType: 'Two Wheeler (Motorcycle)',
        vehicleNumber: 'TN-27-AX-8910',
        identityDocument: 'Aadhaar Verified'
      },
      location: {
        type: 'Point',
        coordinates: [78.1450, 11.6650],
        address: 'Suramangalam Main Road, Salem',
        city: 'Salem',
        state: 'Tamil Nadu'
      }
    });

    console.log('Seeding Resources across all 8 major categories...');

    const now = new Date();
    const futureDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days in future

    const resourcesData = [
      // 1. FOOD & GROCERIES
      {
        provider: provider._id,
        title: 'Packaged Organic Rice & Wheat Atta Bundle',
        category: 'FOOD & GROCERIES',
        subcategory: 'Packaged Food',
        description: 'Unopened 5kg Organic Rice and 5kg Whole Wheat Atta bags. Clean and stored in hygienic condition.',
        images: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop'],
        quantity: 5,
        availableQuantity: 5,
        condition: 'NEW',
        listingType: 'FREE',
        price: 0,
        pickupAvailable: true,
        deliveryAvailable: true,
        categoryDetails: {
          foodType: 'Packaged Food',
          quantity: 10,
          unit: 'kg',
          packagingDate: new Date('2026-08-01'),
          expiryDate: futureDate,
          storageRequirement: 'Room Temperature',
          dietaryInformation: 'Vegetarian'
        },
        location: provider.location
      },
      {
        provider: provider._id,
        title: 'Fresh Bakery Bread & Biscuit Box',
        category: 'FOOD & GROCERIES',
        subcategory: 'Bakery Items',
        description: 'Freshly baked whole wheat loaves and cookies from morning batch.',
        images: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop'],
        quantity: 10,
        availableQuantity: 10,
        condition: 'NEW',
        listingType: 'FREE',
        price: 0,
        pickupAvailable: true,
        deliveryAvailable: true,
        categoryDetails: {
          foodType: 'Bakery Items',
          quantity: 10,
          unit: 'boxes',
          preparationDate: now,
          expiryDate: futureDate,
          dietaryInformation: 'Eggless'
        },
        location: provider.location
      },

      // 2. BOOKS
      {
        provider: provider._id,
        title: 'Engineering Mathematics & Physics Textbooks',
        category: 'BOOKS',
        subcategory: 'Academic Books',
        description: 'Higher engineering mathematics and university physics textbooks for 1st & 2nd year students.',
        images: ['https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop'],
        quantity: 8,
        availableQuantity: 8,
        condition: 'GOOD',
        listingType: 'FREE',
        price: 0,
        categoryDetails: {
          author: 'BS Grewal',
          edition: '44th Edition',
          subject: 'Mathematics',
          language: 'English'
        },
        location: provider.location
      },
      {
        provider: provider._id,
        title: 'Class 10 & 12 NCERT Science & Maths Books Set',
        category: 'BOOKS',
        subcategory: 'School Books',
        description: 'Complete set of Class 10 and 12 CBSE board exam preparation textbooks in great shape.',
        images: ['https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop'],
        quantity: 3,
        availableQuantity: 3,
        condition: 'LIKE_NEW',
        listingType: 'AFFORDABLE',
        price: 250,
        categoryDetails: {
          author: 'NCERT',
          subject: 'Science & Mathematics',
          language: 'English'
        },
        location: provider.location
      },

      // 3. EDUCATIONAL SUPPLIES
      {
        provider: provider._id,
        title: 'Ergonomic Waterproof School Bags (Set of 2)',
        category: 'EDUCATIONAL SUPPLIES',
        subcategory: 'School Bags',
        description: 'Durable, high quality lightweight school backpacks suitable for middle and high school students.',
        images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop'],
        quantity: 4,
        availableQuantity: 4,
        condition: 'NEW',
        listingType: 'FREE',
        price: 0,
        categoryDetails: {
          type: 'Backpack',
          brand: 'Wildcraft',
          age: 'New'
        },
        location: provider.location
      },
      {
        provider: provider._id,
        title: 'Scientific Calculator & Geometry Box Set',
        category: 'EDUCATIONAL SUPPLIES',
        subcategory: 'Calculators',
        description: 'Casio fx-991EX scientific calculator with metal precision geometry instruments.',
        images: ['https://images.unsplash.com/photo-1611125832047-1d7ad1e8e48b?w=600&auto=format&fit=crop'],
        quantity: 2,
        availableQuantity: 2,
        condition: 'GOOD',
        listingType: 'AFFORDABLE',
        price: 450,
        categoryDetails: {
          brand: 'Casio',
          type: 'Calculator & Geometry'
        },
        location: provider.location
      },

      // 4. ELECTRONICS & DIGITAL DEVICES
      {
        provider: provider._id,
        title: 'Dell Latitude Intel Core i5 Laptop (16GB RAM / 512GB SSD)',
        category: 'ELECTRONICS & DIGITAL DEVICES',
        subcategory: 'Laptops',
        description: 'Refurbished working Dell laptop perfect for online classes, programming, and school projects. Battery backup 3+ hours.',
        images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop'],
        quantity: 1,
        availableQuantity: 1,
        condition: 'GOOD',
        listingType: 'AFFORDABLE',
        price: 8500,
        categoryDetails: {
          brand: 'Dell',
          model: 'Latitude 5490',
          processor: 'Intel Core i5 8th Gen',
          RAM: '16GB DDR4',
          storage: '512GB NVMe SSD',
          screenSize: '14 inch FHD',
          operatingSystem: 'Windows 11 Pro',
          batteryCondition: '3+ Hours Backup',
          chargerAvailable: true,
          workingStatus: 'Fully Working',
          knownDefects: 'Minor cosmetic scratches on outer top lid'
        },
        location: provider.location
      },
      {
        provider: provider._id,
        title: 'Dell 24-inch Full HD IPS Desktop Monitor',
        category: 'ELECTRONICS & DIGITAL DEVICES',
        subcategory: 'Monitors',
        description: 'Crisp 1080p desktop monitor with HDMI and VGA ports. Perfect second display for study or work.',
        images: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop'],
        quantity: 2,
        availableQuantity: 2,
        condition: 'LIKE_NEW',
        listingType: 'AFFORDABLE',
        price: 2200,
        categoryDetails: {
          brand: 'Dell',
          model: 'SE2419H',
          screenSize: '24 inches',
          workingStatus: 'Fully Working',
          knownDefects: 'None'
        },
        location: provider.location
      },

      // 5. FURNITURE
      {
        provider: provider._id,
        title: 'Solid Teak Wooden Study Desk & Chair Set',
        category: 'FURNITURE',
        subcategory: 'Desks',
        description: 'Sturdy wooden table with drawer storage and matching ergonomic chair. Great for students.',
        images: ['https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop'],
        quantity: 2,
        availableQuantity: 2,
        condition: 'GOOD',
        listingType: 'AFFORDABLE',
        price: 1800,
        categoryDetails: {
          material: 'Teak Wood',
          length: '4 feet',
          width: '2 feet',
          height: '2.5 feet',
          disassemblyRequired: false
        },
        location: provider.location
      },
      {
        provider: provider._id,
        title: '3-Door Metal Storage Cupboard / Bookshelf',
        category: 'FURNITURE',
        subcategory: 'Cupboards',
        description: 'Heavy duty steel almirah for books, clothes, and office records.',
        images: ['https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop'],
        quantity: 1,
        availableQuantity: 1,
        condition: 'GOOD',
        listingType: 'FREE',
        price: 0,
        categoryDetails: {
          material: 'Steel',
          length: '3 feet',
          width: '1.5 feet',
          height: '6 feet',
          disassemblyRequired: false
        },
        location: provider.location
      },

      // 6. CLOTHING & ESSENTIALS
      {
        provider: provider._id,
        title: 'Winter Warm Jackets & Sweaters Bundle',
        category: 'CLOTHING & ESSENTIALS',
        subcategory: 'Winter Wear',
        description: 'Clean, sanitized winter fleece jackets and knitted sweaters for children aged 8-14 years.',
        images: ['https://images.unsplash.com/photo-1544441893-675973e31985?w=600&auto=format&fit=crop'],
        quantity: 5,
        availableQuantity: 5,
        condition: 'LIKE_NEW',
        listingType: 'FREE',
        price: 0,
        categoryDetails: {
          itemType: 'Winter Wear',
          size: 'Medium / Ages 8-14',
          material: 'Fleece & Wool'
        },
        location: provider.location
      },

      // 7. HOUSEHOLD & COMMUNITY ITEMS
      {
        provider: provider._id,
        title: 'Stainless Steel Kitchen Utensils Cookware Set',
        category: 'HOUSEHOLD & COMMUNITY ITEMS',
        subcategory: 'Kitchen Items',
        description: 'Complete 12-piece stainless steel plates, bowls, cookware pots, and cutlery kit.',
        images: ['https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop'],
        quantity: 3,
        availableQuantity: 3,
        condition: 'GOOD',
        listingType: 'FREE',
        price: 0,
        categoryDetails: {
          brand: 'Prestige',
          material: 'Stainless Steel'
        },
        location: provider.location
      },

      // 8. TOOLS, SPORTS & REUSABLE EQUIPMENT
      {
        provider: provider._id,
        title: 'Bosch Professional Cordless Power Drill Set',
        category: 'TOOLS, SPORTS & REUSABLE EQUIPMENT',
        subcategory: 'Power Tools',
        description: 'Complete electric drilling machine with drill bits, battery pack, and carrying case.',
        images: ['https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop'],
        quantity: 1,
        availableQuantity: 1,
        condition: 'LIKE_NEW',
        listingType: 'AFFORDABLE',
        price: 1200,
        categoryDetails: {
          brand: 'Bosch',
          model: 'GSB 500W',
          workingStatus: 'Fully Functional',
          safetyInformation: 'Includes safety goggles'
        },
        location: provider.location
      }
    ];

    const createdResources = await Resource.insertMany(resourcesData);
    console.log(`Seeded ${createdResources.length} resources across all 8 categories.`);

    console.log('Seeding Resource Needs for NGO...');

    const need1 = await ResourceNeed.create({
      organization: ngo._id,
      title: 'Need 50 School Notebooks & Geometry Kits for Salem Rural Children',
      category: 'EDUCATIONAL SUPPLIES',
      subcategory: 'Notebooks',
      description: 'We are organizing an educational drive for 50 primary school children in rural Salem. Notebooks, pens, and school stationery required.',
      quantityRequired: 50,
      quantityReceived: 10,
      urgency: 'HIGH',
      location: ngo.location,
      neededBefore: futureDate,
      status: 'OPEN'
    });

    console.log('Seeding Sample Requests & Tasks...');

    const freeBookResource = createdResources.find(r => r.category === 'BOOKS' && r.listingType === 'FREE');

    const sampleRequest = await ResourceRequest.create({
      resource: freeBookResource._id,
      requester: individual._id,
      provider: provider._id,
      requestedQuantity: 2,
      listingType: 'FREE',
      resourceAmount: 0,
      deliveryRequired: true,
      deliveryFee: 85,
      totalAmount: 85,
      pickupMethod: 'DELIVERY',
      pickupAddress: provider.location.address,
      deliveryAddress: individual.location.address,
      deliveryPartner: deliveryPartner._id,
      status: 'DELIVERY_REQUESTED',
      paymentStatus: 'PAID',
      pickupOtp: '1234',
      deliveryOtp: '5678',
      notes: 'Please deliver near Hasthampatti bus stand.'
    });

    const sampleTask = await DeliveryTask.create({
      request: sampleRequest._id,
      deliveryPartner: deliveryPartner._id,
      provider: provider._id,
      recipient: individual._id,
      pickupLocation: {
        address: provider.location.address,
        coordinates: provider.location.coordinates
      },
      deliveryLocation: {
        address: individual.location.address,
        coordinates: individual.location.coordinates
      },
      distance: 4.2,
      deliveryFee: 85,
      earnings: 85,
      pickupOtp: '1234',
      deliveryOtp: '5678',
      status: 'DELIVERY_REQUESTED'
    });

    console.log('Seeding Notifications...');

    await Notification.create({
      recipient: individual._id,
      type: 'SYSTEM',
      title: 'Welcome to ReShare!',
      message: 'Explore free and affordable resources in your community or list items you no longer need.',
      read: false
    });

    await Notification.create({
      recipient: provider._id,
      type: 'REQUEST_SUBMITTED',
      title: 'New Resource Request',
      message: `${individual.name} requested 2 units of "${freeBookResource.title}".`,
      relatedResource: freeBookResource._id,
      relatedRequest: sampleRequest._id,
      read: false
    });

    console.log('====================================================');
    console.log('🌱 Database Seeded Successfully!');
    console.log('====================================================');
    console.log('DEMO ACCOUNTS:');
    console.log('ADMIN:            admin@reshare.demo    / password123');
    console.log('PROVIDER:         provider@reshare.demo / password123');
    console.log('NGO:              ngo@reshare.demo      / password123');
    console.log('INDIVIDUAL:       user@reshare.demo     / password123');
    console.log('DELIVERY PARTNER: delivery@reshare.demo / password123');
    console.log('====================================================');

    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error);
    process.exit(1);
  }
};

seedData();
