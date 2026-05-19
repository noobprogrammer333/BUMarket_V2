export const mockProducts = [
  // Food & Snacks
  {
    id: '1',
    title: 'Homemade Strawberry Cake',
    description: 'Fresh baked strawberry cake with cream frosting. Perfect for celebrations or treating yourself!',
    price: 250,
    category: 'Food & Snacks',
    seller: 'Maria Santos',
    image: 'https://images.unsplash.com/photo-1599629974232-2365495b9ef2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwc25hY2tzJTIwZGVzc2VydHxlbnwxfHx8fDE3NjUzOTIzNjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    verified: true,
    location: 'Main Campus Building A'
  },
  {
    id: '2',
    title: 'Healthy Meal Prep Box',
    description: 'Weekly meal prep service with balanced nutrition. Includes 5 meals per week.',
    price: 450,
    category: 'Food & Snacks',
    seller: 'Juan Dela Cruz',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
    verified: true,
    location: 'Student Center'
  },
  {
    id: '3',
    title: 'Coffee & Pastry Bundle',
    description: 'Freshly brewed coffee with assorted pastries. Perfect for study sessions!',
    price: 150,
    category: 'Food & Snacks',
    seller: 'Cafe Luna',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800',
    verified: true,
    location: 'Library Ground Floor'
  },

  // Academic
  {
    id: '4',
    title: 'Engineering Textbook Bundle',
    description: 'Complete set of engineering textbooks for first year. Lightly used, great condition.',
    price: 1200,
    category: 'Academic',
    seller: 'Carlos Reyes',
    image: 'https://images.unsplash.com/photo-1752920299180-e8fd9276c202?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjBib29rc3xlbnwxfHx8fDE3NjUzNDMwNzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    verified: true,
    location: 'Engineering Building'
  },
  {
    id: '5',
    title: 'Scientific Calculator',
    description: 'Casio FX-991EX scientific calculator. Perfect condition, barely used.',
    price: 800,
    category: 'Academic',
    seller: 'Anna Lopez',
    image: 'https://images.unsplash.com/photo-1599652301647-d5ee6100b577?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzdXBwbGllcyUyMHN0YXRpb25lcnl8ZW58MXx8fHwxNzY1MzkyMzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    verified: true,
    location: 'Math Department'
  },
  {
    id: '6',
    title: 'Tutoring Service - Math & Physics',
    description: 'One-on-one tutoring for math and physics. Dean\'s list student offering personalized lessons.',
    price: 300,
    category: 'Academic',
    seller: 'Miguel Torres',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800',
    verified: true,
    location: 'Online/Campus'
  },

  // Apparel
  {
    id: '7',
    title: 'University Varsity Jacket',
    description: 'Official university varsity jacket. Size M. Worn twice, like new condition.',
    price: 1500,
    category: 'Apparel',
    seller: 'Sofia Garcia',
    image: 'https://images.unsplash.com/photo-1704775983658-2773a9c0cce2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMGFwcGFyZWwlMjB3aGl0ZSUyMHNoaXJ0fGVufDF8fHx8MTc2NTM5MjM2NHww&ixlib=rb-4.1.0&q=80&w=1080',
    verified: true,
    location: 'Student Housing'
  },
  {
    id: '8',
    title: 'Custom Printed T-Shirts',
    description: 'Custom t-shirt printing service for organizations and events. Bulk orders available.',
    price: 200,
    category: 'Apparel',
    seller: 'Print Hub PH',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
    verified: true,
    location: 'Arts Building'
  },
  {
    id: '9',
    title: 'Laptop Bag - Premium Quality',
    description: 'Waterproof laptop bag with multiple compartments. Fits up to 15.6 inch laptops.',
    price: 650,
    category: 'Apparel',
    seller: 'James Tan',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
    verified: true,
    location: 'IT Building'
  },

  // Services
  {
    id: '10',
    title: 'Thesis Printing & Binding',
    description: 'Professional thesis printing and binding service. Fast turnaround, quality guaranteed.',
    price: 500,
    category: 'Services',
    seller: 'Quick Print Services',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800',
    verified: true,
    location: 'Library Annex'
  },
  {
    id: '11',
    title: 'Photography Services',
    description: 'Event photography for student orgs, graduations, and personal shoots. Portfolio available.',
    price: 1000,
    category: 'Services',
    seller: 'Alex Photo Studio',
    image: 'https://images.unsplash.com/photo-1632834380561-d1e05839a33a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wdXMlMjB1bml2ZXJzaXR5JTIwc3R1ZGVudHN8ZW58MXx8fHwxNzY1MzkyMzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    verified: true,
    location: 'Campus Wide'
  },
  {
    id: '12',
    title: 'Laptop Repair Service',
    description: 'Fast and affordable laptop repair. Specializing in hardware issues and software troubleshooting.',
    price: 350,
    category: 'Services',
    seller: 'TechFix Solutions',
    image: 'https://images.unsplash.com/photo-1588200908342-23b585c03e26?w=800',
    verified: true,
    location: 'Computer Lab'
  },

  // Electronics
  {
    id: '13',
    title: 'Wireless Earbuds',
    description: 'Bluetooth wireless earbuds with charging case. Excellent sound quality, 6 months old.',
    price: 950,
    category: 'Electronics',
    seller: 'David Kim',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
    verified: true,
    location: 'Dorm Building C'
  },
  {
    id: '14',
    title: 'USB Flash Drive 64GB',
    description: 'High-speed USB 3.0 flash drive. Perfect for transferring large files and projects.',
    price: 400,
    category: 'Electronics',
    seller: 'Tech Deals',
    image: 'https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?w=800',
    verified: true,
    location: 'Computer Store'
  },
  {
    id: '15',
    title: 'Portable Power Bank 20000mAh',
    description: 'High capacity power bank. Can charge phone 4-5 times. Fast charging supported.',
    price: 750,
    category: 'Electronics',
    seller: 'Power Solutions',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800',
    verified: true,
    location: 'Student Center'
  }
];
