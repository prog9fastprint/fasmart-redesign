(function () {
  const scriptUrl = document.currentScript?.src || window.location.href;
  const dictionaryCache = {en:{
  "navBusiness": "Our Business",
  "navWhy": "Why Fasmart",
  "navContact": "Contact",
  "navImport": "Import",
  "navExport": "Export",
  "navMenu": "Menu",
  "navImportServices": "Import Services",
  "navShipping": "Air & Sea Shipping",
  "navImportQuote": "Request an Import Quote",
  "navExportServices": "Export Service",
  "navBuyers": "International Buyers",
  "navExportInquiry": "Send an Export Inquiry",
  "navTouch": "Contact Us",
  "mainNav": "Main navigation",
  "languageSelector": "Language",
  "heroHeadingLead": "End-to-End Sourcing,",
  "heroHeadingTail": "Import & Export Solutions",
  "heroQuote": "Get a Quote",
  "heroIntro": "With 20 years of experience in import operations and warehouse support across China and Indonesia, Fasmart is your trusted partner for global trade and product sourcing",
  "heroPhoto": "Container ship moored at a lit cargo terminal at night",
  "inquiryLabel": "Request a quote or send an inquiry",
  "tradeService": "Trade service",
  "importChina": "Import from China",
  "exportIndonesia": "Export from Indonesia",
  "importQuestion": "What would you like to import?",
  "importPlaceholder": "Product name or link",
  "exportQuestion": "What are you looking to source from Indonesia?",
  "exportPlaceholder": "Product and quantity",
  "importCapabilities": "Fasmart import capabilities",
  "networkHeading": "China–Indonesia Network",
  "networkCopy": "A warehouse in Guangzhou, China, and branches in six Indonesian cities.",
  "experienceHeading": "Import Experience",
  "experienceCopy": "Fasmart draws on about 20 years of import operations at Fastprint Group.",
  "sourcingHeading": "Sourcing to Delivery",
  "sourcingCopy": "We source products, inspect them in China and Indonesia, then arrange delivery.",
  "businessHeading": "Built for China Imports and Indonesian Exports.",
  "businessIntro": "Select a trade channel to explore Fasmart operations.",
  "businessLines": "BUSINESS LINES",
  "brandImport": "FASMART IMPORT",
  "brandExport": "FASMART EXPORT",
  "fasmartImport": "Fasmart Import",
  "fasmartExport": "Fasmart Export",
  "businessImportIntro": "AI-assisted sourcing, two-stage QC, and air or sea freight from China to Indonesia.",
  "businessExportIntro": "Connecting Indonesian commodities and products to China and international markets.",
  "importHeading": "Import made easy. We handle it all.",
  "importCopy": "Send us a product photo, name, or link. We find the right seller, send you a quote, buy the goods, check them, and coordinate delivery until they reach your door.",
  "importSourcing": "Supplier sourcing",
  "importQC": "Two-stage quality checks",
  "importFreight": "Sea or air freight",
  "importWarranty": "Warranty claim support",
  "importExplore": "Explore Fasmart Import →",
  "importRequest": "Submit a Request",
  "freightNote": "Shipping estimates count from arrival at our Guangzhou warehouse. Service subject to terms.",
  "importPhoto": "Real photo: Guangzhou warehouse / QC",
  "byAir": "BY AIR",
  "airDays": "8–14 days",
  "bySea": "BY SEA",
  "seaDays": "30–40 days",
  "exportHeading": "Local Products, Global Opportunities.",
  "exportCopy": "Your sourcing and export partner in Indonesia. We help international buyers source quality Indonesian products and coordinate every step, from supplier to shipment.",
  "exportSourcing": "Product sourcing in Indonesia",
  "exportSupplier": "Supplier coordination",
  "exportQC": "Quality management to spec",
  "exportCoordination": "Export coordination",
  "exportExplore": "Explore Fasmart Export →",
  "exportQuotation": "Request a Quotation",
  "exportPhoto": "Real photo: Indonesian export shipment",
  "exportAudience": "WHO WE WORK WITH",
  "buyerImporters": "Importers",
  "buyerDistributors": "Distributors",
  "buyerWholesalers": "Wholesalers",
  "buyerIndustry": "Industrial buyers",
  "buyerTrade": "Trading companies",
  "whyHeading": "We've done it ourselves for 20 years.",
  "whyIntro": "Fastprint Group has imported its own goods from China for about two decades. The warehouse, branches, and quality checks you use at Fasmart are the same ones we rely on every day.",
  "whyEndToEnd": "End-to-End Service",
  "whyEndToEndCopy": "From finding the product to final delivery, one team handles every step.",
  "whySourcing": "Smart Sourcing",
  "whySourcingCopy": "We compare quality sellers to get you competitive prices.",
  "whyQC": "Two-Stage Quality Check",
  "whyQCCopy": "Goods are checked at our China warehouse and again in Indonesia.",
  "whyRequests": "Flexible Requests",
  "whyRequestsCopy": "Custom imports for a wide range of products, subject to terms.",
  "whyNetwork": "Our Own Network",
  "whyNetworkCopy": "A warehouse in Guangzhou and branches across six Indonesian cities.",
  "whySupport": "Responsive Support",
  "whySupportCopy": "Clear updates and real people to talk to, from request to delivery.",
  "whyTermsHeading": "Clear about what we promise, and what we don't.",
  "whyTerms": "No \"lowest price\" claims · Warranty follows seller terms · Estimates, not guarantees",
  "contactUs": "Contact Us",
  "contactHeading": "Let's talk about your trade.",
  "contactIntro": "Free consultation. We'll route your message to the right team.",
  "quickRequest": "QUICK REQUEST",
  "quickHeading": "In a hurry? Leave your number.",
  "quickCopy": "We'll reach out on WhatsApp within business hours.",
  "quickDone": "✓ Thanks! Our team will contact you shortly.",
  "whatsappNumber": "WhatsApp number",
  "callBack": "Call Me Back",
  "email": "Email",
  "sendHeading": "Send us a message",
  "interest": "I'm interested in",
  "hologram": "Custom Hologram",
  "fullName": "Full name",
  "yourName": "Your name",
  "company": "Company",
  "companyName": "Company name",
  "optional": "(optional)",
  "whatsappPhone": "WhatsApp / phone",
  "message": "Message",
  "needImport": "Tell us what you want to import, or paste the product link",
  "needHologram": "Size, quantity, and your logo or design",
  "needExport": "Product, specification, quantity, and destination port",
  "sendMessage": "Send Message",
  "whatsappChat": "Chat on WhatsApp",
  "privacyLead": "By sending, you agree to our",
  "privacy": "Privacy Policy",
  "footerTagline": "Connecting Global Markets.",
  "footerAbout": "A Fastprint Group business unit for international trade.",
  "terms": "Terms of Service",
  "footerNetwork": "Network",
  "footerCountryChina": "China",
  "footerCountryIndonesia": "Indonesia",
  "footerGuangzhou": "Guangzhou",
  "footerCitiesOne": "Surabaya · Jakarta · Bandung",
  "footerCitiesTwo": "Bekasi · Makassar · Medan",
  "copyright": "© 2026 Fasmart · Part of Fastprint Group",
  "pageTitle": "Fasmart | Import from China & Export from Indonesia",
  "pageDescription": "Fasmart is an Indonesian import and export company. We help you import from China and export from Indonesia, end to end, with a warehouse in Guangzhou and branches in six Indonesian cities.",
  "importProcess": "How Import Works",
  "importStep1": "Share your requirements",
  "importStep1Copy": "Send the product name, photo, specifications, or link.",
  "importStep2": "Sourcing & quotation",
  "importStep2Copy": "We compare suppliers and prepare a quote based on your requirements.",
  "importStep3": "Approve, choose shipping & purchase",
  "importStep3Copy": "Once you approve the quote, choose sea LCL or air freight. We then arrange the purchase.",
  "importStep4": "Quality check in China",
  "importStep4Copy": "We check the goods when they arrive at our Guangzhou warehouse.",
  "importStep5": "Ship from Guangzhou",
  "importStep5Copy": "After the warehouse check, we ship the goods using the method you selected.",
  "importStep6": "Quality check in Indonesia",
  "importStep6Copy": "We check the goods again according to your service terms.",
  "importStep7": "Delivery",
  "importStep7Copy": "We forward the goods to your delivery address.",
  "importShowcase": "Product Showcase",
  "catalogIntro": "Browse past imports, planned arrivals, and custom orders. Confirm availability with our team.",
  "catalogSearch": "Search products",
  "catalogCategory": "Category",
  "catalogAllCategories": "All categories",
  "catalogStatus": "Status",
  "catalogAllStatuses": "All statuses",
  "catalogProduct": "Product",
  "catalogAction": "Inquiry",
  "catalogAsk": "Ask about this product",
  "catalogEmpty": "No products match these filters.",
  "catalogCustomAsk": "Request a Custom Import",
  "catElectronics": "Electronics",
  "catLifestyle": "Lifestyle",
  "catMachinery": "Machinery & Equipment",
  "catFB": "Food & Beverage Equipment",
  "catAutomotive": "Automotive",
  "catCustom": "Custom",
  "statusImported": "Previously Imported",
  "statusStock": "Confirm Stock",
  "statusIncoming": "Planned Arrival",
  "statusCustom": "Custom Order",
  "productSpeaker": "KEF LSX-II Speaker",
  "productIMac": "iMac 5K Monitor Conversion",
  "productMagazine": "Vogue F4 Magazine + Photocard",
  "productMojo": "Mojo Carrot Plush + Bag",
  "productScaleSmall": "Shinko Gold Scale 2000 g / 0.01 g",
  "productScaleLarge": "Shinko Gold Scale 3000 g / 0.01 g",
  "productSealer": "Deli Vacuum Sealer",
  "productGrill": "1.6 m Cart + 1.4 m Steel BBQ Grill",
  "productOilMachine": "45 L Oil Filtration Machine",
  "productOilPaper": "Oil Filter Paper",
  "productSteering": "Power Steering for 2011 Honda CR-V",
  "productTire": "Bridgestone Tire 245/50R20 102V",
  "holoDetail": "Custom hologram seals for product authentication. Share a design or reference, the size, quantity, and how you plan to use the seal.",
  "holoQuoteCopy": "Your quote confirms materials, hologram effects, minimum order quantities, design fees, and production estimates.",
  "holoRequest": "Request Custom Holograms",
  "importFaq": "Import FAQ",
  "faq1": "Can I import any product?",
  "faq1Copy": "Eligibility depends on the product, applicable regulations, and service terms. We check before providing a quote.",
  "faq2": "Do I need a product link?",
  "faq2Copy": "A name, photo, or specifications are enough to get started. A link can speed up the search.",
  "faq3": "How do I get an import quote?",
  "faq3Copy": "Share your requirements and quantity. We prepare a quote after confirming the product details.",
  "faq4": "How long does shipping take?",
  "faq4Copy": "Air freight is estimated at 8–14 days and sea freight at 30–40 days. The quote confirms when the estimate starts.",
  "faq5": "What if there is an issue with my order?",
  "faq5Copy": "We can help coordinate warranty requests with the seller. Coverage follows the seller’s terms.",
  "exportCapabilities": "Export Capabilities",
  "exportDevelopment": "Export development · 2027",
  "exportDevelopmentCopy": "Our export services are being developed for international buyers. Capabilities depend on supplier validation, operational readiness, and applicable requirements.",
  "exportSourceCopy": "Identify Indonesian products and suitable local suppliers.",
  "exportSupplierCopy": "Coordinate buyer requirements with local supply partners.",
  "exportQualityCopy": "Align product specifications and quality checks.",
  "exportShipmentCopy": "Coordinate the documentation and shipment requirements.",
  "exportPortfolio": "Indonesian Product Portfolio",
  "exportPortfolioCopy": "We’re developing a portfolio of Indonesian products for international buyers. Pumice stone is our first pilot product.",
  "pumice": "Indonesian Pumice Stone",
  "pumicePilot": "Pilot product · Natural minerals",
  "pumiceIntro": "Fasmart is developing pumice sourcing and export capabilities for international buyers. Share your intended use so we can review your requirements with suppliers.",
  "pumiceToConfirm": "Grade, specifications, samples, minimum order, supply capacity, packaging, and shipment terms are confirmed with suppliers for each inquiry.",
  "pumiceRFQ": "Ask About Pumice Stone",
  "pumiceBuyerInfo": "Include the grade, size, quantity, packaging needs, and destination port in your inquiry.",
  "referencePhoto": "Reference photo",
  "pumiceAlt": "A close-up of porous pumice stones for reference",
  "productCasio": "Casio FX-CG50 Graphing Calculator",
  "productStarBag": "Star Bag",
  "productSoundpeats": "TWS SoundPEATS Air6 HS Black",
  "navHome": "Home",
  "toggleImportMenu": "Import submenu",
  "toggleExportMenu": "Export submenu",
  "breadcrumbLabel": "Breadcrumb",
  "homeImportCta": "Explore Import",
  "homeExportCta": "Explore Export",
  "detailImportTitle": "Import from China to Indonesia by Sea or Air | Fasmart",
  "detailExportTitle": "Fasmart Export | Indonesian Products for Global Markets",
  "detailImportDescription": "Import from China to Indonesia with Fasmart. Get supplier sourcing, quality checks in Guangzhou and Indonesia, sea LCL (30–40 days), or air freight (8–14 days).",
  "detailExportDescription": "Explore Fasmart’s Indonesian export capabilities, product portfolio, and quotation process for international buyers.",
  "detailExportIntro": "Fasmart is developing sourcing and export services in Indonesia for international buyers. Explore our product portfolio or share what you need.",
  "importService": "Import Service",
  "importPortfolio": "Import Portfolio",
  "seaLcl": "SEA FREIGHT · LCL",
  "importContact": "Contact Us for Imports",
  "importContactCopy": "Tell us what you want to import. Share a product link, quantity, and destination so we can review your request.",
  "portfolioTitle": "Products We’ve Imported",
  "portfolioIntro": "See examples of products sourced and imported through Fasmart, from electronics to equipment for businesses.",
  "portfolioBrowse": "Browse Products",
  "portfolioCatalog": "Import Catalog",
  "portfolioImagePlaceholder": "Photo soon",
  "portfolioResults": "products shown",
  "portfolioHologramAlt": "Roll of custom hologram seals",
  "portfolioImacAlt": "Front view of an iMac",
  "portfolioAll": "All Products (16)",
  "portfolioCustom": "Custom",
  "portfolioElectronics": "Electronic & Gadget",
  "portfolioBusiness": "Business Equipment",
  "portfolioLifestyle": "Lifestyle & Hobby",
  "portfolioAutomotive": "Automotive",
  "portfolioVia": "Imported through Fasmart",
  "portfolioSimilar": "Request a Similar Product",
  "portfolioFeatured": "Featured Products and Projects",
  "portfolioBest": "Best Seller",
  "portfolioLatest": "Latest Development",
  "portfolioIMacCopy": "We sourced components to convert an older iMac into a 5K monitor.",
  "portfolioImacInquiry": "Ask About the iMac Project",
  "portfolioContactHeading": "Request a Similar Import",
  "portfolioDraft": "Open Email Draft",
  "portfolioSubject": "Fasmart import inquiry",
  "portfolioSeeServices": "View Import Service",
  "productDesc1": "A precision graphing calculator for academic and professional use.",
  "productDesc2": "A compact wireless hi-fi speaker system.",
  "productDesc3": "Black wireless earbuds for everyday listening.",
  "productDesc4": "Conversion components for turning an older iMac into a 5K monitor.",
  "productDesc5": "A precision gold scale with 2,000 g capacity and 0.01 g resolution.",
  "productDesc6": "A precision gold scale with 3,000 g capacity and 0.01 g resolution.",
  "productDesc7": "A collectible Vogue F4 magazine and matching photocard.",
  "productDesc8": "2 units in stock (purple and white). Confirm availability with our team.",
  "productDesc9": "A Mojo Carrot plush with its companion bag.",
  "productDesc10": "A vacuum sealer for preparing and storing packaged products.",
  "productDesc11": "A cart paired with a steel barbecue grill for food businesses.",
  "productDesc12": "A 45-liter oil filtration machine for commercial kitchen operations.",
  "productDesc13": "Replacement filter paper for commercial oil filtration machines.",
  "productDesc14": "A replacement power steering unit for the 2011 Honda CR-V.",
  "productDesc15": "A Bridgestone automotive tire in size 245/50R20 102V.",
  "serviceHeroLead": "Import from China",
  "serviceHeroCopy": "Fasmart handles the language barrier and manages everything from supplier communication to delivery.",
  "serviceHeroTail": "to Indonesia",
  "serviceShipping": "Shipping Options",
  "serviceShippingCopy": "Choose sea or air freight based on your shipment size and delivery needs.",
  "serviceSea": "Sea Freight · LCL",
  "serviceAir": "Air Freight",
  "serviceSeaCopy": "Less than Container Load (LCL) lets you ship goods without booking a full container.",
  "serviceSeaOne": "Suitable for small to medium shipments",
  "serviceSeaTwo": "Your goods share container space with other shipments",
  "serviceAirCopy": "Air freight is suitable for smaller, lighter, or time-sensitive orders.",
  "serviceAirOne": "Shorter transit time than sea freight",
  "serviceAirTwo": "Pricing depends on the shipment’s weight and dimensions",
  "serviceFreightNote": "Estimates start when goods arrive at our Guangzhou warehouse. We confirm the estimate in your quote.",
  "serviceContactHeading": "Plan your import with Fasmart.",
  "serviceQuickTitle": "Start with your WhatsApp number.",
  "serviceQuickCopy": "Open an email draft with your number so our team knows how to contact you.",
  "serviceViewPortfolio": "View Import Portfolio",
  "serviceContactSubject": "China to Indonesia import quote",
  "serviceCallbackSubject": "Fasmart import consultation",
  "serviceSendEmail": "Continue by email",
  "serviceSendWhatsApp": "Continue via WhatsApp",
  "serviceSendHelp": "Review and send your message in your email app or WhatsApp.",
  "importPhasePrepare": "Preparation",
  "importPhaseGuangzhou": "Guangzhou, China",
  "importPhaseIndonesia": "Indonesia",
  "heroRouteDelivery": "Delivery to your address",
  "serviceBenefits": "What Fasmart handles",
  "benefitSourcingCopy": "Compare suppliers before you buy.",
  "benefitQCCopy": "Goods are checked in Guangzhou and Indonesia.",
  "benefitFreightCopy": "Choose sea LCL or air when you approve the quote.",
  "benefitWarrantyCopy": "Get help coordinating a claim with the seller.",
  "homeHighlightsLabel": "Fasmart sourcing and trade services",
  "homeSourcingTitle": "AI-Powered China Sourcing",
  "homeSourcingCopyLead": "Smart price and supplier screening backed by our local ",
  "homeSourcingCopyTerm": "purchasing",
  "homeSourcingCopyTail": " team in China.",
  "homeExportTitle": "Cross-Border Export Support",
  "homeExportCopy": "Dedicated export channels bringing Indonesian commodities and goods into China and global markets.",
  "homeTransitTitle": "Dual QC & Flexible Transit",
  "homeTransitCopyLead": "Inspected at origin and destination, shipped via air (8–14 days) or sea (30–40 days) with ",
  "homeTransitCopyTerm": "custom",
  "homeTransitCopyTail": " order support.",
  "whyPartner": "Proven Trade Partner",
  "whyHeadingLead": "±20 Years Running China Imports",
  "whyHeadingTail": "at Fastprint Group.",
  "whyIntroLead": "Built on proven import operations for ",
  "whyIntroMiddle": ", ",
  "whyIntroTail": " serves as a trusted import partner while expanding Indonesian commodity exports.",
  "whyPillarsEyebrow": "CORE SERVICE",
  "whyPillars": "Fasmart Service Pillars",
  "whyPillarNetwork": "Cross-City Warehouse & Branch Network",
  "whyPillarNetworkCopy": "Connected across a Guangzhou hub and 6 Indonesia branches (Surabaya, Jakarta, Bandung, Bekasi, Makassar, Medan) for smooth global distribution.",
  "whyPillarSourcing": "Smart Sourcing & Market Matching",
  "whyPillarSourcingCopy": "Combining AI technology with Fasmart's field network to match the right suppliers and buyers.",
  "whyPillarQC": "Dual-Stage Quality Control (Dual QC)",
  "whyPillarQCCopy": "Origin inspection plus arrival re-checks to minimize specification mismatches.",
  "whyPillarExecution": "End-to-End Execution & Responsive CS",
  "whyPillarExecutionCopy": "Handles sourcing, paperwork, and door-to-door delivery with easy-to-follow status updates.",
  "partnerStories": "BUSINESS PARTNER STORIES",
  "partnerHeadingLead": "Real Trust",
  "partnerHeadingTail": "in Every Cross-Border Shipment",
  "partnerIntro": "Experienced firsthand by business owners, distributors, and exporters who grow with Fasmart.",
  "partnerSourcingQuote": "Sourcing goods from Guangzhou is much more organized now. Fasmart’s two-stage quality checks help us receive stock that better matches our specifications.",
  "partnerSourcingRole": "Electronics business owner",
  "partnerExportQuote": "Our commodity shipments to China received full support, from preparing documents through customs clearance. The workflow is clear and measurable.",
  "partnerExportRole": "Commodity exporter",
  "partnerSupportQuote": "Fasmart’s customer service team responds quickly to every question. Shipment status is always visible from the Guangzhou warehouse to the destination.",
  "partnerSupportRole": "Logistics manager",
  "testimonialNavigation": "Testimonial navigation",
  "testimonialNext": "Next testimonial",
  "partnerSupplierChoiceQuote": "We received several supplier options with clear specifications and prices. That made it easier to decide which one to order from.",
  "partnerSupplierChoiceRole": "Purchasing lead",
  "partnerPrinterPartsQuote": "The team double-checked the part number and dimensions before ordering our printer spares. It helped us avoid ordering the wrong component.",
  "partnerPrinterPartsRole": "Printing supplies distributor",
  "partnerSeaFreightQuote": "We needed only a small shipment. The team explained how sea LCL would work, so we could plan without booking a full container.",
  "partnerSeaFreightRole": "Home goods retailer",
  "partnerAirFreightQuote": "When we needed to replenish stock quickly, the team explained the air freight estimate. We could plan around it before confirming the order.",
  "partnerAirFreightRole": "Online store owner",
  "partnerSampleCheckQuote": "We shared photos and measurements from our sample. The team used those details when checking the product with the supplier.",
  "partnerSampleCheckRole": "Hardware shop owner",
  "partnerWarrantyFollowUpQuote": "When we had a question about a component, the team helped relay it to the seller and explained the warranty process.",
  "partnerWarrantyFollowUpRole": "Workshop owner",
  "partnerBuyerRequirementsQuote": "Before preparing the export quotation, the team asked about the destination and how the buyer would use the product. That helped us align the specifications.",
  "partnerBuyerRequirementsRole": "Indonesian supplier",
  "footerFollow": "Follow Fasmart",
  "footerFollowCopy": "Updates on Fasmart services and recent projects.",
  "quickNextTitle": "WHAT HAPPENS NEXT",
  "quickNextReply": "Reply in 15–30 mins during business hours",
  "quickNextSpecialist": "Direct chat with a sourcing specialist",
  "quickNextNoSpam": "No spam or automated broadcasts",
  "quickHoursLabel": "Business hours",
  "quickHoursValue": "Mon–Fri, 09:00–17:00 WIB",
  "quickHubsLabel": "Hubs",
  "quickHubsValue": "Guangzhou & 6 Indonesia branches"
},id:{
  "navBusiness": "Bisnis Kami",
  "navWhy": "Kenapa Fasmart",
  "navContact": "Kontak",
  "navImport": "Impor",
  "navExport": "Ekspor",
  "navMenu": "Menu",
  "navImportServices": "Layanan Impor",
  "navShipping": "Pengiriman Udara & Laut",
  "navImportQuote": "Minta Penawaran Impor",
  "navExportServices": "Layanan Ekspor",
  "navBuyers": "Pembeli Internasional",
  "navExportInquiry": "Kirim Permintaan Ekspor",
  "navTouch": "Hubungi Kami",
  "mainNav": "Navigasi utama",
  "languageSelector": "Bahasa",
  "heroHeadingLead": "jasa impor, titip beli",
  "heroHeadingTail": "dan export terpadu",
  "heroQuote": "Minta Penawaran",
  "heroIntro": "Berpengalaman 20 tahun dalam operasional impor dan dukungan gudang di China serta Indonesia, Fasmart adalah partner tepercaya Anda untuk perdagangan global dan pengadaan produk.",
  "heroPhoto": "Kapal kontainer bersandar di terminal kargo pada malam hari",
  "inquiryLabel": "Minta penawaran atau kirim pertanyaan",
  "tradeService": "Layanan perdagangan",
  "importChina": "Impor dari China",
  "exportIndonesia": "Ekspor dari Indonesia",
  "importQuestion": "Apa yang ingin Anda impor?",
  "importPlaceholder": "Nama atau tautan produk",
  "exportQuestion": "Produk apa yang Anda cari dari Indonesia?",
  "exportPlaceholder": "Produk dan jumlah",
  "importCapabilities": "Keunggulan layanan impor Fasmart",
  "networkHeading": "Jaringan China–Indonesia",
  "networkCopy": "Gudang di Guangzhou, China, serta cabang di enam kota di Indonesia.",
  "experienceHeading": "Pengalaman Impor",
  "experienceCopy": "Fasmart didukung sekitar 20 tahun pengalaman operasional impor Fastprint Group.",
  "sourcingHeading": "Dari Pengadaan hingga Pengiriman",
  "sourcingCopy": "Kami mencarikan produk, memeriksanya di China dan Indonesia, lalu mengatur pengiriman.",
  "businessHeading": "Dirancang untuk Impor China dan Ekspor Indonesia.",
  "businessIntro": "Pilih jalur layanan untuk melihat operasional Fasmart.",
  "businessLines": "LINI BISNIS",
  "brandImport": "FASMART IMPORT",
  "brandExport": "FASMART EXPORT",
  "fasmartImport": "Fasmart Impor",
  "fasmartExport": "Fasmart Ekspor",
  "businessImportIntro": "Sourcing berbasis AI, QC dua tahap, serta pengiriman udara atau laut dari China ke Indonesia.",
  "businessExportIntro": "Menghubungkan komoditas dan produk Indonesia ke pasar China serta internasional.",
  "importHeading": "Impor lebih mudah, dari awal hingga barang tiba.",
  "importCopy": "Kirim foto, nama, atau tautan produk. Kami mencarikan penjual, memberikan penawaran, membeli dan memeriksa barang, lalu mengatur pengiriman hingga sampai ke alamat Anda.",
  "importSourcing": "Pencarian pemasok",
  "importQC": "Pengecekan dua tahap",
  "importFreight": "Pengiriman laut atau udara",
  "importWarranty": "Bantuan klaim garansi",
  "importExplore": "Jelajahi Fasmart Impor →",
  "importRequest": "Ajukan Permintaan",
  "freightNote": "Estimasi pengiriman dihitung sejak barang tiba di gudang Guangzhou. Syarat layanan berlaku.",
  "importPhoto": "Foto: gudang Guangzhou dan pemeriksaan barang",
  "byAir": "UDARA",
  "airDays": "8–14 hari",
  "bySea": "LAUT",
  "seaDays": "30–40 hari",
  "exportHeading": "Produk Lokal, Peluang Global.",
  "exportCopy": "Mitra pengadaan dan ekspor Anda di Indonesia. Kami membantu pembeli internasional mencari produk berkualitas serta mengoordinasikan proses dari pemasok hingga pengiriman.",
  "exportSourcing": "Pengadaan produk di Indonesia",
  "exportSupplier": "Koordinasi pemasok",
  "exportQC": "Pengelolaan kualitas sesuai spesifikasi",
  "exportCoordination": "Koordinasi ekspor",
  "exportExplore": "Jelajahi Fasmart Ekspor →",
  "exportQuotation": "Minta Penawaran",
  "exportPhoto": "Foto: pengiriman ekspor dari Indonesia",
  "exportAudience": "MITRA KAMI",
  "buyerImporters": "Importir",
  "buyerDistributors": "Distributor",
  "buyerWholesalers": "Pedagang grosir",
  "buyerIndustry": "Pembeli industri",
  "buyerTrade": "Perusahaan dagang",
  "whyHeading": "Pengalaman langsung selama dua dekade.",
  "whyIntro": "Fastprint Group telah mengimpor barang dari China untuk kebutuhannya sendiri selama sekitar dua dekade. Gudang, jaringan cabang, dan prosedur pemeriksaan yang kami gunakan setiap hari juga mendukung layanan Fasmart.",
  "whyEndToEnd": "Layanan dari Awal hingga Akhir",
  "whyEndToEndCopy": "Satu tim menangani setiap tahap, mulai dari pencarian produk hingga pengiriman ke alamat Anda.",
  "whySourcing": "Pengadaan Produk",
  "whySourcingCopy": "Kami membandingkan penjual tepercaya untuk mendapatkan harga yang kompetitif.",
  "whyQC": "Pemeriksaan Kualitas Dua Tahap",
  "whyQCCopy": "Barang diperiksa di gudang China, lalu diperiksa kembali di Indonesia.",
  "whyRequests": "Permintaan Fleksibel",
  "whyRequestsCopy": "Impor sesuai permintaan untuk berbagai jenis produk. Syarat layanan berlaku.",
  "whyNetwork": "Jaringan Kami Sendiri",
  "whyNetworkCopy": "Gudang di Guangzhou dan cabang di enam kota di Indonesia.",
  "whySupport": "Dukungan Responsif",
  "whySupportCopy": "Dapatkan kabar terbaru dan hubungi tim kami sejak pengajuan hingga pengiriman.",
  "whyTermsHeading": "Ketentuan layanan yang jelas.",
  "whyTerms": "Kami memberikan penawaran harga, garansi mengikuti ketentuan penjual, dan waktu pengiriman bersifat perkiraan.",
  "contactUs": "Hubungi Kami",
  "contactHeading": "Mari bahas kebutuhan perdagangan Anda.",
  "contactIntro": "Konsultasi gratis. Kami akan meneruskan pesan Anda ke tim terkait.",
  "quickRequest": "PERMINTAAN CEPAT",
  "quickHeading": "Tinggalkan nomor Anda agar kami bisa menghubungi Anda.",
  "quickCopy": "Kami akan menghubungi Anda via WhatsApp pada jam kerja.",
  "quickDone": "✓ Terima kasih! Tim kami akan segera menghubungi Anda.",
  "whatsappNumber": "Nomor WhatsApp",
  "callBack": "Hubungi Saya",
  "email": "Email",
  "sendHeading": "Kirim pesan kepada kami",
  "interest": "Saya tertarik dengan",
  "hologram": "Hologram Kustom",
  "fullName": "Nama lengkap",
  "yourName": "Nama Anda",
  "company": "Perusahaan",
  "companyName": "Nama perusahaan",
  "optional": "(opsional)",
  "whatsappPhone": "WhatsApp / telepon",
  "message": "Pesan",
  "needImport": "Jelaskan barang yang ingin Anda impor, atau tempel tautannya",
  "needHologram": "Ukuran, jumlah, serta logo atau desain Anda",
  "needExport": "Produk, spesifikasi, jumlah, dan pelabuhan tujuan",
  "sendMessage": "Kirim Pesan",
  "whatsappChat": "Chat via WhatsApp",
  "privacyLead": "Dengan mengirim pesan, Anda menyetujui",
  "privacy": "Kebijakan Privasi",
  "footerTagline": "Menghubungkan Pasar Global.",
  "footerAbout": "Unit bisnis Fastprint Group di bidang perdagangan internasional.",
  "terms": "Ketentuan Layanan",
  "footerNetwork": "Jaringan",
  "footerCountryChina": "China",
  "footerCountryIndonesia": "Indonesia",
  "footerGuangzhou": "Guangzhou",
  "footerCitiesOne": "Surabaya · Jakarta · Bandung",
  "footerCitiesTwo": "Bekasi · Makassar · Medan",
  "copyright": "© 2026 Fasmart · Bagian dari Fastprint Group",
  "pageTitle": "Fasmart | Impor dari China & Ekspor dari Indonesia",
  "pageDescription": "Fasmart membantu impor dari China ke Indonesia dan mengembangkan ekspor produk Indonesia. Didukung gudang di Guangzhou serta cabang di enam kota Indonesia.",
  "importProcess": "Cara Kerja Impor",
  "importStep1": "Sampaikan kebutuhan Anda",
  "importStep1Copy": "Kirim nama, foto, spesifikasi, atau tautan produk.",
  "importStep2": "Pencarian produk dan penawaran",
  "importStep2Copy": "Kami membandingkan pemasok dan menyiapkan penawaran sesuai kebutuhan Anda.",
  "importStep3": "Setujui penawaran, pilih pengiriman & beli",
  "importStep3Copy": "Setelah penawaran disetujui, pilih via laut LCL atau udara. Fasmart lalu memproses pembelian.",
  "importStep4": "Pemeriksaan kualitas di China",
  "importStep4Copy": "Kami memeriksa barang saat tiba di gudang Guangzhou.",
  "importStep5": "Kirim dari Guangzhou",
  "importStep5Copy": "Setelah pemeriksaan di gudang, barang dikirim melalui jalur yang sudah dipilih.",
  "importStep6": "Pemeriksaan kualitas di Indonesia",
  "importStep6Copy": "Kami memeriksa ulang barang sesuai ketentuan layanan.",
  "importStep7": "Pengiriman ke alamat Anda",
  "importStep7Copy": "Kami meneruskan barang ke alamat pengiriman Anda.",
  "importShowcase": "Katalog Produk Impor",
  "catalogIntro": "Lihat contoh produk yang pernah diimpor, rencana kedatangan, dan pesanan kustom. Konfirmasi ketersediaan dengan tim kami.",
  "catalogSearch": "Cari produk",
  "catalogCategory": "Kategori",
  "catalogAllCategories": "Semua kategori",
  "catalogStatus": "Status",
  "catalogAllStatuses": "Semua status",
  "catalogProduct": "Produk",
  "catalogAction": "Pengajuan",
  "catalogAsk": "Tanyakan produk ini",
  "catalogEmpty": "Tidak ada produk yang cocok dengan filter ini.",
  "catalogCustomAsk": "Ajukan Impor Kustom",
  "catElectronics": "Elektronik",
  "catLifestyle": "Gaya Hidup",
  "catMachinery": "Mesin & Peralatan",
  "catFB": "Peralatan Makanan & Minuman",
  "catAutomotive": "Otomotif",
  "catCustom": "Kustom",
  "statusImported": "Pernah Diimpor",
  "statusStock": "Konfirmasi Stok",
  "statusIncoming": "Rencana Kedatangan",
  "statusCustom": "Pesanan Kustom",
  "productSpeaker": "Speaker KEF LSX-II",
  "productIMac": "Modifikasi iMac jadi Monitor 5K",
  "productMagazine": "Majalah Vogue F4 + Photocard",
  "productMojo": "Boneka Mojo Carrot + Tas",
  "productScaleSmall": "Timbangan Emas Shinko 2000 g / 0,01 g",
  "productScaleLarge": "Timbangan Emas Shinko 3000 g / 0,01 g",
  "productSealer": "Mesin Vacuum Sealer Deli",
  "productGrill": "Gerobak 1,6 m + Panggangan BBQ Baja 1,4 m",
  "productOilMachine": "Mesin Filter Minyak 45 L",
  "productOilPaper": "Kertas Filter Minyak",
  "productSteering": "Power Steering Honda CR-V 2011",
  "productTire": "Ban Bridgestone 245/50R20 102V",
  "holoDetail": "Segel hologram kustom untuk membantu verifikasi keaslian produk. Kirim desain atau referensi, ukuran, jumlah, dan tujuan penggunaannya.",
  "holoQuoteCopy": "Penawaran mencantumkan bahan, efek hologram, minimum pesanan, biaya desain, serta estimasi produksi.",
  "holoRequest": "Ajukan Hologram Kustom",
  "importFaq": "FAQ Impor",
  "faq1": "Apakah semua produk bisa diimpor?",
  "faq1Copy": "Kelayakan bergantung pada jenis produk, peraturan yang berlaku, dan ketentuan layanan. Kami memeriksanya sebelum memberikan penawaran.",
  "faq2": "Apakah perlu mengirim tautan produk?",
  "faq2Copy": "Nama, foto, atau spesifikasi produk cukup untuk memulai. Tautan dapat mempercepat pencarian.",
  "faq3": "Bagaimana cara mendapat penawaran impor?",
  "faq3Copy": "Sampaikan kebutuhan dan jumlah. Kami menyiapkan penawaran setelah mengonfirmasi detail produk.",
  "faq4": "Berapa lama pengirimannya?",
  "faq4Copy": "Estimasi udara 8–14 hari dan laut 30–40 hari. Waktu mulai perhitungan dikonfirmasi dalam penawaran.",
  "faq5": "Bagaimana jika pesanan bermasalah?",
  "faq5Copy": "Kami bisa membantu mengoordinasikan klaim garansi kepada penjual. Cakupan mengikuti ketentuan penjual.",
  "exportCapabilities": "Kapabilitas Ekspor",
  "exportDevelopment": "Pengembangan ekspor · 2027",
  "exportDevelopmentCopy": "Layanan ekspor sedang dikembangkan untuk pembeli internasional. Kapabilitas bergantung pada validasi pemasok, kesiapan operasional, dan persyaratan yang berlaku.",
  "exportSourceCopy": "Mengidentifikasi produk Indonesia dan pemasok lokal yang sesuai.",
  "exportSupplierCopy": "Mengoordinasikan kebutuhan pembeli dengan mitra pemasok lokal.",
  "exportQualityCopy": "Menyelaraskan spesifikasi produk dan pemeriksaan kualitas.",
  "exportShipmentCopy": "Mengoordinasikan dokumen dan kebutuhan pengiriman ekspor.",
  "exportPortfolio": "Portofolio Produk Indonesia",
  "exportPortfolioCopy": "Kami sedang mengembangkan portofolio produk Indonesia untuk pembeli internasional. Batu apung menjadi produk pilot pertama.",
  "pumice": "Batu Apung Indonesia",
  "pumicePilot": "Produk pilot · Mineral alami",
  "pumiceIntro": "Fasmart sedang mengembangkan pengadaan dan ekspor batu apung untuk pembeli internasional. Sampaikan tujuan penggunaannya agar kami bisa meninjau kebutuhan Anda bersama pemasok.",
  "pumiceToConfirm": "Mutu, spesifikasi, sampel, minimum pesanan, kapasitas pasokan, kemasan, dan ketentuan pengiriman dikonfirmasi dengan pemasok untuk setiap permintaan.",
  "pumiceRFQ": "Tanyakan Batu Apung",
  "pumiceBuyerInfo": "Cantumkan mutu, ukuran, jumlah, kebutuhan kemasan, serta pelabuhan tujuan dalam permintaan Anda.",
  "referencePhoto": "Foto referensi",
  "pumiceAlt": "Tampilan dekat batu apung berpori sebagai referensi",
  "productCasio": "Kalkulator Grafik Casio FX-CG50",
  "productStarBag": "Star Bag",
  "productSoundpeats": "TWS SoundPEATS Air6 HS Black",
  "navHome": "Beranda",
  "toggleImportMenu": "Submenu Impor",
  "toggleExportMenu": "Submenu Ekspor",
  "breadcrumbLabel": "Jejak navigasi",
  "homeImportCta": "Lihat Layanan Impor",
  "homeExportCta": "Lihat Layanan Ekspor",
  "detailImportTitle": "Jasa Impor China ke Indonesia via Laut dan Udara | Fasmart",
  "detailExportTitle": "Fasmart Ekspor | Produk Indonesia untuk Pasar Global",
  "detailImportDescription": "Jasa impor China ke Indonesia dengan pencarian pemasok, pengecekan barang di Guangzhou dan Indonesia, serta pengiriman laut LCL (30–40 hari) atau udara (8–14 hari).",
  "detailExportDescription": "Lihat kapabilitas ekspor Fasmart, portofolio produk Indonesia, dan cara meminta penawaran untuk pembeli internasional.",
  "detailExportIntro": "Fasmart mengembangkan layanan pengadaan dan ekspor produk Indonesia untuk pembeli internasional. Lihat portofolio kami atau sampaikan kebutuhan Anda.",
  "importService": "Layanan Impor",
  "importPortfolio": "Portofolio Impor",
  "seaLcl": "VIA LAUT · LCL",
  "importContact": "Hubungi Kami untuk Impor",
  "importContactCopy": "Ceritakan barang yang ingin Anda impor. Sertakan tautan produk, jumlah, dan tujuan agar kami bisa meninjau kebutuhan Anda.",
  "portfolioTitle": "Produk yang Pernah Kami Impor",
  "portfolioIntro": "Lihat contoh barang yang pernah kami bantu impor, mulai dari elektronik hingga peralatan usaha.",
  "portfolioBrowse": "Lihat Katalog",
  "portfolioCatalog": "Katalog Impor",
  "portfolioImagePlaceholder": "Foto segera",
  "portfolioResults": "produk ditampilkan",
  "portfolioHologramAlt": "Gulungan segel hologram kustom",
  "portfolioImacAlt": "Tampak depan iMac",
  "portfolioAll": "Semua Produk (16)",
  "portfolioCustom": "Kustom",
  "portfolioElectronics": "Elektronik & Gadget",
  "portfolioBusiness": "Peralatan Usaha",
  "portfolioLifestyle": "Gaya Hidup & Hobi",
  "portfolioAutomotive": "Otomotif",
  "portfolioVia": "Impor via Fasmart",
  "portfolioSimilar": "Titip Beli Serupa",
  "portfolioFeatured": "Produk dan Proyek Unggulan",
  "portfolioBest": "Produk Terlaris",
  "portfolioLatest": "Pengembangan Terbaru",
  "portfolioIMacCopy": "Proyek pengadaan komponen untuk mengubah iMac lama menjadi monitor 5K.",
  "portfolioImacInquiry": "Tanyakan Proyek iMac",
  "portfolioContactHeading": "Ajukan Impor Produk Serupa",
  "portfolioDraft": "Buka Draf Email",
  "portfolioSubject": "Permintaan impor Fasmart",
  "portfolioSeeServices": "Lihat Layanan Impor",
  "productDesc1": "Kalkulator grafik presisi untuk kebutuhan akademik dan profesional.",
  "productDesc2": "Sistem audio Hi-Fi nirkabel berukuran ringkas.",
  "productDesc3": "Earbud nirkabel berwarna hitam untuk penggunaan sehari-hari.",
  "productDesc4": "Komponen konversi untuk mengubah iMac lama menjadi monitor 5K.",
  "productDesc5": "Timbangan emas berkapasitas 2.000 g dengan ketelitian 0,01 g.",
  "productDesc6": "Timbangan emas berkapasitas 3.000 g dengan ketelitian 0,01 g.",
  "productDesc7": "Majalah koleksi Vogue F4 beserta photocard.",
  "productDesc8": "Stok 2 unit (warna ungu dan putih). Konfirmasi ketersediaan dengan tim kami.",
  "productDesc9": "Boneka Mojo Carrot beserta tas bawaannya.",
  "productDesc10": "Mesin vacuum sealer untuk pengemasan dan penyimpanan produk.",
  "productDesc11": "Gerobak dan panggangan BBQ baja untuk kebutuhan usaha kuliner.",
  "productDesc12": "Mesin filter minyak berkapasitas 45 liter untuk kebutuhan dapur usaha.",
  "productDesc13": "Kertas penyaring pengganti untuk mesin filter minyak usaha.",
  "productDesc14": "Komponen power steering pengganti untuk Honda CR-V tahun 2011.",
  "productDesc15": "Ban mobil Bridgestone ukuran 245/50R20 102V.",
  "serviceHeroLead": "Impor dari China",
  "serviceHeroCopy": "Fasmart urus komunikasi beda bahasa dan seluruh proses sampai barang tiba di tangan Anda.",
  "serviceHeroTail": "ke Indonesia",
  "serviceShipping": "Pilihan Pengiriman",
  "serviceShippingCopy": "Pilih pengiriman laut atau udara sesuai volume barang dan tenggat Anda.",
  "serviceSea": "Via Laut LCL",
  "serviceAir": "Via Udara",
  "serviceSeaCopy": "Pengiriman Less than Container Load (LCL) memungkinkan Anda mengirim barang tanpa menyewa satu kontainer penuh.",
  "serviceSeaOne": "Cocok untuk volume kecil hingga menengah",
  "serviceSeaTwo": "Muatan berbagi ruang kontainer dengan pengiriman lain",
  "serviceAirCopy": "Pengiriman udara cocok untuk barang kecil, ringan, atau pesanan yang perlu cepat sampai.",
  "serviceAirOne": "Waktu pengiriman lebih singkat dibanding jalur laut",
  "serviceAirTwo": "Biaya menyesuaikan berat dan dimensi barang",
  "serviceFreightNote": "Estimasi dihitung sejak barang tiba di gudang kami di Guangzhou. Durasi dikonfirmasi dalam penawaran.",
  "serviceContactHeading": "Rencanakan impor Anda bersama Fasmart.",
  "serviceQuickTitle": "Mulai dengan nomor WhatsApp Anda.",
  "serviceQuickCopy": "Buka draf email berisi nomor Anda agar tim kami tahu cara menghubungi Anda.",
  "serviceViewPortfolio": "Lihat Portofolio Impor",
  "serviceContactSubject": "Penawaran impor China ke Indonesia",
  "serviceCallbackSubject": "Konsultasi impor Fasmart",
  "serviceSendEmail": "Lanjut via Email",
  "serviceSendWhatsApp": "Lanjut via WhatsApp",
  "serviceSendHelp": "Tinjau dan kirim pesan Anda di aplikasi email atau WhatsApp.",
  "importPhasePrepare": "Persiapan",
  "importPhaseGuangzhou": "Guangzhou, China",
  "importPhaseIndonesia": "Indonesia",
  "heroRouteDelivery": "Pengantaran ke alamat Anda",
  "serviceBenefits": "Yang Fasmart bantu",
  "benefitSourcingCopy": "Bandingkan pemasok sebelum membeli.",
  "benefitQCCopy": "Barang dicek di Guangzhou dan Indonesia.",
  "benefitFreightCopy": "Pilih laut LCL atau udara saat menyetujui penawaran.",
  "benefitWarrantyCopy": "Kami bantu koordinasi klaim dengan penjual.",
  "homeHighlightsLabel": "Layanan pengadaan dan perdagangan Fasmart",
  "homeSourcingTitle": "Sourcing China Berbasis AI",
  "homeSourcingCopyLead": "Penyaringan harga dan supplier secara cerdas yang divalidasi langsung oleh tim ",
  "homeSourcingCopyTerm": "purchasing",
  "homeSourcingCopyTail": " kami di China.",
  "homeExportTitle": "Dukungan Ekspor Lintas Negara",
  "homeExportCopy": "Jalur ekspor terarah untuk membawa komoditas dan produk Indonesia menembus pasar China dan global.",
  "homeTransitTitle": "QC Ganda & Jalur Kirim Fleksibel",
  "homeTransitCopyLead": "Inspeksi di asal dan tujuan, pengiriman udara (8–14 hari) atau laut (30–40 hari), serta dukungan pesanan ",
  "homeTransitCopyTerm": "custom",
  "homeTransitCopyTail": ".",
  "whyPartner": "Mitra Dagang Tepercaya",
  "whyHeadingLead": "±20 Tahun Menjalankan Impor China",
  "whyHeadingTail": "di Fastprint Group.",
  "whyIntroLead": "Pengalaman mengelola operasional impor untuk ",
  "whyIntroMiddle": " menjadi pijakan ",
  "whyIntroTail": " sebagai mitra impor terpercaya sekaligus mengembangkan ekspor komoditas dari Indonesia.",
  "whyPillarsEyebrow": "LAYANAN INTI",
  "whyPillars": "Fondasi Layanan Fasmart",
  "whyPillarNetwork": "Jaringan Gudang & Cabang Lintas Kota",
  "whyPillarNetworkCopy": "Terhubung antara hub Guangzhou dan 6 cabang di Indonesia (Surabaya, Jakarta, Bandung, Bekasi, Makassar, Medan) untuk kelancaran distribusi global.",
  "whyPillarSourcing": "Smart Sourcing & Pemetaan Pasar",
  "whyPillarSourcingCopy": "Menggabungkan AI dan jaringan lapangan Fasmart untuk mencocokkan supplier serta pembeli yang tepat.",
  "whyPillarQC": "Kontrol Kualitas 2 Tahap (Dual QC)",
  "whyPillarQCCopy": "Pemeriksaan di titik asal dan pengecekan ulang saat tiba untuk menekan risiko ketidaksesuaian.",
  "whyPillarExecution": "Eksekusi End-to-End & CS Responsif",
  "whyPillarExecutionCopy": "Mengurus alur dari sourcing, dokumen, hingga pengiriman door-to-door, dengan update status yang mudah dipantau.",
  "partnerStories": "PENGALAMAN MITRA BISNIS",
  "partnerHeadingLead": "Kepercayaan Nyata",
  "partnerHeadingTail": "di Setiap Pengiriman Lintas Negara",
  "partnerIntro": "Dirasakan langsung oleh pemilik usaha, distributor, dan eksportir yang tumbuh bersama Fasmart.",
  "partnerSourcingQuote": "Pengadaan barang dari Guangzhou kini jauh lebih tertata. Sistem QC 2 tahap Fasmart membuat stok datang lebih sesuai spesifikasi.",
  "partnerSourcingRole": "Pemilik usaha elektronik",
  "partnerExportQuote": "Pengiriman komoditas ke pasar China terbantu penuh dari penyiapan dokumen hingga clearance. Alur kerjanya jelas dan terukur.",
  "partnerExportRole": "Eksportir komoditas",
  "partnerSupportQuote": "Tim CS Fasmart cepat merespons tiap pertanyaan. Info status pengiriman dari gudang Guangzhou sampai lokasi tujuan selalu terbuka.",
  "partnerSupportRole": "Manajer logistik",
  "testimonialNavigation": "Navigasi testimoni",
  "testimonialNext": "Testimoni berikutnya",
  "partnerSupplierChoiceQuote": "Kami dapat beberapa pilihan pemasok dengan rincian spesifikasi dan harga yang jelas. Jadi lebih mudah menentukan pemasok sebelum pesan.",
  "partnerSupplierChoiceRole": "Penanggung jawab pengadaan",
  "partnerPrinterPartsQuote": "Sebelum pesan spare part printer, tim cek ulang nomor komponen dan ukurannya. Kami jadi lebih yakin barang yang dipesan cocok.",
  "partnerPrinterPartsRole": "Distributor perlengkapan percetakan",
  "partnerSeaFreightQuote": "Muatan kami belum sampai satu kontainer. Penjelasan soal laut LCL membantu kami mengatur pengiriman sesuai volume barang.",
  "partnerSeaFreightRole": "Peritel perlengkapan rumah",
  "partnerAirFreightQuote": "Waktu perlu tambah stok cepat, tim menjelaskan estimasi kirim via udara. Kami bisa menyusun jadwal sebelum menyetujui pesanan.",
  "partnerAirFreightRole": "Pemilik toko online",
  "partnerSampleCheckQuote": "Kami kirim foto dan ukuran dari sampel. Tim pakai detail itu untuk mencocokkan produk dengan pemasok.",
  "partnerSampleCheckRole": "Pemilik toko perangkat keras",
  "partnerWarrantyFollowUpQuote": "Saat ada pertanyaan soal salah satu komponen, tim membantu meneruskannya ke penjual dan menjelaskan proses garansinya.",
  "partnerWarrantyFollowUpRole": "Pemilik bengkel",
  "partnerBuyerRequirementsQuote": "Sebelum menyiapkan penawaran ekspor, tim menanyakan tujuan pengiriman dan penggunaan barang oleh pembeli. Kami pun lebih mudah menyepakati spesifikasinya.",
  "partnerBuyerRequirementsRole": "Pemasok Indonesia",
  "footerFollow": "Ikuti Fasmart",
  "footerFollowCopy": "Update layanan dan proyek terbaru Fasmart.",
  "quickNextTitle": "PROSES SELANJUTNYA",
  "quickNextReply": "Balas dalam 15–30 menit pada jam kerja",
  "quickNextSpecialist": "Chat langsung dengan spesialis sourcing",
  "quickNextNoSpam": "Tanpa spam atau siaran otomatis",
  "quickHoursLabel": "Jam kerja",
  "quickHoursValue": "Sen–Jum, 09:00–17:00 WIB",
  "quickHubsLabel": "Jaringan",
  "quickHubsValue": "Guangzhou & 6 cabang Indonesia"
},zh:{
  "navBusiness": "业务介绍",
  "navWhy": "为何选择 Fasmart",
  "navContact": "联系我们",
  "navImport": "进口",
  "navExport": "出口",
  "navMenu": "菜单",
  "navImportServices": "进口服务",
  "navShipping": "空运与海运",
  "navImportQuote": "获取进口报价",
  "navExportServices": "出口服务",
  "navBuyers": "国际买家",
  "navExportInquiry": "提交出口询盘",
  "navTouch": "联系我们",
  "mainNav": "主导航",
  "languageSelector": "语言",
  "heroHeadingLead": "一站式采购、",
  "heroHeadingTail": "进口与出口解决方案",
  "heroQuote": "获取报价",
  "heroIntro": "凭借 20 年进口运营经验和中国、印度尼西亚两地的仓储支持，Fasmart 是您值得信赖的全球贸易和产品采购合作伙伴。",
  "heroPhoto": "夜间停靠在灯火通明的货运码头的集装箱船",
  "inquiryLabel": "获取报价或提交询盘",
  "tradeService": "贸易服务",
  "importChina": "从中国进口",
  "exportIndonesia": "从印度尼西亚出口",
  "importQuestion": "您想进口什么产品？",
  "importPlaceholder": "产品名称或链接",
  "exportQuestion": "您想从印度尼西亚采购什么产品？",
  "exportPlaceholder": "产品及数量",
  "importCapabilities": "Fasmart 进口服务优势",
  "networkHeading": "中国与印度尼西亚运营网络",
  "networkCopy": "在中国广州设有仓库，在印度尼西亚六个城市设有分支机构。",
  "experienceHeading": "进口经验",
  "experienceCopy": "Fasmart 依托 Fastprint Group 约 20 年的进口运营经验。",
  "sourcingHeading": "从采购到交付",
  "sourcingCopy": "我们负责采购产品，在中国和印度尼西亚进行质检，随后安排交付。",
  "businessHeading": "专注中国进口与印度尼西亚出口。",
  "businessIntro": "选择贸易服务，了解 Fasmart 如何开展业务。",
  "businessLines": "业务板块",
  "brandImport": "FASMART 进口",
  "brandExport": "FASMART 出口",
  "fasmartImport": "Fasmart 进口",
  "fasmartExport": "Fasmart 出口",
  "businessImportIntro": "提供 AI 辅助采购、两阶段质检，以及从中国到印度尼西亚的空运或海运。",
  "businessExportIntro": "将印度尼西亚的大宗商品和产品连接至中国及国际市场。",
  "importHeading": "简化进口流程，协助您从采购到收货。",
  "importCopy": "请发送产品照片、名称或链接。我们协助寻找卖家、报价、购买、验货，并安排送货到您指定的地址。",
  "importSourcing": "寻找供应商",
  "importQC": "两阶段验货",
  "importFreight": "海运或空运",
  "importWarranty": "保修索赔协助",
  "importExplore": "了解 Fasmart 进口 →",
  "importRequest": "提交需求",
  "freightNote": "运输时效从货物抵达广州仓库起算，服务以条款为准。",
  "importPhoto": "图片：广州仓库与质检",
  "byAir": "空运",
  "airDays": "8–14 天",
  "bySea": "海运",
  "seaDays": "30–40 天",
  "exportHeading": "本地产品，全球机遇。",
  "exportCopy": "您在印度尼西亚的采购与出口合作伙伴。我们帮助国际买家采购优质的印度尼西亚产品，并协调从供应商到发货的各个环节。",
  "exportSourcing": "在印度尼西亚采购产品",
  "exportSupplier": "供应商协调",
  "exportQC": "按规格进行质量管理",
  "exportCoordination": "出口协调",
  "exportExplore": "了解 Fasmart 出口 →",
  "exportQuotation": "获取报价",
  "exportPhoto": "图片：印度尼西亚出口货运",
  "exportAudience": "服务对象",
  "buyerImporters": "进口商",
  "buyerDistributors": "经销商",
  "buyerWholesalers": "批发商",
  "buyerIndustry": "工业采购商",
  "buyerTrade": "贸易公司",
  "whyHeading": "二十年的一线进口经验。",
  "whyIntro": "Fastprint Group 从中国进口自用货物已有约二十年。Fasmart 依托集团日常使用的仓库、分支机构与质检流程。",
  "whyEndToEnd": "全流程服务",
  "whyEndToEndCopy": "从寻找产品到最终交付，由同一团队协调每个环节。",
  "whySourcing": "产品采购",
  "whySourcingCopy": "我们比较优质卖家的报价，帮助您获得有竞争力的价格。",
  "whyQC": "两阶段质量检查",
  "whyQCCopy": "货物先在中国仓库验货，抵达印度尼西亚后再次检查。",
  "whyRequests": "灵活的采购需求",
  "whyRequestsCopy": "可根据需求进口各类产品，具体以服务条款为准。",
  "whyNetwork": "自有运营网络",
  "whyNetworkCopy": "在广州设有仓库，在印度尼西亚六个城市设有分支机构。",
  "whySupport": "及时响应的服务",
  "whySupportCopy": "从提出需求到收到货物，您可以随时了解进度并与团队沟通。",
  "whyTermsHeading": "服务承诺与条款清晰透明。",
  "whyTerms": "价格以报价为准，保修以卖家条款为准，运输时间为预计时效。",
  "contactUs": "联系我们",
  "contactHeading": "聊聊您的贸易需求。",
  "contactIntro": "提供免费咨询。我们会将您的消息转交给相应团队。",
  "quickRequest": "快速咨询",
  "quickHeading": "请留下您的联系方式。",
  "quickCopy": "我们会在工作时间通过 WhatsApp 联系您。",
  "quickDone": "✓ 谢谢！我们的团队会尽快联系您。",
  "whatsappNumber": "WhatsApp 号码",
  "callBack": "请联系我",
  "email": "电子邮件",
  "sendHeading": "给我们留言",
  "interest": "我感兴趣的服务",
  "hologram": "定制防伪全息贴",
  "fullName": "姓名",
  "yourName": "您的姓名",
  "company": "公司",
  "companyName": "公司名称",
  "optional": "（可选）",
  "whatsappPhone": "WhatsApp / 电话",
  "message": "留言",
  "needImport": "请说明您想进口的产品，或粘贴产品链接",
  "needHologram": "尺寸、数量以及您的标识或设计图",
  "needExport": "产品、规格、数量及目的港",
  "sendMessage": "发送留言",
  "whatsappChat": "通过 WhatsApp 联系",
  "privacyLead": "发送即表示您同意我们的",
  "privacy": "隐私政策",
  "footerTagline": "连接全球市场。",
  "footerAbout": "Fastprint Group 旗下国际贸易业务部门。",
  "terms": "服务条款",
  "footerNetwork": "运营网络",
  "footerCountryChina": "中国",
  "footerCountryIndonesia": "印度尼西亚",
  "footerGuangzhou": "广州",
  "footerCitiesOne": "泗水 · 雅加达 · 万隆",
  "footerCitiesTwo": "勿加泗 · 望加锡 · 棉兰",
  "copyright": "© 2026 Fasmart · Fastprint Group 旗下业务",
  "pageTitle": "Fasmart｜中国进口与印度尼西亚出口服务",
  "pageDescription": "Fasmart 提供中国至印度尼西亚的进口服务，并发展印度尼西亚产品出口业务。我们在广州设有仓库，在印度尼西亚六个城市设有分支机构。",
  "importProcess": "进口流程",
  "importStep1": "提交产品需求",
  "importStep1Copy": "提供产品名称、照片、规格或链接。",
  "importStep2": "采购与报价",
  "importStep2Copy": "我们比较供应商，并按您的需求准备报价。",
  "importStep3": "确认报价、选择运输并采购",
  "importStep3Copy": "确认报价后，选择海运拼箱或空运。Fasmart 随后安排采购。",
  "importStep4": "中国仓库质检",
  "importStep4Copy": "货物抵达广州仓库后，我们会进行检查。",
  "importStep5": "从广州发货",
  "importStep5Copy": "仓库验货后，按您已选定的方式发货。",
  "importStep6": "印度尼西亚复检",
  "importStep6Copy": "按服务条款再次检查货物。",
  "importStep7": "交付",
  "importStep7Copy": "我们将货物送至您指定的地址。",
  "importShowcase": "进口产品展示",
  "catalogIntro": "查看过往进口产品、计划到货产品及定制订单。请与团队确认供货情况。",
  "catalogSearch": "搜索产品",
  "catalogCategory": "类别",
  "catalogAllCategories": "所有类别",
  "catalogStatus": "状态",
  "catalogAllStatuses": "所有状态",
  "catalogProduct": "产品",
  "catalogAction": "咨询",
  "catalogAsk": "咨询此产品",
  "catalogEmpty": "没有符合筛选条件的产品。",
  "catalogCustomAsk": "提交定制进口需求",
  "catElectronics": "电子产品",
  "catLifestyle": "生活用品",
  "catMachinery": "机械与设备",
  "catFB": "餐饮设备",
  "catAutomotive": "汽车配件",
  "catCustom": "定制产品",
  "statusImported": "曾进口",
  "statusStock": "库存待确认",
  "statusIncoming": "计划到货",
  "statusCustom": "定制订单",
  "productSpeaker": "KEF LSX-II 音箱",
  "productIMac": "iMac 5K 显示器改装",
  "productMagazine": "Vogue F4 杂志及小卡",
  "productMojo": "Mojo Carrot 毛绒玩具及袋子",
  "productScaleSmall": "Shinko 黄金秤 2000 克 / 0.01 克",
  "productScaleLarge": "Shinko 黄金秤 3000 克 / 0.01 克",
  "productSealer": "Deli 真空封口机",
  "productGrill": "1.6 米推车及 1.4 米钢制烧烤炉",
  "productOilMachine": "45 升滤油机",
  "productOilPaper": "滤油纸",
  "productSteering": "2011 款本田 CR-V 助力转向配件",
  "productTire": "普利司通轮胎 245/50R20 102V",
  "holoDetail": "定制全息防伪贴有助于验证产品真伪。请提供设计或参考、尺寸、数量及用途。",
  "holoQuoteCopy": "报价将确认材料、全息效果、最小起订量、设计费用及预计生产时间。",
  "holoRequest": "咨询定制全息贴",
  "importFaq": "进口常见问题",
  "faq1": "所有产品都可以进口吗？",
  "faq1Copy": "是否可进口取决于产品类型、适用法规和服务条款。我们会在报价前核实。",
  "faq2": "必须提供产品链接吗？",
  "faq2Copy": "可先提供产品名称、照片或规格。链接有助于加快查找。",
  "faq3": "如何获取进口报价？",
  "faq3Copy": "请提供需求和数量。我们确认产品详情后会准备报价。",
  "faq4": "运输需要多长时间？",
  "faq4Copy": "空运预计 8–14 天，海运预计 30–40 天。报价会说明预计时效的起算时间。",
  "faq5": "如果订单出现问题怎么办？",
  "faq5Copy": "我们可协助向卖家提出保修申请。保修范围以卖家条款为准。",
  "exportCapabilities": "出口服务能力",
  "exportDevelopment": "出口业务发展 · 2027",
  "exportDevelopmentCopy": "我们正在为国际买家发展出口服务。具体能力取决于供应商核实、运营准备情况及适用要求。",
  "exportSourceCopy": "寻找合适的印度尼西亚产品与本地供应商。",
  "exportSupplierCopy": "与本地供应伙伴协调买家需求。",
  "exportQualityCopy": "协调产品规格及质检要求。",
  "exportShipmentCopy": "协调所需文件及出口运输要求。",
  "exportPortfolio": "印度尼西亚产品组合",
  "exportPortfolioCopy": "我们正在面向国际买家发展印度尼西亚产品组合，浮石是首个试点产品。",
  "pumice": "印度尼西亚浮石",
  "pumicePilot": "试点产品 · 天然矿物",
  "pumiceIntro": "Fasmart 正在为国际买家发展浮石采购与出口能力。请说明用途，以便我们与供应商评估您的需求。",
  "pumiceToConfirm": "每次询盘的品级、规格、样品、最小起订量、供应能力、包装及运输条款均需与供应商确认。",
  "pumiceRFQ": "咨询浮石",
  "pumiceBuyerInfo": "请在询盘中注明品级、尺寸、数量、包装要求及目的港。",
  "referencePhoto": "参考图片",
  "pumiceAlt": "多孔浮石特写，仅供参考",
  "productCasio": "Casio FX-CG50 图形计算器",
  "productStarBag": "Star Bag",
  "productSoundpeats": "TWS SoundPEATS Air6 HS Black",
  "navHome": "首页",
  "toggleImportMenu": "进口子菜单",
  "toggleExportMenu": "出口子菜单",
  "breadcrumbLabel": "路径导航",
  "homeImportCta": "了解进口服务",
  "homeExportCta": "了解出口服务",
  "detailImportTitle": "中国至印度尼西亚进口服务 | Fasmart",
  "detailExportTitle": "Fasmart 出口｜印度尼西亚产品走向全球",
  "detailImportDescription": "Fasmart 提供中国至印度尼西亚进口服务，包括供应商寻找、广州与印尼验货、海运拼箱（30–40 天）及空运（8–14 天）。",
  "detailExportDescription": "了解 Fasmart 的印度尼西亚出口业务能力、产品组合，以及面向国际买家的询价流程。",
  "detailExportIntro": "Fasmart 正在为国际买家发展印度尼西亚产品采购与出口服务。欢迎浏览产品组合或告诉我们您的需求。",
  "importService": "进口服务",
  "importPortfolio": "进口案例",
  "seaLcl": "海运拼箱（LCL）",
  "importContact": "联系进口团队",
  "importContactCopy": "请告诉我们您想进口什么，并提供产品链接、数量和目的地，以便我们评估您的需求。",
  "portfolioTitle": "过往进口产品",
  "portfolioIntro": "查看由 Fasmart 协助进口的产品案例，涵盖电子产品与商用设备。",
  "portfolioBrowse": "浏览产品",
  "portfolioCatalog": "进口产品目录",
  "portfolioImagePlaceholder": "图片待补充",
  "portfolioResults": "款产品",
  "portfolioHologramAlt": "一卷定制全息防伪标签",
  "portfolioImacAlt": "iMac 正面",
  "portfolioAll": "全部产品（16）",
  "portfolioCustom": "定制产品",
  "portfolioElectronics": "电子与数码",
  "portfolioBusiness": "商用设备",
  "portfolioLifestyle": "生活与爱好",
  "portfolioAutomotive": "汽车配件",
  "portfolioVia": "由 Fasmart 协助进口",
  "portfolioSimilar": "咨询类似产品",
  "portfolioFeatured": "特色产品与项目",
  "portfolioBest": "畅销产品",
  "portfolioLatest": "最新开发",
  "portfolioIMacCopy": "为旧款 iMac 改装成 5K 显示器采购零件。",
  "portfolioImacInquiry": "咨询 iMac 改装",
  "portfolioContactHeading": "咨询类似产品进口",
  "portfolioDraft": "打开邮件草稿",
  "portfolioSubject": "Fasmart 进口咨询",
  "portfolioSeeServices": "查看进口服务",
  "productDesc1": "适用于学习和专业工作的精密图形计算器。",
  "productDesc2": "紧凑型无线高保真音响系统。",
  "productDesc3": "适合日常使用的黑色无线耳机。",
  "productDesc4": "用于将旧款 iMac 改装成 5K 显示器的套件。",
  "productDesc5": "量程 2,000 克、精度 0.01 克的黄金秤。",
  "productDesc6": "量程 3,000 克、精度 0.01 克的黄金秤。",
  "productDesc7": "供收藏的 Vogue F4 杂志及配套小卡。",
  "productDesc8": "现货 2 件（紫色与白色）。请联系团队确认库存。",
  "productDesc9": "Mojo Carrot 毛绒玩具及配套小袋。",
  "productDesc10": "用于产品包装与储存的真空封口机。",
  "productDesc11": "适用于餐饮业的推车与钢制烧烤炉组合。",
  "productDesc12": "适用于商用厨房的 45 升滤油机。",
  "productDesc13": "适用于商用滤油机的配套滤油纸。",
  "productDesc14": "适用于 2011 款本田 CR-V 的助力转向总成配件。",
  "productDesc15": "普利司通 245/50R20 102V 规格汽车轮胎。",
  "serviceHeroLead": "中国至印尼",
  "serviceHeroCopy": "Fasmart 负责跨语言沟通，从联系供应商到送货上门，全程跟进。",
  "serviceHeroTail": "进口服务",
  "serviceShipping": "运输方式",
  "serviceShippingCopy": "根据货量与到货时间选择海运或空运。",
  "serviceSea": "海运拼箱（LCL）",
  "serviceAir": "空运",
  "serviceSeaCopy": "海运拼箱可在无需预订整柜的情况下运输货物。",
  "serviceSeaOne": "适合中小批量货物",
  "serviceSeaTwo": "与其他货物共享集装箱空间",
  "serviceAirCopy": "空运适合小件、轻量或对时效有要求的货物。",
  "serviceAirOne": "运输时间比海运短",
  "serviceAirTwo": "费用取决于货物重量和尺寸",
  "serviceFreightNote": "预计时效从货物到达广州仓库起算，具体时效以报价为准。",
  "serviceContactHeading": "与 Fasmart 一起规划进口",
  "serviceQuickTitle": "留下您的 WhatsApp 号码",
  "serviceQuickCopy": "打开包含您号码的邮件草稿，方便我们的团队联系您。",
  "serviceViewPortfolio": "查看进口案例",
  "serviceContactSubject": "中国至印度尼西亚进口询价",
  "serviceCallbackSubject": "Fasmart 进口咨询",
  "serviceSendEmail": "通过邮件继续",
  "serviceSendWhatsApp": "通过 WhatsApp 继续",
  "serviceSendHelp": "请在邮件应用或 WhatsApp 中检查并发送消息。",
  "importPhasePrepare": "准备",
  "importPhaseGuangzhou": "中国广州",
  "importPhaseIndonesia": "印度尼西亚",
  "heroRouteDelivery": "配送至您的地址",
  "serviceBenefits": "Fasmart 提供的服务",
  "benefitSourcingCopy": "购买前比较供应商。",
  "benefitQCCopy": "货物在广州和印度尼西亚验货。",
  "benefitFreightCopy": "确认报价时选择海运拼箱或空运。",
  "benefitWarrantyCopy": "协助与卖家沟通保修索赔。",
  "homeHighlightsLabel": "Fasmart 采购与贸易服务",
  "homeSourcingTitle": "AI 驱动的中国采购",
  "homeSourcingCopyLead": "智能筛选价格与供应商，由我们在中国的",
  "homeSourcingCopyTerm": "采购",
  "homeSourcingCopyTail": "团队核实。",
  "homeExportTitle": "跨境出口支持",
  "homeExportCopy": "通过专门的出口渠道，将印度尼西亚的大宗商品和产品引入中国及全球市场。",
  "homeTransitTitle": "双重质检与灵活运输",
  "homeTransitCopyLead": "在始发地和目的地验货，提供空运（8–14 天）或海运（30–40 天），并支持",
  "homeTransitCopyTerm": "定制",
  "homeTransitCopyTail": "订单。",
  "whyPartner": "值得信赖的贸易伙伴",
  "whyHeadingLead": "约 20 年中国进口运营经验",
  "whyHeadingTail": "，源自 Fastprint Group。",
  "whyIntroLead": "凭借为 ",
  "whyIntroMiddle": " 积累的进口运营经验，",
  "whyIntroTail": " 成为值得信赖的进口合作伙伴，并拓展印度尼西亚大宗商品出口。",
  "whyPillarsEyebrow": "核心服务",
  "whyPillars": "FASMART 服务支柱",
  "whyPillarNetwork": "跨城市仓储与分支网络",
  "whyPillarNetworkCopy": "广州枢纽与印度尼西亚 6 个分支（泗水、雅加达、万隆、勿加泗、望加锡和棉兰）互联，助力全球配送。",
  "whyPillarSourcing": "智能采购与市场匹配",
  "whyPillarSourcingCopy": "结合 AI 技术与 Fasmart 的本地网络，匹配合适的供应商与买家。",
  "whyPillarQC": "双阶段质量控制（Dual QC）",
  "whyPillarQCCopy": "在起运地检验并在到货后复检，尽量降低规格不符的风险。",
  "whyPillarExecution": "端到端执行与高效客服",
  "whyPillarExecutionCopy": "负责采购、单证及门到门配送，提供清晰易查的进度更新。",
  "partnerStories": "合作伙伴故事",
  "partnerHeadingLead": "值得信赖",
  "partnerHeadingTail": "的每一次跨境运输",
  "partnerIntro": "与 Fasmart 一同成长的企业主、经销商和出口商亲身见证。",
  "partnerSourcingQuote": "从广州采购货物现在更有条理。Fasmart 的两阶段质检帮助我们收到更符合规格的货物。",
  "partnerSourcingRole": "电子产品商家",
  "partnerExportQuote": "我们发往中国的大宗商品从单证准备到清关都得到了全程支持，流程清晰可衡量。",
  "partnerExportRole": "大宗商品出口商",
  "partnerSupportQuote": "Fasmart 客服团队能快速回应每个问题。从广州仓库到目的地，运输状态始终清晰可查。",
  "partnerSupportRole": "物流经理",
  "testimonialNavigation": "见证导航",
  "testimonialNext": "下一条见证",
  "partnerSupplierChoiceQuote": "我们收到了多家供应商的选项，每家都有清楚的规格和报价，所以下单前更容易做决定。",
  "partnerSupplierChoiceRole": "采购负责人",
  "partnerPrinterPartsQuote": "下单打印机配件前，团队再次核对了零件编号和尺寸，让我们更有把握订到合适的配件。",
  "partnerPrinterPartsRole": "印刷耗材经销商",
  "partnerSeaFreightQuote": "我们的货量不足一整柜。团队对海运拼箱的解释帮助我们按实际货量安排发货。",
  "partnerSeaFreightRole": "家居用品零售商",
  "partnerAirFreightQuote": "急需补货时，团队说明了空运预计时效，让我们能在确认订单前安排好时间。",
  "partnerAirFreightRole": "网店经营者",
  "partnerSampleCheckQuote": "我们提供了样品照片和尺寸，团队用这些信息与供应商核对产品。",
  "partnerSampleCheckRole": "五金店经营者",
  "partnerWarrantyFollowUpQuote": "我们对一个零件有疑问时，团队帮忙向卖家转达，并解释了保修流程。",
  "partnerWarrantyFollowUpRole": "维修工坊经营者",
  "partnerBuyerRequirementsQuote": "准备出口报价前，团队询问了目的地和买家的用途，让我们更容易就规格达成一致。",
  "partnerBuyerRequirementsRole": "印度尼西亚供应商",
  "footerFollow": "关注 Fasmart",
  "footerFollowCopy": "了解 Fasmart 的服务动态和最新项目。",
  "quickNextTitle": "后续流程",
  "quickNextReply": "工作时间内 15–30 分钟内回复",
  "quickNextSpecialist": "与采购专员直接沟通",
  "quickNextNoSpam": "无垃圾信息或自动群发",
  "quickHoursLabel": "工作时间",
  "quickHoursValue": "周一至周五 09:00–17:00 WIB",
  "quickHubsLabel": "网点",
  "quickHubsValue": "广州及印尼 6 座城市网点"
}};
  let messages = {};
  let languageRequestId = 0;
  const localeTags = { en: 'en', id: 'id', zh: 'zh-Hans' };
  const page = document.body.dataset.page;
  const pageCopy = {
    home: { title: 'pageTitle', description: 'pageDescription' },
    import: { title: 'detailImportTitle', description: 'detailImportDescription' },
    portfolio: { title: 'importPortfolio', description: 'portfolioIntro' },
    export: { title: 'detailExportTitle', description: 'detailExportDescription' }
  }[page];
  const legacyRoutes = {
    '#panel-import': 'import/index.html',
    '#import-process': 'import/index.html#import-process',
    '#import-shipping': 'import/index.html#import-shipping',
    '#import-products': 'import/portfolio/index.html#portfolio',
    '#custom-hologram': 'import/portfolio/index.html#custom-hologram',
    '#import-faq': 'import/index.html#import-faq',
    '#panel-export': 'export/index.html',
    '#export-capabilities': 'export/index.html#export-capabilities',
    '#export-products': 'export/index.html#export-products',
    '#pumice-stone': 'export/index.html#pumice-stone',
    '#export-buyers': 'export/index.html#export-buyers'
  };
  const NEED = { import: 'needImport', hologram: 'needHologram', export: 'needExport' };
  const siteHeader = document.querySelector('.site-header');
  const header = document.querySelector('.site-header-inner');
  const nav = document.getElementById('site-nav');
  const navToggle = document.querySelector('.site-nav-toggle');
  const menus = [...nav.querySelectorAll('.site-menu')];
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const pageLinks = [...document.querySelectorAll('a[data-page-href]')];
  const needButtons = [...document.querySelectorAll('[data-need]')];
  const message = document.getElementById('f-msg');
  let locale = getInitialLanguage();
  let need = page === 'export' ? 'export' : 'import';
  let suggestedInquiry = '';

  function getInitialLanguage() {
    const requested = new URLSearchParams(window.location.search).get('lang');
    return Object.hasOwn(localeTags, requested) ? requested : 'en';
  }
  function localized(key) {
    return messages[key] ?? '';
  }
  async function loadMessages(language) {
    if (dictionaryCache[language]) return dictionaryCache[language];
    const url = new URL('../i18n/' + language + '.json', scriptUrl);
    const response = await fetch(url.href);
    if (!response.ok) throw new Error('Failed to load i18n dictionary: ' + language);
    const data = await response.json();
    dictionaryCache[language] = data;
    return data;
  }
  function localizedUrl(path) {
    const url = new URL(path, window.location.href);
    if (locale === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.set('lang', locale);
    return url.href;
  }
  function followLegacyLink() {
    if (page === 'import' && ['#import-products', '#custom-hologram'].includes(window.location.hash)) {
      const target = window.location.hash === '#import-products' ? '#portfolio' : window.location.hash;
      window.location.replace(localizedUrl('portfolio/index.html' + target));
      return;
    }
    if (page !== 'home') return;
    const destination = legacyRoutes[window.location.hash];
    if (destination) window.location.replace(localizedUrl(destination));
  }
  function setActive(buttons, key, value) {
    buttons.forEach(function (button) {
      const selected = button.dataset[key] === value;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  function showNeed(type) {
    need = type;
    setActive(needButtons, 'need', type);
    if(message) message.placeholder = localized(NEED[type]);
  }
  async function showLanguage(language) {
    const requestId = ++languageRequestId;
    let loaded;
    try {
      loaded = await loadMessages(language);
    } catch {
      return;
    }
    if (requestId !== languageRequestId) return;
    messages = loaded;
    locale = language;
    document.documentElement.lang = localeTags[locale];
    document.title = localized(pageCopy.title);
    document.querySelector('meta[name="description"]').content = localized(pageCopy.description);
    document.querySelector('meta[property="og:title"]').content = localized(pageCopy.title);
    document.querySelector('meta[property="og:description"]').content = localized(pageCopy.description);
    document.querySelectorAll('[data-t]').forEach(function (element) {
      element.textContent = localized(element.dataset.t);
    });
    document.querySelectorAll('[data-t-label]').forEach(function (element) {
      element.setAttribute('aria-label', localized(element.dataset.tLabel));
    });
    document.querySelectorAll('[data-t-placeholder]').forEach(function (element) {
      element.placeholder = localized(element.dataset.tPlaceholder);
    });
    document.querySelectorAll('[data-t-alt]').forEach(function (element) {
      element.alt = localized(element.dataset.tAlt);
    });
    pageLinks.forEach(function (link) {
      link.href = localizedUrl(link.dataset.pageHref);
    });
    setActive(languageButtons, 'language', locale);
    showNeed(need);
  }
  languageButtons.forEach(function (button) {
    button.addEventListener('click', async function () {
      await showLanguage(button.dataset.language);
      try { window.history.replaceState(null, '', localizedUrl(window.location.href)); } catch {}
    });
  });
  needButtons.forEach(function (button) {
    button.addEventListener('click', function () { showNeed(button.dataset.need); });
  });
  document.querySelectorAll('[data-set-need]').forEach(function (link) {
    link.addEventListener('click', function () {
      showNeed(link.dataset.setNeed);
      if (message && link.dataset.inquiryProduct && (!message.value.trim() || message.value === suggestedInquiry)) {
        suggestedInquiry = localized(link.dataset.inquiryProduct);
        message.value = suggestedInquiry;
      }
    });
  });
  const quickNeedButtons = [...document.querySelectorAll('#q-need [data-quick-need]')];
  quickNeedButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      setActive(quickNeedButtons, 'quickNeed', button.dataset.quickNeed);
    });
  });
  const quickInput = document.getElementById('q-wa');
  quickInput?.addEventListener('input', function () {
    const done = document.getElementById('quick-done');
    if (done) done.hidden = true;
  });
  document.getElementById('quick-form')?.addEventListener('submit', function (event) {
    event.preventDefault();
    const input = document.getElementById('q-wa');
    if (input && !input.reportValidity()) return;
    const phone = input?.value.trim() || '';
    const needKey = document.querySelector('#q-need .is-active')?.dataset.quickNeed;
    const label = needKey ? localized('quickRequest') + ' (' + localized(needKey) + ')' : localized('quickRequest');
    const text = label + ': ' + phone;
    const url = new URL('https://wa.me/6285810457888');
    url.searchParams.set('text', text);
    window.open(url.href, '_blank', 'noopener,noreferrer');
    document.getElementById('quick-done').hidden = false;
  });

  const portfolioToolbar = document.querySelector('.portfolio-toolbar');
  if (portfolioToolbar) {
    const filters = [...portfolioToolbar.querySelectorAll('[data-portfolio-filter]')];
    const products = [...document.querySelectorAll('[data-portfolio-product]')];
    const count = document.getElementById('portfolio-result-count');
    if (count) count.textContent = products.length;
    filters.forEach(function (button) {
      button.addEventListener('click', function () {
        const category = button.dataset.portfolioFilter;
        setActive(filters, 'portfolioFilter', category);
        let visible = 0;
        products.forEach(function (product) {
          const matches = category === 'portfolioAll' || product.dataset.portfolioProduct === category;
          product.hidden = !matches;
          if (matches) visible++;
        });
        if (count) count.textContent = visible;
      });
    });
    portfolioToolbar.hidden = false;
  }
  function importDraftBody(fields) {
    return fields.map(function ([key, id]) {
      const value = document.getElementById(id)?.value.trim();
      return value ? localized(key) + ': ' + value : null;
    }).filter(Boolean).join('\r\n');
  }

  function openImportDraft(subject, body) {
    window.location.href = 'mailto:hello@fasmart.id?subject=' + encodeURIComponent(localized(subject)) + '&body=' + encodeURIComponent(body);
  }

  document.getElementById('import-contact-form')?.addEventListener('submit', function (event) {
    event.preventDefault();
    const subject = page === 'portfolio' ? 'portfolioSubject' : 'serviceContactSubject';
    const body = importDraftBody([['fullName', 'f-name'], ['company', 'f-co'], ['email', 'f-mail'], ['whatsappPhone', 'f-wa'], ['message', 'f-msg']]);
    const whatsapp = event.submitter?.dataset.whatsapp;
    if (whatsapp) {
      const url = new URL(whatsapp);
      url.searchParams.set('text', localized(subject) + '\n\n' + body);
      window.location.href = url.href;
    } else {
      openImportDraft(subject, body);
    }
  });
  document.getElementById('import-callback-form')?.addEventListener('submit', function (event) {
    event.preventDefault();
    openImportDraft('serviceCallbackSubject', importDraftBody([['whatsappNumber', 'q-wa']]));
  });
  const HOME_SUBJECT = { import: 'importChina', hologram: 'hologram', export: 'exportIndonesia' };
  document.querySelector('#home-contact-form, #export-inquiry')?.addEventListener('submit', function (event) {
    event.preventDefault();
    const subject = HOME_SUBJECT[need] || 'contactUs';
    const body = importDraftBody([['fullName', 'f-name'], ['company', 'f-co'], ['email', 'f-mail'], ['whatsappPhone', 'f-wa'], ['message', 'f-msg']]);
    const whatsapp = event.submitter?.dataset.whatsapp;
    if (whatsapp) {
      const url = new URL(whatsapp);
      const messageText = body ? localized(subject) + '\n\n' + body : localized(subject);
      url.searchParams.set('text', messageText);
      window.open(url.href, '_blank', 'noopener,noreferrer');
    } else {
      openImportDraft(subject, body);
    }
  });
  const marqueeStage = document.getElementById('partner-marquee-stage');
  if (marqueeStage) {
    marqueeStage.querySelectorAll('.hm-marquee-track').forEach(function (track) {
      const group = track.querySelector('.hm-marquee-group');
      if (!group || track.children.length > 1) return;
      const clone = group.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  }
  const routeLedger = document.querySelector('body[data-page="import"] .imp-route-ledger');
  if (routeLedger) {
    const routeRows = [...routeLedger.querySelectorAll('.imp-route-row')];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let routeRaf = 0;

    function updateRouteTimeline() {
      routeRaf = 0;
      if (!routeRows.length) return;
      const vh = window.innerHeight || 800;
      const triggerY = vh * 0.58;
      const centers = routeRows.map(function (row) {
        const icon = row.querySelector('.imp-route-icon') || row;
        const rect = icon.getBoundingClientRect();
        return rect.top + rect.height / 2;
      });
      const lastRect = routeRows[routeRows.length - 1].getBoundingClientRect();
      const atBottom = lastRect.bottom <= vh * 0.92;

      let activeIdx = -1;
      for (let i = 0; i < centers.length; i += 1) {
        if (centers[i] <= triggerY) activeIdx = i;
      }
      if (atBottom) activeIdx = routeRows.length - 1;

      routeRows.forEach(function (row, idx) {
        row.classList.toggle('is-active', idx === activeIdx);
        row.classList.toggle('is-reached', idx < activeIdx);
        if (idx < routeRows.length - 1) {
          let progress = 0;
          if (atBottom || idx < activeIdx) {
            progress = 1;
          } else if (idx === activeIdx) {
            const span = centers[idx + 1] - centers[idx];
            progress = span > 0 ? Math.max(0, Math.min(1, (triggerY - centers[idx]) / span)) : 1;
          }
          if (reducedMotion.matches) progress = idx < activeIdx ? 1 : 0;
          row.style.setProperty('--seg-progress', progress.toFixed(4));
        }
      });
    }

    function scheduleRouteTimeline() {
      if (!routeRaf) routeRaf = window.requestAnimationFrame(updateRouteTimeline);
    }

    window.addEventListener('scroll', scheduleRouteTimeline, { passive: true });
    window.addEventListener('resize', scheduleRouteTimeline, { passive: true });
    updateRouteTimeline();
  }
  window.addEventListener('hashchange', followLegacyLink);
  showLanguage(locale);
  followLegacyLink();
})();

