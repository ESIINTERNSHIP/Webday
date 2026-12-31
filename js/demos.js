/* ================= DEMO LIBRARY =================
   Every demo really opens: cart or booking, everything works.
   These are demo templates that can be made for a customer. */
var DEMOS = [{"id": "restaurant", "name": "Restaurant", "kw": "food restaurant hotel order meals", "color": "#e10600", "img": "assets/img/demos/restaurant-1.jpg", "type": "cart", "tag": "Hot food, straight to your home", "items": [["Chicken Biryani", 350], ["Chicken Karahi", 1200], ["Seekh Kebab (4 pc)", 600], ["Chicken Tikka", 450], ["Lentil Fry", 300], ["Garlic Flatbread", 80]]}, {"id": "pizza", "name": "Pizza Shop", "kw": "pizza fast food", "color": "#d90429", "img": "assets/img/demos/pizza-1.jpg", "type": "cart", "tag": "Cheesy pizza, served hot", "items": [["Chicken Tikka Pizza (M)", 1100], ["Pepperoni Pizza (M)", 1400], ["Cheese Lover Pizza (M)", 1000], ["Veggie Pizza (M)", 900], ["Garlic Bread", 350], ["Cold Drink 1.5L", 220]]}, {"id": "burger", "name": "Burger Shop", "kw": "burger fast food fries", "color": "#f77f00", "img": "assets/img/demos/burger-1.jpg", "type": "cart", "tag": "Juicy burgers, crispy fries", "items": [["Zinger Burger", 450], ["Beef Smash Burger", 650], ["Chicken Cheese Burger", 500], ["Loaded Fries", 550], ["Chicken Wings (6 pc)", 600], ["Cold Drink", 120]]}, {"id": "coffee", "name": "Coffee Shop", "kw": "coffee cafe tea", "color": "#6f4e37", "img": "assets/img/demos/coffee-1.jpg", "type": "cart", "tag": "Fresh coffee, a calm place to sit", "items": [["Cappuccino", 450], ["Cafe Latte", 500], ["Espresso", 350], ["Cold Coffee", 550], ["Chocolate Cake Slice", 400], ["Croissant", 300]]}, {"id": "bakery", "name": "Bakery", "kw": "bakery cake bread sweets", "color": "#c9184a", "img": "assets/img/demos/bakery-1.jpg", "type": "cart", "tag": "Fresh cakes and bakery items every day", "items": [["Chocolate Cake 1 Pound", 1400], ["Red Velvet Cake", 1800], ["Chicken Patties", 120], ["Cream Roll", 100], ["Donut", 150], ["Bread Loaf", 180]]}, {"id": "juice", "name": "Juice Shop", "kw": "juice fresh drink shake", "color": "#2a9d8f", "img": "assets/img/demos/juice-1.jpg", "type": "cart", "tag": "Fresh juice, nothing added", "items": [["Orange Juice", 250], ["Mango Shake", 350], ["Banana Shake", 300], ["Mixed Fruit Juice", 320], ["Sugarcane Juice", 150], ["Mint Lemonade", 200]]}, {"id": "grocery", "name": "Grocery Store", "kw": "grocery store food shopping", "color": "#386641", "img": "assets/img/demos/grocery-1.jpg", "type": "cart", "tag": "All your household groceries in one place", "items": [["Flour 10kg", 1450], ["Rice Basmati 5kg", 1650], ["Cooking Oil 5L", 2650], ["Sugar 5kg", 750], ["Chickpea Lentils 1kg", 380], ["Tea 950g", 1450]]}, {"id": "pharmacy", "name": "Pharmacy", "kw": "pharmacy medicine medical store", "color": "#0077b6", "img": "assets/img/demos/pharmacy-1.jpg", "type": "cart", "tag": "Genuine medicine, delivered to your home", "items": [["Paracetamol 500mg", 60], ["Vitamin D3", 850], ["First Aid Kit", 1200], ["Digital Thermometer", 650], ["Hand Sanitizer", 250], ["Face Mask (50 pc)", 400]]}, {"id": "clinic", "name": "Clinic", "kw": "clinic doctor hospital treatment", "color": "#0096c7", "img": "assets/img/demos/clinic-1.jpg", "type": "book", "tag": "Doctor appointments made easy", "items": [["General Checkup", 1500], ["Child Specialist Visit", 2000], ["Dental Checkup", 1000], ["Eye Checkup", 1200], ["Blood Test", 800], ["Physiotherapy Session", 2400]]}, {"id": "salon", "name": "Salon", "kw": "salon beauty parlour hair", "color": "#9d4edd", "img": "assets/img/demos/salon-1.jpg", "type": "book", "tag": "Beauty care in expert hands", "items": [["Haircut & Styling", 800], ["Hair Color", 3500], ["Facial Treatment", 2400], ["Manicure Pedicure", 1800], ["Bridal Makeup", 25000], ["Hair Spa", 2000]]}, {"id": "barber", "name": "Barber Shop", "kw": "barber haircut shave", "color": "#212529", "img": "assets/img/demos/barber-1.jpg", "type": "book", "tag": "A clean, sharp style every time", "items": [["Haircut", 400], ["Beard Trim", 250], ["Haircut + Beard", 600], ["Head Massage", 500], ["Hair Color", 1200], ["Kids Haircut", 300]]}, {"id": "gym", "name": "Gym", "kw": "gym fitness exercise body", "color": "#111111", "img": "assets/img/demos/gym-1.jpg", "type": "book", "tag": "Get fit, get strong", "items": [["Monthly Plan", 3000], ["3 Months Plan", 7500], ["6 Months Plan", 13000], ["1 Year Plan", 22000], ["Personal Trainer (Month)", 10000], ["Diet Plan", 5000]]}, {"id": "academy", "name": "Academy", "kw": "academy tuition course study", "color": "#3a0ca3", "img": "assets/img/demos/academy-1.jpg", "type": "book", "tag": "The road to success in studies", "items": [["Grade 10 Science (Month)", 4000], ["Pre-Medical College (Month)", 6000], ["English Speaking Course", 8000], ["Computer Course", 10000], ["MDCAT Preparation", 25000], ["CSS Preparation", 30000]]}, {"id": "school", "name": "School", "kw": "school admission children study", "color": "#4361ee", "img": "assets/img/demos/school-1.jpg", "type": "book", "tag": "A bright future for your children", "items": [["Playgroup Admission", 15000], ["Class 1 Admission", 20000], ["Class 5 Admission", 25000], ["Grade 10 Admission", 35000], ["Summer Camp", 8000], ["Transport (Month)", 5000]]}, {"id": "mobile", "name": "Mobile Shop", "kw": "mobile phone smartphone", "color": "#7209b7", "img": "assets/img/demos/mobile-1.jpg", "type": "cart", "tag": "Every brand of mobile, best prices", "items": [["Smartphone A15 128GB", 42999], ["Smartphone Note 13", 54999], ["iPhone Style Pro 256GB", 285000], ["Wireless Earbuds", 4500], ["Fast Charger 65W", 2400], ["Mobile Cover", 800]]}, {"id": "electronics", "name": "Electronics", "kw": "electronics tv fridge ac", "color": "#023e8a", "img": "assets/img/demos/electronics-1.jpg", "type": "cart", "tag": "Home electronics with warranty", "items": [["LED TV 43 Inch", 84999], ["Inverter AC 1.5 Ton", 165000], ["Refrigerator 14 Cu Ft", 118000], ["Washing Machine", 68000], ["Microwave Oven", 32000], ["Ceiling Fan", 9500]]}, {"id": "clothing", "name": "Clothing Store", "kw": "clothing fashion dress clothes", "color": "#b5179e", "img": "assets/img/demos/clothing-1.jpg", "type": "cart", "tag": "New fashion, every season", "items": [["Men Traditional Suit", 3500], ["Women 3-Piece Suit", 5500], ["Denim Jeans", 2800], ["T-Shirt", 1200], ["Hoodie", 3200], ["Kids Dress", 2200]]}, {"id": "shoes", "name": "Shoe Shop", "kw": "shoes sneakers footwear", "color": "#e85d04", "img": "assets/img/demos/shoes-1.jpg", "type": "cart", "tag": "Comfortable shoes, stylish look", "items": [["Running Shoes", 6500], ["Sneakers White", 5500], ["Formal Shoes", 7000], ["Sandals", 2400], ["Sports Shoes", 6000], ["Kids Shoes", 2800]]}, {"id": "jewelry", "name": "Jewelry Shop", "kw": "jewelry gold jewellery", "color": "#b08900", "img": "assets/img/demos/jewelry-1.jpg", "type": "cart", "tag": "Gold and jewellery you can trust", "items": [["Gold Ring 22K", 85000], ["Gold Bangles (Pair)", 240000], ["Silver Necklace", 18000], ["Diamond Studs", 95000], ["Gold Chain", 165000], ["Bridal Set", 450000]]}, {"id": "furniture", "name": "Furniture Store", "kw": "furniture sofa bed table", "color": "#7f5539", "img": "assets/img/demos/furniture-1.jpg", "type": "cart", "tag": "Give your home a new look", "items": [["5-Seater Sofa Set", 145000], ["Double Bed with Mattress", 98000], ["Dining Table 6 Chair", 85000], ["Wardrobe 3 Door", 72000], ["Study Table", 22000], ["TV Stand", 28000]]}, {"id": "car", "name": "Car Showroom", "kw": "car showroom test drive", "color": "#370617", "img": "assets/img/demos/car-1.jpg", "type": "book", "tag": "Your favourite car, with a test drive", "items": [["City Sedan 2024", 4850000], ["Family SUV 2024", 9200000], ["Hatchback 2024", 3650000], ["Hybrid Sedan", 7800000], ["Pickup Truck", 6900000], ["Luxury Sedan", 15500000]]}, {"id": "bike", "name": "Bike Shop", "kw": "bike motorcycle", "color": "#9d0208", "img": "assets/img/demos/bike-1.jpg", "type": "cart", "tag": "Bikes and accessories, all in one place", "items": [["125cc Motorcycle", 215000], ["70cc Motorcycle", 145000], ["Sports Bike 200cc", 485000], ["Helmet ISI", 4500], ["Bike Cover", 1800], ["Riding Gloves", 2200]]}, {"id": "realestate", "name": "Real Estate", "kw": "real estate house plot property", "color": "#1b4332", "img": "assets/img/demos/realestate-1.jpg", "type": "book", "tag": "Houses and plots at the right price", "items": [["5 Marla House", 14500000], ["10 Marla House", 26500000], ["1 Kanal Plot", 32000000], ["3 Bed Apartment", 18500000], ["2 Bed Apartment", 11500000], ["Commercial Shop", 22000000]]}, {"id": "hotel", "name": "Hotel", "kw": "hotel room stay booking", "color": "#5a189a", "img": "assets/img/demos/hotel-1.jpg", "type": "book", "tag": "Comfortable rooms, excellent service", "items": [["Deluxe Room (Night)", 12000], ["Executive Room (Night)", 18000], ["Family Suite (Night)", 28000], ["Presidential Suite", 55000], ["Breakfast Buffet", 2400], ["Airport Pickup", 4000]]}, {"id": "travel", "name": "Travel Agency", "kw": "travel tour ticket umrah", "color": "#007f5f", "img": "assets/img/demos/travel-1.jpg", "type": "book", "tag": "Easy journeys, beautiful memories", "items": [["Umrah Package 15 Days", 285000], ["Dubai Tour 5 Days", 195000], ["Northern Areas Tour", 65000], ["Air Ticket Booking", 5000], ["Honeymoon Package", 175000], ["Visa Consultancy", 15000]]}, {"id": "photography", "name": "Photography", "kw": "photography photo wedding shoot", "color": "#22223b", "img": "assets/img/demos/photography-1.jpg", "type": "book", "tag": "Every moment in a beautiful photograph", "items": [["Wedding Shoot Full Day", 85000], ["Birthday Shoot", 25000], ["Product Photography", 15000], ["Portrait Session", 12000], ["Event Coverage", 40000], ["Photo Album Premium", 18000]]}, {"id": "beauty", "name": "Beauty Shop", "kw": "beauty makeup cosmetics skincare", "color": "#ff5d8f", "img": "assets/img/demos/beauty-1.jpg", "type": "cart", "tag": "Makeup and skincare, genuine brands", "items": [["Matte Lipstick", 1200], ["Foundation", 2200], ["Face Serum Vitamin C", 2800], ["Eyeshadow Palette", 3500], ["Hair Oil Argan", 1600], ["Perfume 100ml", 4500]]}, {"id": "flower", "name": "Flower Shop", "kw": "flower bouquet flowers", "color": "#e53888", "img": "assets/img/demos/flower-1.jpg", "type": "cart", "tag": "Fresh flowers for every occasion", "items": [["Red Roses Bouquet", 2400], ["Mixed Flowers Basket", 3500], ["White Lilies Bouquet", 3200], ["Wedding Flower Decor", 25000], ["Sunflower Bunch", 1800], ["Orchid Plant", 4500]]}, {"id": "gift", "name": "Gift Shop", "kw": "gift shop presents", "color": "#7209b7", "img": "assets/img/demos/gift-1.jpg", "type": "cart", "tag": "A special gift for every happiness", "items": [["Gift Hamper Deluxe", 5500], ["Chocolate Box Premium", 2800], ["Teddy Bear Large", 3200], ["Custom Photo Mug", 1200], ["Birthday Gift Box", 4000], ["Perfume Gift Set", 6500]]}, {"id": "toy", "name": "Toy Shop", "kw": "toy toys children", "color": "#fb8500", "img": "assets/img/demos/toy-1.jpg", "type": "cart", "tag": "Fun toys that make children happy", "items": [["Remote Control Car", 4500], ["Building Blocks Set", 3800], ["Doll House", 6500], ["Plush Teddy", 2200], ["Puzzle Game 1000 pc", 1800], ["Kids Bicycle", 12500]]}, {"id": "book", "name": "Book Shop", "kw": "book books reading", "color": "#283618", "img": "assets/img/demos/book-1.jpg", "type": "cart", "tag": "Books for every age and taste", "items": [["Bestselling Novel", 950], ["English Novel", 1400], ["Quran with Translation", 2200], ["Kids Story Book", 450], ["Exam Guide Grade 10", 1100], ["Local Cookbook", 1300]]}, {"id": "pet", "name": "Pet Shop", "kw": "pet dog cat animals", "color": "#606c38", "img": "assets/img/demos/pet-1.jpg", "type": "cart", "tag": "Everything your pet needs", "items": [["Cat Food 3kg", 4200], ["Dog Food 5kg", 6500], ["Pet Shampoo", 950], ["Aquarium Small", 8500], ["Bird Cage", 3800], ["Pet Toy Set", 1200]]}, {"id": "hardware", "name": "Hardware Store", "kw": "hardware tools paint sanitary", "color": "#495057", "img": "assets/img/demos/hardware-1.jpg", "type": "cart", "tag": "Everything for building and repairs", "items": [["Drill Machine", 8500], ["Paint 4L Premium", 6200], ["Tool Kit 128 pc", 9800], ["Water Pump", 14500], ["LED Bulb Pack", 1100], ["Door Lock Set", 2800]]}, {"id": "tailor", "name": "Tailor", "kw": "tailor stitching clothes sewing", "color": "#6a040f", "img": "assets/img/demos/tailor-1.jpg", "type": "book", "tag": "Perfect stitching, made to measure", "items": [["Traditional Suit Stitching", 1800], ["Formal Coat Stitching", 12000], ["Women Suit Stitching", 2400], ["Pant Coat Stitching", 15000], ["Tunic Stitching", 1200], ["Alteration Service", 500]]}, {"id": "laundry", "name": "Laundry", "kw": "laundry wash clothes dry clean", "color": "#48cae4", "img": "assets/img/demos/laundry-1.jpg", "type": "cart", "tag": "Clean clothes, back on time", "items": [["Wash & Fold (Kg)", 250], ["Dry Clean Suit", 1200], ["Ironing Per Piece", 80], ["Blanket Wash", 900], ["Curtain Wash", 1500], ["Express Service", 500]]}, {"id": "carwash", "name": "Car Wash", "kw": "car wash detailing cleaning", "color": "#0096c7", "img": "assets/img/demos/carwash-1.jpg", "type": "cart", "tag": "Your car shines like new", "items": [["Basic Wash", 800], ["Full Detailing", 6500], ["Interior Cleaning", 3500], ["Polish & Wax", 4500], ["Engine Wash", 1500], ["Monthly Package", 6000]]}, {"id": "repair", "name": "Repair Shop", "kw": "repair mobile laptop fixing", "color": "#343a40", "img": "assets/img/demos/repair-1.jpg", "type": "book", "tag": "Repairs of everything, in expert hands", "items": [["Mobile Screen Repair", 8500], ["Laptop Repair", 6000], ["AC Service", 4500], ["Fridge Repair", 5500], ["Washing Machine Repair", 4000], ["Generator Service", 7000]]}, {"id": "bbq", "name": "BBQ Restaurant", "kw": "bbq tikka kebab grill", "color": "#7f1d1d", "img": "assets/img/demos/bbq-1.jpg", "type": "cart", "tag": "Smoky BBQ, served hot", "items": [["Chicken Tikka Leg", 420], ["Creamy Chicken Bites", 650], ["Seekh Kebab 4pc", 600], ["BBQ Platter", 2400], ["Sesame Flatbread", 90], ["Yogurt Dip", 80]]}, {"id": "chinese", "name": "Chinese Restaurant", "kw": "chinese noodles soup", "color": "#b91c1c", "img": "assets/img/demos/chinese-1.jpg", "type": "cart", "tag": "Chinese food, local style", "items": [["Chicken Chowmein", 550], ["Egg Fried Rice", 480], ["Hot & Sour Soup", 350], ["Chicken Manchurian", 750], ["Spring Rolls 6pc", 420], ["Hakka Noodles", 580]]}, {"id": "icecream", "name": "Ice Cream Shop", "kw": "ice cream dessert kulfi", "color": "#ec4899", "img": "assets/img/demos/icecream-1.jpg", "type": "cart", "tag": "Cold ice cream, every flavour", "items": [["Vanilla Scoop", 180], ["Chocolate Scoop", 200], ["Mango Kulfi", 250], ["Pistachio Kulfi", 300], ["Ice Cream Cake", 1800], ["Falooda Dessert", 350]]}, {"id": "mithai", "name": "Sweet Shop", "kw": "sweets sweet shop dessert", "color": "#d97706", "img": "assets/img/demos/mithai-1.jpg", "type": "cart", "tag": "Fresh sweets for happy occasions", "items": [["Gulab Jamun 1kg", 1100], ["Barfi 1kg", 1200], ["Jalebi 1kg", 800], ["Ras Malai 1kg", 1400], ["Laddu 1kg", 1000], ["Mixed Sweets 1kg", 1150]]}, {"id": "meat", "name": "Meat Shop", "kw": "meat chicken beef mutton", "color": "#991b1b", "img": "assets/img/demos/meat-1.jpg", "type": "cart", "tag": "Fresh meat every morning", "items": [["Chicken 1kg", 650], ["Beef 1kg", 1300], ["Mutton 1kg", 2400], ["Chicken Mince 1kg", 750], ["Beef Mince 1kg", 1400], ["Fish 1kg", 900]]}, {"id": "fruit", "name": "Fruit & Vegetable", "kw": "fruit vegetable vegetables", "color": "#16a34a", "img": "assets/img/demos/fruit-1.jpg", "type": "cart", "tag": "Fresh fruit and vegetables, to your home", "items": [["Apple 1kg", 450], ["Banana Dozen", 300], ["Mango 1kg", 550], ["Potato 5kg", 600], ["Tomato 1kg", 220], ["Onion 5kg", 700]]}, {"id": "watch", "name": "Watch Shop", "kw": "watch watches", "color": "#1f2937", "img": "assets/img/demos/watch-1.jpg", "type": "cart", "tag": "Stylish watches at every price", "items": [["Analog Watch", 4500], ["Smart Watch", 8500], ["Leather Strap Watch", 6500], ["Sports Watch", 5500], ["Luxury Watch", 25000], ["Kids Watch", 1800]]}, {"id": "optical", "name": "Optical Shop", "kw": "optical glasses eye lenses", "color": "#0e7490", "img": "assets/img/demos/optical-1.jpg", "type": "cart", "tag": "Glasses and lenses, expert advice", "items": [["Reading Glasses", 2400], ["Blue Light Glasses", 3500], ["Sunglasses", 2800], ["Contact Lens Pair", 2200], ["Designer Frame", 6500], ["Eye Test", 500]]}, {"id": "sports", "name": "Sports Shop", "kw": "sports cricket football", "color": "#15803d", "img": "assets/img/demos/sports-1.jpg", "type": "cart", "tag": "All your sports equipment", "items": [["Cricket Bat English Willow", 12500], ["Cricket Ball Leather", 1200], ["Football", 2800], ["Badminton Racket", 3500], ["Gym Gloves", 1500], ["Yoga Mat", 2200]]}, {"id": "stationery", "name": "Stationery Shop", "kw": "stationery notebook pen school", "color": "#7c3aed", "img": "assets/img/demos/stationery-1.jpg", "type": "cart", "tag": "School and office supplies", "items": [["Notebook Pack 12", 1200], ["Ball Pen Box", 450], ["Geometry Box", 650], ["School Bag", 2800], ["Art Colors Set", 950], ["Printer Paper Rim", 1400]]}, {"id": "computer", "name": "Computer Shop", "kw": "computer laptop pc gaming", "color": "#1d4ed8", "img": "assets/img/demos/computer-1.jpg", "type": "cart", "tag": "Laptops, PCs and accessories", "items": [["Laptop Core i5 16GB", 145000], ["Gaming PC RTX", 285000], ["Monitor 24 Inch", 42000], ["Mechanical Keyboard", 8500], ["Gaming Mouse", 4500], ["SSD 512GB", 12500]]}, {"id": "plumber", "name": "Plumber Service", "kw": "plumber pipe leak plumbing", "color": "#0369a1", "img": "assets/img/demos/plumber-1.jpg", "type": "book", "tag": "Pipe leak? We are on our way", "items": [["Leak Repair", 2400], ["Tap Installation", 1800], ["Bathroom Fitting", 15000], ["Water Tank Cleaning", 6000], ["Drain Unblocking", 3000], ["Geyser Installation", 8000]]}, {"id": "electrician", "name": "Electrician", "kw": "electrician wiring fan electrical", "color": "#ca8a04", "img": "assets/img/demos/electrician-1.jpg", "type": "book", "tag": "All electrical work, in safe hands", "items": [["Fan Installation", 1500], ["Wiring Per Room", 12000], ["UPS Installation", 8000], ["Switch Board Repair", 1200], ["Light Fitting", 1000], ["Full House Wiring", 85000]]}, {"id": "interior", "name": "Interior Design", "kw": "interior design home decor", "color": "#57534e", "img": "assets/img/demos/interior-1.jpg", "type": "book", "tag": "Give your home a dream look", "items": [["Living Room Design", 85000], ["Bedroom Design", 65000], ["Kitchen Design", 95000], ["Office Design", 150000], ["Full Home Design", 350000], ["3D Design Only", 25000]]}, {"id": "wedding", "name": "Wedding Planner", "kw": "wedding event planner marriage", "color": "#be185d", "img": "assets/img/demos/wedding-1.jpg", "type": "book", "tag": "Every wedding arrangement in one place", "items": [["Henna Event", 150000], ["Wedding Procession Event", 250000], ["Reception Event", 220000], ["Stage Decor", 85000], ["Catering Per Head", 1800], ["Complete Wedding", 650000]]}, {"id": "catering", "name": "Catering Service", "kw": "catering food event dinner", "color": "#9a3412", "img": "assets/img/demos/catering-1.jpg", "type": "book", "tag": "Event food with unforgettable taste", "items": [["Chicken Biryani Pot", 18000], ["Chicken Curry Pot", 22000], ["BBQ Live Counter", 35000], ["Sweet Dish Pot", 12000], ["Salad & Yogurt Dip", 6000], ["Waiter Service", 5000]]}, {"id": "driving", "name": "Driving School", "kw": "driving school car learn", "color": "#334155", "img": "assets/img/demos/driving-1.jpg", "type": "book", "tag": "Learn driving, with license help", "items": [["Car Driving 15 Days", 18000], ["Car Driving 30 Days", 30000], ["Bike Riding Course", 12000], ["License Assistance", 8000], ["Refresher Course", 10000], ["Female Instructor Course", 22000]]}, {"id": "language", "name": "Language Institute", "kw": "language english course ielts", "color": "#065f46", "img": "assets/img/demos/language-1.jpg", "type": "book", "tag": "Speak English, win the world", "items": [["Spoken English 3 Months", 15000], ["IELTS Preparation", 25000], ["PTE Preparation", 22000], ["Arabic Course", 12000], ["Chinese Language", 20000], ["Kids English", 10000]]}, {"id": "dental", "name": "Dental Clinic", "kw": "dental dentist teeth clinic", "color": "#0891b2", "img": "assets/img/demos/dental-1.jpg", "type": "book", "tag": "A beautiful smile, strong teeth", "items": [["Dental Checkup", 1000], ["Teeth Cleaning", 3500], ["Root Canal", 12000], ["Dental Implant", 85000], ["Braces", 120000], ["Teeth Whitening", 18000]]}, {"id": "vet", "name": "Veterinary Clinic", "kw": "vet pet doctor animal", "color": "#4d7c0f", "img": "assets/img/demos/vet-1.jpg", "type": "book", "tag": "Your pet's health is our responsibility", "items": [["Pet Checkup", 1500], ["Vaccination", 2400], ["Pet Grooming", 3000], ["Dental Cleaning Pet", 6000], ["Surgery Consultation", 2000], ["Home Visit", 3500]]}, {"id": "portfolio", "name": "Portfolio Website", "kw": "portfolio freelancer designer", "color": "#111827", "img": "assets/img/demos/portfolio-1.jpg", "type": "book", "tag": "Show your work to the world", "items": [["Basic Portfolio", 5000], ["Designer Portfolio", 5000], ["Developer Portfolio", 5000], ["Photographer Portfolio", 5000], ["Writer Portfolio", 5000], ["Artist Portfolio", 5000]]}, {"id": "news", "name": "News Website", "kw": "news blog magazine headlines", "color": "#b91c1c", "img": "assets/img/demos/news-1.jpg", "type": "book", "tag": "Fast news, with the truth", "items": [["News Portal Website", 5000], ["Magazine Website", 5000], ["Blog Website", 5000], ["Sports News Website", 5000], ["City News Website", 5000], ["Entertainment Website", 5000]]}, {"id": "ecommerce", "name": "Ecommerce Store", "kw": "ecommerce online store shop", "color": "#6d28d9", "img": "assets/img/demos/ecommerce-1.jpg", "type": "cart", "tag": "An online store for customers everywhere", "items": [["Wireless Headphones", 6500], ["Smart Watch", 8500], ["Leather Wallet", 2200], ["Sunglasses", 2800], ["Backpack", 4500], ["Perfume", 3800]]}, {"id": "law", "name": "Law Firm", "kw": "law lawyer legal court", "color": "#292524", "img": "assets/img/demos/law-1.jpg", "type": "book", "tag": "Legal advice you can trust", "items": [["Legal Consultation", 5000], ["Family Case", 85000], ["Property Case", 120000], ["Business Agreement", 25000], ["Court Representation", 150000], ["Legal Notice", 15000]]}, {"id": "courier", "name": "Courier Service", "kw": "courier parcel delivery", "color": "#ea580c", "img": "assets/img/demos/courier-1.jpg", "type": "book", "tag": "Parcels across the country, on time", "items": [["Same City Delivery", 350], ["Other City 1kg", 650], ["Overnight Delivery", 950], ["COD Service", 450], ["International Parcel", 8500], ["Monthly Business Plan", 15000]]}, {"id": "printing", "name": "Printing Press", "kw": "printing press banner card", "color": "#0f766e", "img": "assets/img/demos/printing-1.jpg", "type": "cart", "tag": "All printing work, best quality", "items": [["Visiting Cards 1000", 2400], ["Flex Banner Per Sq Ft", 120], ["Brochure 500", 8500], ["Wedding Cards 100", 6500], ["Sticker Printing 100", 1800], ["Letterhead 500", 3500]]}];
var DEMO_T = {
en:{demo:"Demo Website",open:"Open Demo",live:"● Live Demo",back:"← Back",want:"I Want This Website — Rs 5,000",items:"Menu / Products",services:"Services / Plans",add:"Add to Cart",cart:"Your Cart",empty:"Cart is empty — add items above.",total:"Total",order:"Place Order (Demo)",book:"Book Now (Demo)",name:"Your Name",phone:"Phone Number",choose:"Choose Service / Plan",date:"Choose Date",done:"Done!",doneCart:"Demo order received. On the real website this order reaches the shop with the customer's name and phone number.",doneBook:"Demo booking done. On the real website this booking reaches the business with the customer's details.",err:"Write your name (3+ letters) and a correct phone number (10-13 digits).",search:"Search your business… salon, pizza, gym…",none:"Business not found. Try another name — or tell us in the order form and it will be made."}
};
function dt(){ return DEMO_T.en; }
function el(tag, cls, text){
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
var demoGrid = document.getElementById("demoGrid");
var demoSearch = document.getElementById("demoSearch");
var demoNone = document.getElementById("demoNone");
var demoOverlay = document.getElementById("demoOverlay");
var demoContent = document.getElementById("demoContent");
var currentDemo = null;
var cart = {};
var DEMO_CAT = {};
[["food","restaurant pizza burger coffee bakery juice bbq chinese icecream mithai meat fruit grocery catering"],
 ["shops","pharmacy mobile electronics clothing shoes jewelry furniture bike flower gift toy book pet hardware watch optical sports stationery computer ecommerce printing"],
 ["health","clinic salon barber gym beauty dental vet"],
 ["services","car realestate hotel travel photography tailor laundry carwash repair plumber electrician interior wedding courier law portfolio news"],
 ["education","academy school driving language"]].forEach(function(pair){
  pair[1].split(" ").forEach(function(id){ DEMO_CAT[id] = pair[0]; });
});
var activeCat = "all";
var showAllDemos = false;

function renderDemoGrid(){
  var t = dt();
  demoSearch.setAttribute("placeholder", t.search);
  demoNone.textContent = t.none;
  while (demoGrid.firstChild) demoGrid.removeChild(demoGrid.firstChild);
  DEMOS.forEach(function(d){
    var card = el("button", "demo-card");
    card.type = "button";
    card.setAttribute("data-demo", d.id);
    card.setAttribute("data-search", (d.name + " " + rwBrand(d)[0] + " " + rwBrand(d)[1] + " " + d.kw).toLowerCase());
    card.setAttribute("data-cat", DEMO_CAT[d.id] || "services");
    card.setAttribute("aria-label", d.name + " — " + t.open);
    var top = el("div", "dc-top");
    top.style.background = d.color;
    top.setAttribute("data-word", d.name.split(" ")[0]);
    var gim = el("img"); gim.src = rwImgs(d)[1]; gim.alt = rwBrand(d)[0] + " — " + d.name + " demo website";
    gim.loading = "lazy"; gim.decoding = "async"; gim.width = 700; gim.height = 467;
    top.appendChild(gim);
    top.appendChild(el("div", "dc-big", rwBrand(d)[0]));
    top.appendChild(el("div", "dc-tag", rwBrand(d)[1] + " — " + d.tag));
    card.appendChild(top);
    var body = el("div", "dc-body");
    body.appendChild(el("span", "dc-live", "\u25cf " + d.name + " Demo"));
    body.appendChild(el("span", "dc-open", t.open));
    card.appendChild(body);
    card.addEventListener("click", function(){ openDemo(d.id); });
    demoGrid.appendChild(card);
  });
  filterDemos();
}
function filterDemos(){
  var q = demoSearch.value.trim().toLowerCase().slice(0, 40);
  var matches = [];
  demoGrid.querySelectorAll(".demo-card").forEach(function(card){
    var hit = (!q || card.getAttribute("data-search").indexOf(q) !== -1) &&
              (activeCat === "all" || card.getAttribute("data-cat") === activeCat);
    if (hit) matches.push(card); else card.style.display = "none";
  });
  var limit = (!q && activeCat === "all" && !showAllDemos) ? 18 : matches.length;
  matches.forEach(function(card, i){ card.style.display = i < limit ? "" : "none"; });
  demoNone.classList.toggle("show", matches.length === 0);
  var count = document.getElementById("demoCount");
  if (count) count.textContent = matches.length === 0 ? "" :
    "Showing " + Math.min(limit, matches.length) + " of " + matches.length + " demo websites — tap any demo to open it";
  var more = document.getElementById("demoMore");
  if (more){
    more.hidden = !(matches.length > limit);
    more.textContent = "Show All " + matches.length + " Demos";
  }
}
demoSearch.addEventListener("input", filterDemos);

function demoById(id){
  for (var i = 0; i < DEMOS.length; i++) if (DEMOS[i].id === id) return DEMOS[i];
  return DEMOS[0];
}
function openDemo(id){
  currentDemo = demoById(id);
  cart = {};
  var t = dt();
  document.getElementById("demoBack").textContent = t.back;
  document.getElementById("demoWant").textContent = t.want;
  document.getElementById("demoBarTitle").textContent = rwBrand(currentDemo)[0] + " (" + currentDemo.name + ") — " + t.demo;
  buildDemo();
  demoOverlay.hidden = false;
  demoOverlay.scrollTop = 0;
  document.body.style.overflow = "hidden";
}
function closeDemo(){
  demoOverlay.hidden = true;
  document.body.style.overflow = "";
  currentDemo = null;
}
document.getElementById("demoBack").addEventListener("click", closeDemo);
document.getElementById("demoWant").addEventListener("click", function(){
  var name = currentDemo ? currentDemo.name : "";
  closeDemo();
  var detail = document.getElementById("detail");
  if (name && detail.value.indexOf(name) === -1)
    detail.value = ("I want a website like the " + name + " demo. " + detail.value).slice(0, 500);
  document.getElementById("order").scrollIntoView({behavior:"smooth"});
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && !demoOverlay.hidden) closeDemo();
});

/* ===== REAL-WEBSITE DEMOS: every demo opens as a complete business
   website — own brand, theme, nav, hero, catalogue, cart/booking,
   about, hours and footer. Clearly labelled Demo. ===== */
var RW_IMG_PREFIX = "assets/img/demos/";
var RW_BRAND = {
restaurant:["Zaiqa Darbar","Desi Kitchen & Grill"],pizza:["Slice House","Wood-Fired Pizza Co."],burger:["Stack & Smash","Burger Joint"],coffee:["Kahwa Corner","Coffee & Bakery Cafe"],bakery:["The Cake Counter","Bakery & Patisserie"],juice:["Fresh Press","Juice & Shake Bar"],grocery:["Rozana Mart","Grocery & General Store"],pharmacy:["Sehat Pharmacy","Medicine & Care"],clinic:["Shifa Care Clinic","Doctors & Diagnostics"],salon:["Glow Studio","Salon & Spa"],barber:["The Sharp Chair","Barber Co."],gym:["Iron Pulse","Fitness Club"],academy:["Bright Minds Academy","Coaching & Courses"],school:["Little Scholars","School & College"],mobile:["Phone Point","Mobiles & Accessories"],electronics:["HomeTech","Electronics & Appliances"],clothing:["Libaas House","Fashion Store"],shoes:["Step Up","Shoes & Sneakers"],jewelry:["Noor Jewellers","Gold & Diamond"],furniture:["Ghar Sajao","Furniture & Living"],car:["DriveHub Motors","Car Showroom"],bike:["RideOn","Bikes & Accessories"],realestate:["Skyline Properties","Homes, Plots & Apartments"],hotel:["The Palm Court","Hotel & Suites"],travel:["Safarnama Travels","Tours, Tickets & Umrah"],photography:["Frame & Light","Photography Studio"],beauty:["Blush & Glow","Beauty & Skincare"],flower:["Phool Wala","Flowers & Decor"],gift:["Gift Galleria","Gifts for Every Occasion"],toy:["Khilona World","Toys & Kids Store"],book:["Kitab Ghar","Books & Stationery"],pet:["Paws & Claws","Pet Store"],hardware:["BuildMart","Hardware & Sanitary"],tailor:["Perfect Stitch","Tailors & Boutique"],laundry:["Dhobi Ghat Express","Laundry & Dry Clean"],carwash:["Shine Auto Spa","Car Wash & Detailing"],repair:["FixIt Workshop","Repair & Service Centre"],bbq:["Angara BBQ","Charcoal Grill House"],chinese:["Dragon Wok","Chinese Kitchen"],icecream:["Thanda Meetha","Ice Cream & Kulfi"],mithai:["Meethi Dukaan","Sweets & Mithai"],meat:["Fresh Cut","Meat & Poultry"],fruit:["Sabzi Mandi Online","Fruit & Vegetables"],watch:["Time Studio","Watches & Smartwatches"],optical:["ClearVision","Optical & Eye Care"],sports:["Khel Kud","Sports Store"],stationery:["Paper & Pen","Stationery & Office"],computer:["TechZone","Computers & Gaming"],plumber:["PipeFix","Plumbing Services"],electrician:["Bijli Wala","Electrical Services"],interior:["Studio Sajawat","Interior Design"],wedding:["Shaadi Sajao","Wedding Planners"],catering:["Dawat Caterers","Events & Catering"],driving:["SafeDrive","Driving School"],language:["SpeakUp Institute","Languages & IELTS"],dental:["Smile Dental","Dental Clinic"],vet:["PetCare Clinic","Veterinary Hospital"],portfolio:["Ayesha Khan","Designer & Developer"],news:["Shehar Times","City News, Updated Daily"],ecommerce:["ShopKart","Online Store"],law:["Haq & Associates","Advocates & Consultants"],courier:["TezRaftar Courier","Parcel & Cargo"],printing:["PrintWala","Printing Press"]};
function rwBrand(d){ return RW_BRAND[d.id] || [d.name, d.tag]; }
function rwImgs(d){ return [1, 2, 3].map(function(n){ return RW_IMG_PREFIX + d.id + "-" + n + ".jpg"; }); }
function rwHeroImg(d){ return rwImgs(d)[0]; }
function rwTheme(d){
  if (["gym","barber","car","bike","computer","portfolio","watch","photography"].indexOf(d.id) !== -1) return "dark";
  if (["salon","beauty","jewelry","flower","wedding","tailor"].indexOf(d.id) !== -1) return "beauty";
  if (["clinic","dental","pharmacy","vet","optical","laundry"].indexOf(d.id) !== -1) return "clean";
  if (["realestate","hotel","interior","furniture"].indexOf(d.id) !== -1) return "estate";
  if (["academy","school","language","driving"].indexOf(d.id) !== -1) return "edu";
  if (d.id === "news") return "news";
  if (DEMO_CAT[d.id] === "food") return "food";
  return "shop";
}
function rwShade(hex, amt){
  var n = parseInt(hex.slice(1), 16), r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
  r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
var RW_COPY = {
food:{menu:"Our Menu",menuSub:"Made fresh when you order. Dine in, take away, or get it delivered hot to your door.",cta:"Order Now",about:"Cooked fresh, served with love",feats:[["Hot & Fresh","Every order is prepared fresh, never reheated."],["Fast Delivery","Hot food at your door in 30-45 minutes."],["Clean Kitchen","Hygienic kitchen, quality ingredients daily."],["Family Deals","Big portions and deals for the whole family."]],desc:"A house favourite, made fresh to order with quality ingredients and our signature seasoning.",meta:["Serves 1-2","30-45 min"],hours:"Mon-Sun: 11 AM - 12 Midnight",addr:"Main Boulevard, Gulberg, Lahore"},
shops:{menu:"Shop Best Sellers",menuSub:"Genuine products, honest prices and cash on delivery across the city.",cta:"Shop Now",about:"Quality you can check before you pay",feats:[["100% Genuine","Original products with warranty where it applies."],["Cash on Delivery","Pay at your doorstep, no advance needed."],["Easy Exchange","7-day easy exchange on unused items."],["Best Prices","Market-beating prices, checked every week."]],desc:"Genuine quality, checked and packed with care. Order online and pay cash on delivery.",meta:["In Stock","COD Available"],hours:"Mon-Sat: 10 AM - 10 PM, Sun: 4 PM - 10 PM",addr:"Liberty Market, Gulberg, Lahore"},
health:{menu:"Services & Prices",menuSub:"Book your appointment online in one minute. No waiting in line.",cta:"Book Appointment",about:"Care you can trust, people you know",feats:[["Expert Team","Qualified, experienced and friendly specialists."],["Easy Booking","Pick your time online, we confirm by phone."],["Clean & Safe","Sterilised tools and a spotless environment."],["Honest Prices","Clear prices, no hidden charges, ever."]],desc:"Professional care by our experienced team, with honest advice and clear pricing.",meta:["By Appointment","Same-Day Slots"],hours:"Mon-Sat: 10 AM - 9 PM, Sun: Closed",addr:"Model Town Link Road, Lahore"},
services:{menu:"Our Services",menuSub:"Professional work, clear prices and a team that shows up on time.",cta:"Book a Service",about:"Done right, the first time",feats:[["On Time","We arrive when we say we will."],["Clear Prices","Quoted before work starts, no surprises."],["Experienced Team","Trained professionals, years of practice."],["Guaranteed Work","Every job backed by our service guarantee."]],desc:"Handled by our trained team with quality materials and a full service guarantee.",meta:["Free Quote","Guaranteed"],hours:"Mon-Sat: 9 AM - 9 PM, Sun: 10 AM - 6 PM",addr:"Main Market, DHA Phase 5, Lahore"},
education:{menu:"Courses & Admissions",menuSub:"Admissions open. Visit the campus or book a free counselling session.",cta:"Apply / Book Visit",about:"Small classes, big results",feats:[["Expert Teachers","Experienced faculty, proven results."],["Small Classes","Personal attention for every student."],["Regular Tests","Weekly tests and parent updates."],["Affordable Fees","Easy monthly instalments available."]],desc:"Structured syllabus, experienced teachers and regular testing until you succeed.",meta:["Admissions Open","Free Demo Class"],hours:"Mon-Sat: 8 AM - 8 PM",addr:"College Road, Township, Lahore"}};

var RW_DESCS = {
food:["{item} — our most-loved plate, made fresh to order with quality ingredients and signature seasoning.","{item}, prepared the traditional way and served hot. A regular favourite with our customers.","Fresh, generous and full of flavour — {item} is made in small batches through the day."],
shops:["{item} — genuine quality, checked and packed with care. Pay cash on delivery.","Original {item} at an honest price, with easy 7-day exchange if you change your mind.","{item} in ready stock. Order today and get it delivered to your doorstep."],
health:["{item} by our experienced team, with honest advice and a clear, fixed price.","Book {item} online and skip the waiting room — we confirm by phone in minutes.","{item} in a clean, comfortable setting. Your health, handled with care."],
services:["{item} handled by our trained team, quoted clearly before work begins.","Professional {item} with quality materials and our full service guarantee.","Book {item} today — we show up on time and finish the job properly."],
education:["{item} with experienced teachers, small classes and regular testing.","{item} — structured syllabus, personal attention and parent updates every month.","Join {item} and learn with a plan that actually gets results."]};
function rwCopy(d){ return RW_COPY[DEMO_CAT[d.id] || "services"] || RW_COPY.services; }
var rwCartCountEl = null, rwDrawer = null, rwToastEl = null, rwToastTimer = null;
function rwScrollTo(id){ var n = document.getElementById(id); if (n) demoOverlay.scrollTo({top: n.offsetTop - 70, behavior: "smooth"}); }
function rwToast(msg){
  if (!rwToastEl) return;
  rwToastEl.textContent = msg; rwToastEl.classList.add("show");
  clearTimeout(rwToastTimer);
  rwToastTimer = setTimeout(function(){ rwToastEl.classList.remove("show"); }, 2600);
}
function rwCartTotals(){
  var total = 0, count = 0;
  currentDemo.items.forEach(function(item, idx){ var q = cart[idx] || 0; count += q; total += q * item[1]; });
  return {total: total, count: count};
}
function rwSyncCartBadge(){
  if (!rwCartCountEl) return;
  var c = rwCartTotals().count;
  rwCartCountEl.textContent = String(c);
  rwCartCountEl.style.display = c ? "grid" : "none";
}

function buildDemo(){
  var d = currentDemo, t = dt(), brand = rwBrand(d), copy = rwCopy(d), theme = rwTheme(d);
  var isCart = d.type === "cart";
  while (demoContent.firstChild) demoContent.removeChild(demoContent.firstChild);
  var root = el("div", "rw"); root.setAttribute("data-theme", theme);
  root.style.setProperty("--brand", d.color);
  root.style.setProperty("--brand2", rwShade(d.color, theme === "dark" ? 46 : -38));
  root.style.setProperty("--soft", theme === "dark" ? "#16161b" : rwShade(d.color, 228));
  demoContent.appendChild(root);
  function W(parent, node){ parent.appendChild(node); return node; }
  function wrap(parent){ return W(parent, el("div", "rw-wrap")); }

  /* top strip */
  var top = W(root, el("div", "rw-top")); var topIn = wrap(top);
  W(topIn, el("span", null, copy.hours + "  ·  " + copy.addr));
  W(topIn, el("span", "rw-demo-badge", "Demo Website"));

  /* nav */
  var nav = W(root, el("div", "rw-nav")); var navIn = W(wrap(nav), el("div", "rw-nav-in"));
  var logo = W(navIn, el("button", "rw-logo")); logo.type = "button";
  W(logo, el("span", "rw-mark", brand[0].charAt(0)));
  var logoTx = W(logo, el("span", null, brand[0])); W(logoTx, el("small", null, brand[1]));
  logo.addEventListener("click", function(){ demoOverlay.scrollTo({top: 0, behavior: "smooth"}); });
  var links = W(navIn, el("div", "rw-links"));
  [["Home", "rwHero"], [isCart ? (DEMO_CAT[d.id] === "food" ? "Menu" : "Products") : "Services", "rwCatalogue"], ["About", "rwAbout"], ["Contact", "rwBook"]].forEach(function(pair){
    var b = W(links, el("button", null, pair[0])); b.type = "button";
    b.addEventListener("click", function(){ rwScrollTo(pair[1]); });
  });
  if (isCart){
    var cartBtn = W(navIn, el("button", "rw-cartbtn", "Cart")); cartBtn.type = "button";
    rwCartCountEl = W(cartBtn, el("span", "rw-count", "0"));
    cartBtn.addEventListener("click", function(){ openCartDrawer(); });
  } else {
    rwCartCountEl = null;
    var bookBtn = W(navIn, el("button", "rw-cartbtn", "Book Now")); bookBtn.type = "button";
    bookBtn.addEventListener("click", function(){ rwScrollTo("rwBook"); });
  }

  /* hero */
  var imgs = rwImgs(d);
  var hero = W(root, el("section", "rw-hero")); hero.id = "rwHero";
  var him = W(hero, el("img", "rw-hero-img")); him.src = imgs[0];
  him.alt = brand[0] + " — " + d.name; him.loading = "lazy"; him.decoding = "async";
  him.width = 1080; him.height = 697;
  var heroIn = W(wrap(hero), el("div", "rw-hero-in"));
  W(heroIn, el("span", "rw-eyebrow", brand[1]));
  W(heroIn, el("h2", null, d.tag));
  W(heroIn, el("p", null, "Welcome to " + brand[0] + " — " + d.tag.charAt(0).toLowerCase() + d.tag.slice(1) + ". Browse " + (isCart ? "our full range" : "our services") + " below, check clear prices, and " + (isCart ? "order in a few taps." : "book your slot online.")));
  var cta = W(heroIn, el("div", "rw-cta"));
  var cta1 = W(cta, el("button", "rw-btn", copy.cta)); cta1.type = "button";
  cta1.addEventListener("click", function(){ rwScrollTo(isCart ? "rwCatalogue" : "rwBook"); });
  var cta2 = W(cta, el("button", "rw-btn ghost", isCart ? "View " + (DEMO_CAT[d.id] === "food" ? "Menu" : "Products") : "See Prices")); cta2.type = "button";
  cta2.addEventListener("click", function(){ rwScrollTo("rwCatalogue"); });
  var stats = W(heroIn, el("div", "rw-hero-stats"));
  [["4.9 / 5", "Customer rating"], ["12,000+", "Happy customers"], ["Since 2016", "Serving the city"]].forEach(function(s){
    var box = W(stats, el("div")); W(box, el("b", null, s[0])); W(box, el("span", null, s[1]));
  });

  /* features */
  var feats = W(root, el("section", "rw-feats")); var featsIn = wrap(feats);
  copy.feats.forEach(function(f, i){
    var box = W(featsIn, el("div", "rw-feat"));
    W(box, el("span", "rw-fi", String(i + 1)));
    var tx = W(box, el("div")); W(tx, el("b", null, f[0])); W(tx, el("span", null, f[1]));
  });

  /* catalogue */
  var sec = W(root, el("section", "rw-sec")); sec.id = "rwCatalogue";
  var secIn = wrap(sec);
  var head = W(secIn, el("div", "rw-sec-head"));
  var headTx = W(head, el("div"));
  W(headTx, el("h3", null, copy.menu));
  W(headTx, el("p", null, copy.menuSub));
  var tabs = W(head, el("div", "rw-tabs"));
  var tabNames = ["All", "Popular", "Best Value"];
  var grid = W(secIn, el("div", "rw-grid"));
  function paintCards(mode){
    while (grid.firstChild) grid.removeChild(grid.firstChild);
    var items = d.items.map(function(item, idx){ return {item: item, idx: idx}; });
    if (mode === "Popular") items = items.slice(0, 3);
    if (mode === "Best Value") items = items.slice().sort(function(a, b){ return a.item[1] - b.item[1]; }).slice(0, 3);
    items.forEach(function(entry){
      var item = entry.item, idx = entry.idx;
      var card = W(grid, el("article", "rw-card"));
      var vis = W(card, el("div", "rw-card-vis"));
      vis.style.background = d.color;
      var im = W(vis, el("img")); im.src = imgs[[1, 2, 0][idx % 3]]; im.alt = item[0] + " at " + brand[0];
      im.loading = "lazy"; im.decoding = "async"; im.width = 700; im.height = 467;
      W(vis, el("span", "rw-rate", "★ " + (4.6 + ((idx * 7) % 4) / 10).toFixed(1)));
      W(vis, el("span", "rw-chip", idx === 0 ? "Best Seller" : (idx === 1 ? "Popular" : (DEMO_CAT[d.id] === "food" ? "Chef's Choice" : "Recommended"))));
      var body = W(card, el("div", "rw-card-body"));
      W(body, el("h4", null, item[0]));
      W(body, el("p", null, (RW_DESCS[DEMO_CAT[d.id] || "services"] || RW_DESCS.services)[idx % 3].replace("{item}", item[0])));
      var meta = W(body, el("div", "rw-card-meta"));
      copy.meta.forEach(function(m){ W(meta, el("span", null, m)); });
      var foot = W(body, el("div", "rw-card-foot"));
      var price = W(foot, el("div", "rw-price", rs(item[1])));
      W(price, el("small", null, isCart ? "Cash on delivery" : "Clear, fixed price"));
      if (isCart){
        var add = W(foot, el("button", "rw-add", "Add to Cart")); add.type = "button";
        add.addEventListener("click", function(){
          cart[idx] = (cart[idx] || 0) + 1;
          rwSyncCartBadge();
          add.textContent = "Added ✓"; add.classList.add("added");
          setTimeout(function(){ add.textContent = "Add to Cart"; add.classList.remove("added"); }, 1400);
          rwToast(item[0] + " added to cart — " + rs(rwCartTotals().total));
        });
      } else {
        var bk = W(foot, el("button", "rw-add", "Book")); bk.type = "button";
        bk.addEventListener("click", function(){
          var sel = document.getElementById("rwServiceSel");
          if (sel) sel.value = item[0];
          rwScrollTo("rwBook");
          rwToast(item[0] + " selected — complete your booking below");
        });
      }
    });
  }
  tabNames.forEach(function(name, i){
    var b = W(tabs, el("button", i === 0 ? "on" : null, name)); b.type = "button";
    b.addEventListener("click", function(){
      tabs.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); });
      b.classList.add("on"); paintCards(name);
    });
  });
  paintCards("All");

  /* about */
  var about = W(root, el("section", "rw-about")); about.id = "rwAbout";
  var aboutIn = W(wrap(about), el("div", "rw-about-in"));
  var aboutTx = W(aboutIn, el("div"));
  W(aboutTx, el("h3", null, copy.about));
  W(aboutTx, el("p", null, brand[0] + " started in 2016 with one simple promise: honest work, clear prices and customers who come back. Today thousands of families across the city trust us — and most of our new customers arrive through a friend's recommendation."));
  W(aboutTx, el("p", null, "Visit us at " + copy.addr + ", call us, or simply " + (isCart ? "order online" : "book online") + " — we confirm every " + (isCart ? "order" : "booking") + " by phone within minutes."));
  var checks = W(aboutTx, el("div", "rw-checks"));
  copy.feats.forEach(function(f){ W(checks, el("span", null, f[0])); });
  var aboutVis = W(aboutIn, el("div", "rw-about-vis"));
  var aim = W(aboutVis, el("img")); aim.src = imgs[2]; aim.alt = "Inside " + brand[0];
  aim.loading = "lazy"; aim.decoding = "async"; aim.width = 700; aim.height = 467;
  var quote = W(aboutVis, el("div", "rw-quote", "\u201CBest experience in the city. Fair prices, great service — we keep coming back.\u201D"));
  W(quote, el("span", null, "— A regular customer, Gulberg"));

  /* booking / contact */
  var book = W(root, el("section", "rw-book")); book.id = "rwBook";
  var bookBox = W(wrap(book), el("div", "rw-book-box"));
  var side = W(bookBox, el("div", "rw-book-side"));
  W(side, el("h3", null, isCart ? "Order by Phone or Visit Us" : "Book Your Visit"));
  W(side, el("p", null, isCart ? "Prefer to talk? Call us or drop by — we would love to see you." : "Fill the form and we will confirm your slot by phone within minutes. Walk-ins are welcome too."));
  [["Opening Hours", copy.hours], ["Visit Us", copy.addr], ["Call Us", "0300-1234567"]].forEach(function(pair){
    var info = W(side, el("div", "rw-info")); W(info, el("small", null, pair[0])); W(info, el("span", null, pair[1]));
  });
  var panel = W(bookBox, el("div", "rw-form")); panel.id = "demoPanel";
  if (isCart) renderContactForm(panel); else renderBooking(panel);

  /* footer */
  var foot = W(root, el("footer", "rw-foot"));
  var footIn = W(wrap(foot), el("div", "rw-foot-in"));
  var f1 = W(footIn, el("div"));
  var flogo = W(f1, el("div", "rw-logo"));
  W(flogo, el("span", "rw-mark", brand[0].charAt(0)));
  var flogoTx = W(flogo, el("span", null, brand[0])); W(flogoTx, el("small", null, brand[1]));
  W(f1, el("p", null, d.tag + ". " + copy.addr + "."));
  var f2 = W(footIn, el("div")); W(f2, el("h5", null, "Quick Links"));
  var ul2 = W(f2, el("ul"));
  [["Home", "rwHero"], [isCart ? "Products" : "Services", "rwCatalogue"], ["About Us", "rwAbout"], ["Contact", "rwBook"]].forEach(function(pair){
    var li = W(ul2, el("li")); var b = W(li, el("button", null, pair[0])); b.type = "button";
    b.addEventListener("click", function(){ rwScrollTo(pair[1]); });
  });
  var f3 = W(footIn, el("div")); W(f3, el("h5", null, isCart ? "Popular" : "Top Services"));
  var ul3 = W(f3, el("ul"));
  d.items.slice(0, 4).forEach(function(item){ W(ul3, el("li", null, item[0] + " — " + rs(item[1]))); });
  var f4 = W(footIn, el("div")); W(f4, el("h5", null, "Opening Hours"));
  W(f4, el("p", null, copy.hours));
  W(f4, el("p", null, "Call Us: 0300-1234567"));
  var bar = W(wrap(foot), el("div", "rw-foot-bar"));
  W(bar, el("span", null, "© 2026 " + brand[0] + ". All rights reserved."));
  W(bar, el("span", null, "Demo website by Webday — get this website for Rs 5,000"));

  /* cart drawer + toast (cart demos) */
  if (rwDrawer && rwDrawer.parentNode) rwDrawer.parentNode.removeChild(rwDrawer);
  if (rwToastEl && rwToastEl.parentNode) rwToastEl.parentNode.removeChild(rwToastEl);
  rwDrawer = null;
  rwToastEl = W(root, el("div", "rw-toast")); rwToastEl.setAttribute("role", "status");
  if (isCart){
    rwDrawer = W(root, el("div", "rw-drawer-wrap"));
    var scrim = W(rwDrawer, el("div", "rw-scrim"));
    scrim.addEventListener("click", closeCartDrawer);
    var drawer = W(rwDrawer, el("aside", "rw-drawer")); drawer.id = "rwDrawerPanel";
    drawer.setAttribute("aria-label", "Your cart");
  }
  rwSyncCartBadge();
}

var demoFieldSeq = 0;
function demoField(labelText, input){
  var f = el("div", "field");
  var id = "demo-field-" + (++demoFieldSeq);
  input.id = id;
  var lab = el("label", null, labelText);
  lab.setAttribute("for", id);
  f.appendChild(lab);
  f.appendChild(input);
  return f;
}
function namePhoneFields(panel, t){
  var nameIn = el("input"); nameIn.type = "text"; nameIn.maxLength = 60; nameIn.autocomplete = "name";
  var phoneIn = el("input"); phoneIn.type = "tel"; phoneIn.maxLength = 20; phoneIn.autocomplete = "tel"; phoneIn.inputMode = "tel";
  panel.appendChild(demoField(t.name, nameIn));
  panel.appendChild(demoField(t.phone, phoneIn));
  return {nameIn: nameIn, phoneIn: phoneIn};
}
function validNamePhone(f){
  var digits = f.phoneIn.value.replace(/\D/g, "");
  return f.nameIn.value.trim().length >= 3 && digits.length >= 10 && digits.length <= 13;
}
var rwKeep = {name: "", phone: "", addr: ""};
function closeCartDrawer(){ if (rwDrawer) rwDrawer.classList.remove("open"); }
function openCartDrawer(){ renderCart(); if (rwDrawer) rwDrawer.classList.add("open"); }
function rwDoneBox(title, text){
  var done = el("div", "rw-done");
  done.appendChild(el("div", "rw-tick", "✓"));
  done.appendChild(el("h4", null, title));
  done.appendChild(el("p", null, text));
  var want = el("button", "rw-btn brand", "I Want This Website — Rs 5,000");
  want.type = "button";
  want.addEventListener("click", function(){ document.getElementById("demoWant").click(); });
  done.appendChild(want);
  return done;
}
function renderCart(){
  var d = currentDemo, brand = rwBrand(d);
  var drawer = document.getElementById("rwDrawerPanel");
  if (!drawer) return;
  var oldN = drawer.querySelector("[data-rwname]"), oldP = drawer.querySelector("[data-rwphone]"), oldA = drawer.querySelector("[data-rwaddr]");
  if (oldN) rwKeep.name = oldN.value;
  if (oldP) rwKeep.phone = oldP.value;
  if (oldA) rwKeep.addr = oldA.value;
  while (drawer.firstChild) drawer.removeChild(drawer.firstChild);
  var head = el("div", "rw-drawer-head");
  head.appendChild(el("h4", null, "Your Cart — " + brand[0]));
  var x = el("button", "rw-x", "✕"); x.type = "button"; x.setAttribute("aria-label", "Close cart");
  x.addEventListener("click", closeCartDrawer);
  head.appendChild(x);
  drawer.appendChild(head);
  var body = el("div", "rw-drawer-body");
  drawer.appendChild(body);
  var totals = rwCartTotals();
  if (!totals.count){
    body.appendChild(el("p", "rw-empty", "Your cart is empty.\nAdd something you like from the menu above."));
  }
  d.items.forEach(function(item, idx){
    var qty = cart[idx] || 0;
    if (!qty) return;
    var row = el("div", "rw-crow");
    var vis = el("span", "rw-cvis");
    var cim = el("img"); cim.src = rwImgs(d)[[1, 2, 0][idx % 3]]; cim.alt = item[0];
    cim.loading = "lazy"; cim.decoding = "async";
    vis.appendChild(cim);
    row.appendChild(vis);
    var tx = el("div");
    tx.appendChild(el("div", "rw-cname", item[0]));
    tx.appendChild(el("div", "rw-cprice", rs(item[1]) + " × " + qty + " = " + rs(item[1] * qty)));
    row.appendChild(tx);
    var qc = el("span", "rw-qty");
    var minus = el("button", null, "−"); minus.type = "button"; minus.setAttribute("aria-label", "Remove one " + item[0]);
    minus.addEventListener("click", function(){ cart[idx]--; if (cart[idx] <= 0) delete cart[idx]; rwSyncCartBadge(); renderCart(); });
    var plus = el("button", null, "+"); plus.type = "button"; plus.setAttribute("aria-label", "Add one " + item[0]);
    plus.addEventListener("click", function(){ cart[idx]++; rwSyncCartBadge(); renderCart(); });
    qc.appendChild(minus); qc.appendChild(el("b", null, String(qty))); qc.appendChild(plus);
    row.appendChild(qc);
    body.appendChild(row);
  });
  var delivery = totals.total >= 1000 || totals.total === 0 ? 0 : 150;
  var foot = el("div", "rw-drawer-foot");
  drawer.appendChild(foot);
  function line(label, val, cls){
    var l = el("div", "rw-line" + (cls ? " " + cls : ""));
    l.appendChild(el("span", null, label)); l.appendChild(el("span", null, val));
    foot.appendChild(l);
  }
  line("Subtotal", rs(totals.total));
  line("Delivery", delivery === 0 ? "FREE" : rs(delivery));
  line("Total (Cash on Delivery)", rs(totals.total + delivery), "total");
  var form = el("div", "rw-form"); form.style.padding = "16px 0 0";
  foot.appendChild(form);
  var f = namePhoneFields(form, dt());
  f.nameIn.setAttribute("data-rwname", "1"); f.phoneIn.setAttribute("data-rwphone", "1");
  f.nameIn.value = rwKeep.name; f.phoneIn.value = rwKeep.phone;
  f.nameIn.placeholder = "e.g. Ahmed Raza"; f.phoneIn.placeholder = "03XX-XXXXXXX";
  var addrIn = el("input"); addrIn.type = "text"; addrIn.maxLength = 120; addrIn.autocomplete = "street-address";
  addrIn.setAttribute("data-rwaddr", "1"); addrIn.value = rwKeep.addr;
  addrIn.placeholder = "House, street, area, city";
  form.appendChild(demoField("Delivery Address", addrIn));
  var err = el("p", "rw-err", "Please add items and fill your name, phone number and address.");
  form.appendChild(err);
  var btn = el("button", "rw-btn brand", "Place Order (Demo) — " + rs(totals.total + delivery));
  btn.type = "button";
  btn.addEventListener("click", function(){
    if (!totals.count || !validNamePhone(f) || addrIn.value.trim().length < 8){ err.classList.add("show"); return; }
    var orderNo = "ORD-" + Math.floor(1000 + Math.random() * 9000);
    while (drawer.firstChild) drawer.removeChild(drawer.firstChild);
    var h2 = el("div", "rw-drawer-head");
    h2.appendChild(el("h4", null, "Order Confirmed"));
    var x2 = el("button", "rw-x", "✕"); x2.type = "button"; x2.setAttribute("aria-label", "Close");
    x2.addEventListener("click", closeCartDrawer);
    h2.appendChild(x2); drawer.appendChild(h2);
    var b2 = el("div", "rw-drawer-body");
    b2.appendChild(rwDoneBox("Thank you, " + f.nameIn.value.trim().split(" ")[0] + "!",
      "Demo order " + orderNo + " received — total " + rs(totals.total + delivery) + ", cash on delivery. On the real website this order reaches the shop with your name and phone number."));
    drawer.appendChild(b2);
    cart = {}; rwKeep = {name: "", phone: "", addr: ""}; rwSyncCartBadge();
  });
  form.appendChild(btn);
}
function renderContactForm(panel){
  var brand = rwBrand(currentDemo);
  while (panel.firstChild) panel.removeChild(panel.firstChild);
  panel.appendChild(el("h4", null, "Send Us a Message"));
  var f = namePhoneFields(panel, dt());
  f.nameIn.placeholder = "Your full name"; f.phoneIn.placeholder = "03XX-XXXXXXX";
  var msg = el("textarea"); msg.rows = 3; msg.maxLength = 300;
  msg.placeholder = "Ask about prices, delivery, bulk orders...";
  panel.appendChild(demoField("Your Message", msg));
  var err = el("p", "rw-err", "Please write your name, phone number and a short message.");
  panel.appendChild(err);
  var btn = el("button", "rw-btn brand", "Send Message (Demo)");
  btn.type = "button";
  btn.addEventListener("click", function(){
    if (!validNamePhone(f) || msg.value.trim().length < 4){ err.classList.add("show"); return; }
    while (panel.firstChild) panel.removeChild(panel.firstChild);
    panel.appendChild(rwDoneBox("Message Sent!",
      "Thank you — " + brand[0] + " will contact you shortly. On the real website this message reaches the owner with your details."));
  });
  panel.appendChild(btn);
}
function renderBooking(panel){
  var d = currentDemo, brand = rwBrand(d);
  panel = panel || document.getElementById("demoPanel");
  if (!panel) return;
  while (panel.firstChild) panel.removeChild(panel.firstChild);
  var isEdu = DEMO_CAT[d.id] === "education";
  panel.appendChild(el("h4", null, isEdu ? "Book a Free Counselling Session" : "Book an Appointment"));
  var f = namePhoneFields(panel, dt());
  f.nameIn.placeholder = "Your full name"; f.phoneIn.placeholder = "03XX-XXXXXXX";
  var sel = el("select"); sel.id = "rwServiceSel";
  d.items.forEach(function(item){
    var o = el("option", null, item[0] + " — " + rs(item[1]));
    o.value = item[0];
    sel.appendChild(o);
  });
  panel.appendChild(demoField(isEdu ? "Choose Course / Class" : "Choose Service", sel));
  sel.id = "rwServiceSel";
  var row2 = el("div", "rw-form-2");
  panel.appendChild(row2);
  var dateIn = el("input"); dateIn.type = "date";
  dateIn.min = new Date().toISOString().slice(0, 10);
  row2.appendChild(demoField("Choose Date", dateIn));
  var timeSel = el("select");
  ["10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM", "7:00 PM"].forEach(function(tm){
    var o = el("option", null, tm); o.value = tm; timeSel.appendChild(o);
  });
  row2.appendChild(demoField("Choose Time", timeSel));
  var note = el("textarea"); note.rows = 2; note.maxLength = 200;
  note.placeholder = "Anything we should know? (optional)";
  panel.appendChild(demoField("Note (Optional)", note));
  var err = el("p", "rw-err", "Please fill your name, phone number and choose a date.");
  panel.appendChild(err);
  var btn = el("button", "rw-btn brand", isEdu ? "Book Free Session (Demo)" : "Confirm Booking (Demo)");
  btn.type = "button";
  btn.addEventListener("click", function(){
    if (!validNamePhone(f) || !dateIn.value){ err.classList.add("show"); return; }
    var when = dateIn.value + " at " + timeSel.value;
    while (panel.firstChild) panel.removeChild(panel.firstChild);
    panel.appendChild(rwDoneBox("Booking Confirmed!",
      sel.value + " at " + brand[0] + " — " + when + ". We will confirm by phone shortly. On the real website this booking reaches the owner with your details."));
    panel.scrollIntoView({behavior: "smooth", block: "center"});
  });
  panel.appendChild(btn);
}

renderDemoGrid();
