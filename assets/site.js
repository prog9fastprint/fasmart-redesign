(function () {
  const messages = {
  "navBusiness": {
    "en": "Our Business",
    "id": "Bisnis Kami",
    "zh": "业务介绍"
  },
  "navWhy": {
    "en": "Why Fasmart",
    "id": "Kenapa Fasmart",
    "zh": "为何选择 Fasmart"
  },
  "locationsTitle":{"id":"Kontak dan Alamat Gudang | Fasmart","en":"Contact and Locations | Fasmart","zh":"联系方式与网点 | Fasmart"},
"locationsDesc":{"id":"Hubungi Fasmart melalui WhatsApp atau email dan temukan lokasi jaringan kami di Indonesia dan China.","en":"Contact Fasmart by WhatsApp or email and find our network in Indonesia and China.","zh":"通过 WhatsApp 或电子邮件联系 Fasmart，查看我们在印尼和中国的网点。"},
"contactName":{"id":"Hubungi Fasmart","en":"Contact Fasmart","zh":"联系 Fasmart"},
"visitNote":{"id":"Hubungi tim Fasmart sebelum berkunjung atau mengirim barang.","en":"Contact Fasmart before visiting or sending goods.","zh":"到访或寄货前请先联系 Fasmart。"},
"officeTime":{"id":"Senin–Jumat, 09.00–17.00 WIB","en":"Mon–Fri, 09:00–17:00 WIB","zh":"周一至周五 09:00–17:00 WIB"},
"netID":{"id":"Gudang Indonesia","en":"Warehouses in Indonesia","zh":"印尼仓库"},
"gzCity":{"id":"Guangzhou","en":"Guangzhou","zh":"广州"},
"gzAddress1":{"id":"Gudang 3 (Fasmart), Jl. Yuexi Utara No. 89,","en":"Warehouse 3 (Fasmart), No. 89 Yuexi North Road,","zh":"广东省广州市白云区同德街道"},
"gzAddress2":{"id":"Tongde, Distrik Baiyun, Guangzhou, Guangdong, China","en":"Tongde Subdistrict, Baiyun District, Guangzhou, Guangdong, China","zh":"粤溪北路 89 号仓库-3号仓 (Fasmart)"},
"netCN":{"id":"Gudang China","en":"Warehouse in China","zh":"中国仓库"},
"mapLabel":{"id":"Lihat peta","en":"View map","zh":"查看地图"},
"confirmAddr":{"id":"Konfirmasi alamat gudang","en":"Confirm warehouse address","zh":"确认仓库地址"},
"navContact": {
    "en": "Contact",
    "id": "Kontak",
    "zh": "联系我们"
  },
  "navImport": {
    "en": "Import",
    "id": "Impor",
    "zh": "进口"
  },
  "navExport": {
    "en": "Export",
    "id": "Ekspor",
    "zh": "出口"
  },
  "navMenu": {
    "en": "Menu",
    "id": "Menu",
    "zh": "菜单"
  },
  "navImportServices": {
    "en": "Import Services",
    "id": "Layanan Impor",
    "zh": "进口服务"
  },
  "navShipping": {
    "en": "Air & Sea Shipping",
    "id": "Pengiriman Udara & Laut",
    "zh": "空运与海运"
  },
  "navImportQuote": {
    "en": "Request an Import Quote",
    "id": "Minta Penawaran Impor",
    "zh": "获取进口报价"
  },
  "navExportServices": {
    "en": "Export Service",
    "id": "Layanan Ekspor",
    "zh": "出口服务"
  },
  "navBuyers": {
    "en": "International Buyers",
    "id": "Pembeli Internasional",
    "zh": "国际买家"
  },
  "navExportInquiry": {
    "en": "Send an Export Inquiry",
    "id": "Kirim Permintaan Ekspor",
    "zh": "提交出口询盘"
  },
  "navTouch": {
    "en": "Get in Touch",
    "id": "Hubungi Kami",
    "zh": "联系我们"
  },
  "mainNav": {
    "en": "Main navigation",
    "id": "Navigasi utama",
    "zh": "主导航"
  },
  "languageSelector": {
    "en": "Language",
    "id": "Bahasa",
    "zh": "语言"
  },
  "heroQuote":{"id":"Minta Penawaran","en":"Get a Quote","zh":"获取报价"}, "heroHeadingLead": {
    "en": "End-to-End Sourcing,",
    "id": "Jasa Impor, Titip Beli",
    "zh": "一站式采购、"
  },
  "heroHeadingTail": {
    "en": "Import & Export Solutions",
    "id": "dan Ekspor Terpadu",
    "zh": "进口与出口解决方案"
  },
  "heroIntro": {
    "en": "With 20 years of experience in import operations and warehouse support across China and Indonesia, Fasmart is your trusted partner for global trade and product sourcing",
    "id": "Berpengalaman 20 tahun dalam operasional impor dan dukungan gudang di China serta Indonesia, Fasmart adalah partner tepercaya Anda untuk perdagangan global dan pengadaan produk.",
    "zh": "凭借 20 年进口运营经验和中国、印度尼西亚两地的仓储支持，Fasmart 是您值得信赖的全球贸易和产品采购合作伙伴。"
  },
  "heroPhoto": {
    "en": "Container ship moored at a lit cargo terminal at night",
    "id": "Kapal kontainer bersandar di terminal kargo pada malam hari",
    "zh": "夜间停靠在灯火通明的货运码头的集装箱船"
  },
  "inquiryLabel": {
    "en": "Request a quote or send an inquiry",
    "id": "Minta penawaran atau kirim pertanyaan",
    "zh": "获取报价或提交询盘"
  },
  "tradeService": {
    "en": "Trade service",
    "id": "Layanan perdagangan",
    "zh": "贸易服务"
  },
  "importChina": {
    "en": "Import from China",
    "id": "Impor dari China",
    "zh": "从中国进口"
  },
  "exportIndonesia": {
    "en": "Export from Indonesia",
    "id": "Ekspor dari Indonesia",
    "zh": "从印度尼西亚出口"
  },
  "importQuestion": {
    "en": "What would you like to import?",
    "id": "Apa yang ingin Anda impor?",
    "zh": "您想进口什么产品？"
  },
  "importPlaceholder": {
    "en": "Product name or link",
    "id": "Nama atau tautan produk",
    "zh": "产品名称或链接"
  },
  "exportQuestion": {
    "en": "What are you looking to source from Indonesia?",
    "id": "Produk apa yang Anda cari dari Indonesia?",
    "zh": "您想从印度尼西亚采购什么产品？"
  },
  "exportPlaceholder": {
    "en": "Product and quantity",
    "id": "Produk dan jumlah",
    "zh": "产品及数量"
  },
  "importCapabilities": {
    "en": "Fasmart import capabilities",
    "id": "Keunggulan layanan impor Fasmart",
    "zh": "Fasmart 进口服务优势"
  },
  "networkHeading": {
    "en": "China–Indonesia Network",
    "id": "Jaringan China–Indonesia",
    "zh": "中国与印度尼西亚运营网络"
  },
  "networkCopy": {
    "en": "A warehouse in Guangzhou, China, and branches in six Indonesian cities.",
    "id": "Gudang di Guangzhou, China, serta cabang di enam kota di Indonesia.",
    "zh": "在中国广州设有仓库，在印度尼西亚六个城市设有分支机构。"
  },
  "experienceHeading": {
    "en": "Import Experience",
    "id": "Pengalaman Impor",
    "zh": "进口经验"
  },
  "experienceCopy": {
    "en": "Fasmart draws on about 20 years of import operations at Fastprint Group.",
    "id": "Fasmart didukung sekitar 20 tahun pengalaman operasional impor Fastprint Group.",
    "zh": "Fasmart 依托 Fastprint Group 约 20 年的进口运营经验。"
  },
  "sourcingHeading": {
    "en": "Sourcing to Delivery",
    "id": "Dari Pengadaan hingga Pengiriman",
    "zh": "从采购到交付"
  },
  "sourcingCopy": {
    "en": "We source products, inspect them in China and Indonesia, then arrange delivery.",
    "id": "Kami mencarikan produk, memeriksanya di China dan Indonesia, lalu mengatur pengiriman.",
    "zh": "我们负责采购产品，在中国和印度尼西亚进行质检，随后安排交付。"
  },
  "businessHeading": {
    "en": "Built for China Imports and Indonesian Exports.",
    "id": "Dirancang untuk Impor China dan Ekspor Indonesia.",
    "zh": "专注中国进口与印度尼西亚出口。"
  },
  "businessIntro": {
    "en": "Select a trade channel to explore Fasmart operations.",
    "id": "Pilih jalur layanan untuk melihat operasional Fasmart.",
    "zh": "选择贸易服务，了解 Fasmart 如何开展业务。"
  },
  "businessLines": {
    "en": "BUSINESS LINES",
    "id": "LINI BISNIS",
    "zh": "业务板块"
  },
  "brandImport": {
    "en": "FASMART IMPORT",
    "id": "FASMART IMPORT",
    "zh": "FASMART 进口"
  },
  "brandExport": {
    "en": "FASMART EXPORT",
    "id": "FASMART EXPORT",
    "zh": "FASMART 出口"
  },
  "fasmartImport": {
    "en": "Fasmart Import",
    "id": "Fasmart Impor",
    "zh": "Fasmart 进口"
  },
  "fasmartExport": {
    "en": "Fasmart Export",
    "id": "Fasmart Ekspor",
    "zh": "Fasmart 出口"
  },
  "businessImportIntro": {
    "en": "AI-assisted sourcing, two-stage QC, and air or sea freight from China to Indonesia.",
    "id": "Sourcing berbasis AI, QC dua tahap, serta pengiriman udara atau laut dari China ke Indonesia.",
    "zh": "提供 AI 辅助采购、两阶段质检，以及从中国到印度尼西亚的空运或海运。"
  },
  "businessExportIntro": {
    "en": "Connecting Indonesian commodities and products to China and international markets.",
    "id": "Menghubungkan komoditas dan produk Indonesia ke pasar China serta internasional.",
    "zh": "将印度尼西亚的大宗商品和产品连接至中国及国际市场。"
  },
  "importHeading": {
    "en": "Import made easy. We handle it all.",
    "id": "Impor lebih mudah, dari awal hingga barang tiba.",
    "zh": "简化进口流程，协助您从采购到收货。"
  },
  "importCopy": {
    "en": "Send us a product photo, name, or link. We find the right seller, send you a quote, buy the goods, check them, and coordinate delivery until they reach your door.",
    "id": "Kirim foto, nama, atau tautan produk. Kami mencarikan penjual, memberikan penawaran, membeli dan memeriksa barang, lalu mengatur pengiriman hingga sampai ke alamat Anda.",
    "zh": "请发送产品照片、名称或链接。我们协助寻找卖家、报价、购买、验货，并安排送货到您指定的地址。"
  },
  "importSourcing": {
    "en": "Supplier sourcing",
    "id": "Pencarian pemasok",
    "zh": "寻找供应商"
  },
  "importQC": {
    "en": "Two-stage quality checks",
    "id": "Pengecekan dua tahap",
    "zh": "两阶段验货"
  },
  "importFreight": {
    "en": "Sea or air freight",
    "id": "Pengiriman laut atau udara",
    "zh": "海运或空运"
  },
  "importWarranty": {
    "en": "Warranty claim support",
    "id": "Bantuan klaim garansi",
    "zh": "保修索赔协助"
  },
  "importExplore": {
    "en": "Explore Fasmart Import →",
    "id": "Jelajahi Fasmart Impor →",
    "zh": "了解 Fasmart 进口 →"
  },
  "importRequest": {
    "en": "Submit a Request",
    "id": "Ajukan Permintaan",
    "zh": "提交需求"
  },
  "freightNote": {
    "en": "Shipping estimates count from arrival at our Guangzhou warehouse. Service subject to terms.",
    "id": "Estimasi pengiriman dihitung sejak barang tiba di gudang Guangzhou. Syarat layanan berlaku.",
    "zh": "运输时效从货物抵达广州仓库起算，服务以条款为准。"
  },
  "importPhoto": {
    "en": "Real photo: Guangzhou warehouse / QC",
    "id": "Foto: gudang Guangzhou dan pemeriksaan barang",
    "zh": "图片：广州仓库与质检"
  },
  "byAir": {
    "en": "BY AIR",
    "id": "UDARA",
    "zh": "空运"
  },
  "airDays": {
    "en": "8–14 days",
    "id": "8–14 hari",
    "zh": "8–14 天"
  },
  "bySea": {
    "en": "BY SEA",
    "id": "LAUT",
    "zh": "海运"
  },
  "seaDays": {
    "en": "30–40 days",
    "id": "30–40 hari",
    "zh": "30–40 天"
  },
  "exportHeading": {
    "en": "Local Products, Global Opportunities.",
    "id": "Produk Lokal, Peluang Global.",
    "zh": "本地产品，全球机遇。"
  },
  "exportCopy": {
    "en": "Your sourcing and export partner in Indonesia. We help international buyers source quality Indonesian products and coordinate every step, from supplier to shipment.",
    "id": "Mitra pengadaan dan ekspor Anda di Indonesia. Kami membantu pembeli internasional mencari produk berkualitas serta mengoordinasikan proses dari pemasok hingga pengiriman.",
    "zh": "您在印度尼西亚的采购与出口合作伙伴。我们帮助国际买家采购优质的印度尼西亚产品，并协调从供应商到发货的各个环节。"
  },
  "exportSourcing":{"id":"Kebutuhan produk","en":"Product requirements","zh":"产品需求"},
  "exportSupplier":{"id":"Pemilihan pemasok","en":"Supplier selection","zh":"供应商筛选"},
  "exportQC":{"id":"Pemeriksaan sampel","en":"Sample review","zh":"样品确认"},
  "exportCoordination":{"id":"Persiapan pengiriman","en":"Shipment planning","zh":"出货准备"},
  "exportExplore": {
    "en": "Explore Fasmart Export →",
    "id": "Jelajahi Fasmart Ekspor →",
    "zh": "了解 Fasmart 出口 →"
  },
  "exportQuotation": {
    "en": "Request a Quotation",
    "id": "Minta Penawaran",
    "zh": "获取报价"
  },
  "exportPhoto": {
    "en": "Real photo: Indonesian export shipment",
    "id": "Foto: pengiriman ekspor dari Indonesia",
    "zh": "图片：印度尼西亚出口货运"
  },
  "exportAudience": {
    "en": "WHO WE WORK WITH",
    "id": "MITRA KAMI",
    "zh": "服务对象"
  },
  "buyerImporters": {
    "en": "Importers",
    "id": "Importir",
    "zh": "进口商"
  },
  "buyerDistributors": {
    "en": "Distributors",
    "id": "Distributor",
    "zh": "经销商"
  },
  "buyerWholesalers": {
    "en": "Wholesalers",
    "id": "Pedagang grosir",
    "zh": "批发商"
  },
  "buyerIndustry": {
    "en": "Industrial buyers",
    "id": "Pembeli industri",
    "zh": "工业采购商"
  },
  "exportAudienceTitle":{"id":"Pengadaan Batu Apung untuk Perdagangan dan Industri","en":"Pumice for Trade and Industry","zh":"贸易与工业用浮石采购"},
  "audTrade":{"id":"Importir dan perusahaan dagang","en":"Importers and trading companies","zh":"进口商和贸易公司"},
  "audTradeCopy":{"id":"Cocokkan spesifikasi dari pelanggan Anda dengan sampel batu apung dari pemasok Indonesia.","en":"Match your customers’ specifications to pumice samples from Indonesian suppliers.","zh":"根据客户的规格要求筛选印尼供应商的浮石样品。"},
  "audSale":{"id":"Distributor dan pedagang grosir","en":"Distributors and wholesalers","zh":"经销商和批发商"},
  "audSaleCopy":{"id":"Tentukan volume dan jenis kemasan sesuai kebutuhan jaringan distribusi Anda.","en":"Specify the volume and packaging your distribution network needs.","zh":"根据分销渠道需求确定采购量和包装方式。"},
  "audMake":{"id":"Produsen dan pembeli industri","en":"Manufacturers and industrial buyers","zh":"制造商和工业采购商"},
  "audMakeCopy":{"id":"Bandingkan ukuran dan mutu sampel dengan standar bahan baku di fasilitas produksi Anda.","en":"Compare particle sizes and grades against your production requirements.","zh":"对照生产原料标准，比较样品的粒径和等级。"},
  "buyerTrade": {
    "en": "Trading companies",
    "id": "Perusahaan dagang",
    "zh": "贸易公司"
  },
  "whyHeading": {
    "en": "We've done it ourselves for 20 years.",
    "id": "Pengalaman langsung selama dua dekade.",
    "zh": "二十年的一线进口经验。"
  },
  "whyIntro": {
    "en": "Fastprint Group has imported its own goods from China for about two decades. The warehouse, branches, and quality checks you use at Fasmart are the same ones we rely on every day.",
    "id": "Fastprint Group telah mengimpor barang dari China untuk kebutuhannya sendiri selama sekitar dua dekade. Gudang, jaringan cabang, dan prosedur pemeriksaan yang kami gunakan setiap hari juga mendukung layanan Fasmart.",
    "zh": "Fastprint Group 从中国进口自用货物已有约二十年。Fasmart 依托集团日常使用的仓库、分支机构与质检流程。"
  },
  "whyEndToEnd": {
    "en": "End-to-End Service",
    "id": "Layanan dari Awal hingga Akhir",
    "zh": "全流程服务"
  },
  "whyEndToEndCopy": {
    "en": "From finding the product to final delivery, one team handles every step.",
    "id": "Satu tim menangani setiap tahap, mulai dari pencarian produk hingga pengiriman ke alamat Anda.",
    "zh": "从寻找产品到最终交付，由同一团队协调每个环节。"
  },
  "whySourcing": {
    "en": "Smart Sourcing",
    "id": "Pengadaan Produk",
    "zh": "产品采购"
  },
  "whySourcingCopy": {
    "en": "We compare quality sellers to get you competitive prices.",
    "id": "Kami membandingkan penjual tepercaya untuk mendapatkan harga yang kompetitif.",
    "zh": "我们比较优质卖家的报价，帮助您获得有竞争力的价格。"
  },
  "whyQC": {
    "en": "Two-Stage Quality Check",
    "id": "Pemeriksaan Kualitas Dua Tahap",
    "zh": "两阶段质量检查"
  },
  "whyQCCopy": {
    "en": "Goods are checked at our China warehouse and again in Indonesia.",
    "id": "Barang diperiksa di gudang China, lalu diperiksa kembali di Indonesia.",
    "zh": "货物先在中国仓库验货，抵达印度尼西亚后再次检查。"
  },
  "whyRequests": {
    "en": "Flexible Requests",
    "id": "Permintaan Fleksibel",
    "zh": "灵活的采购需求"
  },
  "whyRequestsCopy": {
    "en": "Custom imports for a wide range of products, subject to terms.",
    "id": "Impor sesuai permintaan untuk berbagai jenis produk. Syarat layanan berlaku.",
    "zh": "可根据需求进口各类产品，具体以服务条款为准。"
  },
  "whyNetwork": {
    "en": "Our Own Network",
    "id": "Jaringan Kami Sendiri",
    "zh": "自有运营网络"
  },
  "whyNetworkCopy": {
    "en": "A warehouse in Guangzhou and branches across six Indonesian cities.",
    "id": "Gudang di Guangzhou dan cabang di enam kota di Indonesia.",
    "zh": "在广州设有仓库，在印度尼西亚六个城市设有分支机构。"
  },
  "whySupport": {
    "en": "Responsive Support",
    "id": "Dukungan Responsif",
    "zh": "及时响应的服务"
  },
  "whySupportCopy": {
    "en": "Clear updates and real people to talk to, from request to delivery.",
    "id": "Dapatkan kabar terbaru dan hubungi tim kami sejak pengajuan hingga pengiriman.",
    "zh": "从提出需求到收到货物，您可以随时了解进度并与团队沟通。"
  },
  "whyTermsHeading": {
    "en": "Clear about what we promise, and what we don't.",
    "id": "Ketentuan layanan yang jelas.",
    "zh": "服务承诺与条款清晰透明。"
  },
  "whyTerms": {
    "en": "No \"lowest price\" claims · Warranty follows seller terms · Estimates, not guarantees",
    "id": "Kami memberikan penawaran harga, garansi mengikuti ketentuan penjual, dan waktu pengiriman bersifat perkiraan.",
    "zh": "价格以报价为准，保修以卖家条款为准，运输时间为预计时效。"
  },
  "contactUs": {
    "en": "Contact Us",
    "id": "Hubungi Kami",
    "zh": "联系我们"
  },
  "contactHeading": {
    "en": "Let's talk about your trade.",
    "id": "Mari bahas kebutuhan perdagangan Anda.",
    "zh": "聊聊您的贸易需求。"
  },
  "contactIntro": {
    "en": "Free consultation. We'll route your message to the right team.",
    "id": "Konsultasi gratis. Kami akan meneruskan pesan Anda ke tim terkait.",
    "zh": "提供免费咨询。我们会将您的消息转交给相应团队。"
  },
  "quickRequest": {
    "en": "QUICK REQUEST",
    "id": "PERMINTAAN CEPAT",
    "zh": "快速咨询"
  },
  "quickHeading": {
    "en": "In a hurry? Leave your number.",
    "id": "Tinggalkan nomor Anda agar kami bisa menghubungi Anda.",
    "zh": "请留下您的联系方式。"
  },
  "quickCopy": {
    "en": "We'll reach out on WhatsApp within business hours.",
    "id": "Kami akan menghubungi Anda via WhatsApp pada jam kerja.",
    "zh": "我们会在工作时间通过 WhatsApp 联系您。"
  },
  "quickDone": {
    "en": "✓ Thanks! Our team will contact you shortly.",
    "id": "✓ Terima kasih! Tim kami akan segera menghubungi Anda.",
    "zh": "✓ 谢谢！我们的团队会尽快联系您。"
  },
  "whatsappNumber": {
    "en": "WhatsApp number",
    "id": "Nomor WhatsApp",
    "zh": "WhatsApp 号码"
  },
  "callBack": {
    "en": "Call Me Back",
    "id": "Hubungi Saya",
    "zh": "请联系我"
  },
  "email": {
    "en": "Email",
    "id": "Email",
    "zh": "电子邮件"
  },
  "sendHeading": {
    "en": "Send us a message",
    "id": "Kirim pesan kepada kami",
    "zh": "给我们留言"
  },
  "interest": {
    "en": "I'm interested in",
    "id": "Saya tertarik dengan",
    "zh": "我感兴趣的服务"
  },
  "hologram": {
    "en": "Custom Hologram",
    "id": "Hologram Kustom",
    "zh": "定制防伪全息贴"
  },
  "fullName": {
    "en": "Full name",
    "id": "Nama lengkap",
    "zh": "姓名"
  },
  "yourName": {
    "en": "Your name",
    "id": "Nama Anda",
    "zh": "您的姓名"
  },
  "company": {
    "en": "Company",
    "id": "Perusahaan",
    "zh": "公司"
  },
  "companyName": {
    "en": "Company name",
    "id": "Nama perusahaan",
    "zh": "公司名称"
  },
  "optional": {
    "en": "(optional)",
    "id": "(opsional)",
    "zh": "（可选）"
  },
  "whatsappPhone": {
    "en": "WhatsApp / phone",
    "id": "WhatsApp / telepon",
    "zh": "WhatsApp / 电话"
  },
  "message": {
    "en": "Message",
    "id": "Pesan",
    "zh": "留言"
  },
  "needImport": {
    "en": "Tell us what you want to import, or paste the product link",
    "id": "Jelaskan barang yang ingin Anda impor, atau tempel tautannya",
    "zh": "请说明您想进口的产品，或粘贴产品链接"
  },
  "needHologram": {
    "en": "Size, quantity, and your logo or design",
    "id": "Ukuran, jumlah, serta logo atau desain Anda",
    "zh": "尺寸、数量以及您的标识或设计图"
  },
  "needExport": {
    "en": "Product, specification, quantity, and destination port",
    "id": "Produk, spesifikasi, jumlah, dan pelabuhan tujuan",
    "zh": "产品、规格、数量及目的港"
  },
  "sendMessage": {
    "en": "Send Message",
    "id": "Kirim Pesan",
    "zh": "发送留言"
  },
  "whatsappChat": {
    "en": "Chat on WhatsApp",
    "id": "Chat via WhatsApp",
    "zh": "通过 WhatsApp 联系"
  },
  "privacyLead": {
    "en": "By sending, you agree to our",
    "id": "Dengan mengirim pesan, Anda menyetujui",
    "zh": "发送即表示您同意我们的"
  },
  "privacy": {
    "en": "Privacy Policy",
    "id": "Kebijakan Privasi",
    "zh": "隐私政策"
  },
  "footerTagline": {
    "en": "Connecting Global Markets.",
    "id": "Menghubungkan Pasar Global.",
    "zh": "连接全球市场。"
  },
  "footerAbout": {
    "en": "A Fastprint Group business unit for international trade.",
    "id": "Unit bisnis Fastprint Group di bidang perdagangan internasional.",
    "zh": "Fastprint Group 旗下国际贸易业务部门。"
  },
  "terms": {
    "en": "Terms of Service",
    "id": "Ketentuan Layanan",
    "zh": "服务条款"
  },
  "footerNetwork": {
    "en": "Network",
    "id": "Jaringan",
    "zh": "运营网络"
  },
  "footerCountryChina": {
    "en": "China",
    "id": "China",
    "zh": "中国"
  },
  "footerCountryIndonesia": {
    "en": "Indonesia",
    "id": "Indonesia",
    "zh": "印度尼西亚"
  },
  "footerGuangzhou": {
    "en": "Guangzhou",
    "id": "Guangzhou",
    "zh": "广州"
  },
  "footerCitiesOne": {
    "en": "Surabaya · Jakarta · Bandung",
    "id": "Surabaya · Jakarta · Bandung",
    "zh": "泗水 · 雅加达 · 万隆"
  },
  "footerCitiesTwo": {
    "en": "Bekasi · Makassar · Medan",
    "id": "Bekasi · Makassar · Medan",
    "zh": "勿加泗 · 望加锡 · 棉兰"
  },
  "copyright": {
    "en": "© 2026 Fasmart · Part of Fastprint Group",
    "id": "© 2026 Fasmart · Bagian dari Fastprint Group",
    "zh": "© 2026 Fasmart · Fastprint Group 旗下业务"
  },
  "pageTitle": {
    "en": "Fasmart | Import from China & Export from Indonesia",
    "id": "Fasmart | Impor dari China & Ekspor dari Indonesia",
    "zh": "Fasmart｜中国进口与印度尼西亚出口服务"
  },
  "pageDescription": {
    "en": "Fasmart is an Indonesian import and export company. We help you import from China and export from Indonesia, end to end, with a warehouse in Guangzhou and branches in six Indonesian cities.",
    "id": "Fasmart membantu impor dari China ke Indonesia dan mengembangkan ekspor produk Indonesia. Didukung gudang di Guangzhou serta cabang di enam kota Indonesia.",
    "zh": "Fasmart 提供中国至印度尼西亚的进口服务，并发展印度尼西亚产品出口业务。我们在广州设有仓库，在印度尼西亚六个城市设有分支机构。"
  },
  "importProcess": {
    "en": "How Import Works",
    "id": "Cara Kerja Impor",
    "zh": "进口流程"
  },
  "importStep1": {
    "en": "Share your requirements",
    "id": "Sampaikan kebutuhan Anda",
    "zh": "提交产品需求"
  },
  "importStep1Copy": {
    "en": "Send the product name, photo, specifications, or link.",
    "id": "Kirim nama, foto, spesifikasi, atau tautan produk.",
    "zh": "提供产品名称、照片、规格或链接。"
  },
  "importStep2": {
    "en": "Sourcing & quotation",
    "id": "Pencarian produk dan penawaran",
    "zh": "采购与报价"
  },
  "importStep2Copy": {
    "en": "We compare suppliers and prepare a quote based on your requirements.",
    "id": "Kami membandingkan pemasok dan menyiapkan penawaran sesuai kebutuhan Anda.",
    "zh": "我们比较供应商，并按您的需求准备报价。"
  },
  "importStep3": {
    "en": "Approve, choose shipping & purchase",
    "id": "Setujui penawaran, pilih pengiriman & beli",
    "zh": "确认报价、选择运输并采购"
  },
  "importStep3Copy": {
    "en": "Once you approve the quote, choose sea LCL or air freight. We then arrange the purchase.",
    "id": "Setelah penawaran disetujui, pilih via laut LCL atau udara. Fasmart lalu memproses pembelian.",
    "zh": "确认报价后，选择海运拼箱或空运。Fasmart 随后安排采购。"
  },
  "importStep4": {
    "en": "Quality check in China",
    "id": "Pemeriksaan kualitas di China",
    "zh": "中国仓库质检"
  },
  "importStep4Copy": {
    "en": "We check the goods when they arrive at our Guangzhou warehouse.",
    "id": "Kami memeriksa barang saat tiba di gudang Guangzhou.",
    "zh": "货物抵达广州仓库后，我们会进行检查。"
  },
  "importStep5": {
    "en": "Ship from Guangzhou",
    "id": "Kirim dari Guangzhou",
    "zh": "从广州发货"
  },
  "importStep5Copy": {
    "en": "After the warehouse check, we ship the goods using the method you selected.",
    "id": "Setelah pemeriksaan di gudang, barang dikirim melalui jalur yang sudah dipilih.",
    "zh": "仓库验货后，按您已选定的方式发货。"
  },
  "importStep6": {
    "en": "Quality check in Indonesia",
    "id": "Pemeriksaan kualitas di Indonesia",
    "zh": "印度尼西亚复检"
  },
  "importStep6Copy": {
    "en": "We check the goods again according to your service terms.",
    "id": "Kami memeriksa ulang barang sesuai ketentuan layanan.",
    "zh": "按服务条款再次检查货物。"
  },
  "importStep7": {
    "en": "Delivery",
    "id": "Pengiriman ke alamat Anda",
    "zh": "交付"
  },
  "importStep7Copy": {
    "en": "We forward the goods to your delivery address.",
    "id": "Kami meneruskan barang ke alamat pengiriman Anda.",
    "zh": "我们将货物送至您指定的地址。"
  },
  "importShowcase": {
    "en": "Product Showcase",
    "id": "Katalog Produk Impor",
    "zh": "进口产品展示"
  },
  "catalogIntro": {
    "en": "Browse past imports, planned arrivals, and custom orders. Confirm availability with our team.",
    "id": "Lihat contoh produk yang pernah diimpor, rencana kedatangan, dan pesanan kustom. Konfirmasi ketersediaan dengan tim kami.",
    "zh": "查看过往进口产品、计划到货产品及定制订单。请与团队确认供货情况。"
  },
  "catalogSearch": {
    "en": "Search products",
    "id": "Cari produk",
    "zh": "搜索产品"
  },
  "catalogCategory": {
    "en": "Category",
    "id": "Kategori",
    "zh": "类别"
  },
  "catalogAllCategories": {
    "en": "All categories",
    "id": "Semua kategori",
    "zh": "所有类别"
  },
  "catalogStatus": {
    "en": "Status",
    "id": "Status",
    "zh": "状态"
  },
  "catalogAllStatuses": {
    "en": "All statuses",
    "id": "Semua status",
    "zh": "所有状态"
  },
  "catalogProduct": {
    "en": "Product",
    "id": "Produk",
    "zh": "产品"
  },
  "catalogAction": {
    "en": "Inquiry",
    "id": "Pengajuan",
    "zh": "咨询"
  },
  "catalogAsk": {
    "en": "Ask about this product",
    "id": "Tanyakan produk ini",
    "zh": "咨询此产品"
  },
  "catalogEmpty": {
    "en": "No products match these filters.",
    "id": "Tidak ada produk yang cocok dengan filter ini.",
    "zh": "没有符合筛选条件的产品。"
  },
  "catalogCustomAsk": {
    "en": "Request a Custom Import",
    "id": "Ajukan Impor Kustom",
    "zh": "提交定制进口需求"
  },
  "catElectronics": {
    "en": "Electronics",
    "id": "Elektronik",
    "zh": "电子产品"
  },
  "catLifestyle": {
    "en": "Lifestyle",
    "id": "Gaya Hidup",
    "zh": "生活用品"
  },
  "catMachinery": {
    "en": "Machinery & Equipment",
    "id": "Mesin & Peralatan",
    "zh": "机械与设备"
  },
  "catFB": {
    "en": "Food & Beverage Equipment",
    "id": "Peralatan Makanan & Minuman",
    "zh": "餐饮设备"
  },
  "catAutomotive": {
    "en": "Automotive",
    "id": "Otomotif",
    "zh": "汽车配件"
  },
  "catCustom": {
    "en": "Custom",
    "id": "Kustom",
    "zh": "定制产品"
  },
  "statusImported": {
    "en": "Previously Imported",
    "id": "Pernah Diimpor",
    "zh": "曾进口"
  },
  "statusStock": {
    "en": "Confirm Stock",
    "id": "Konfirmasi Stok",
    "zh": "库存待确认"
  },
  "statusIncoming": {
    "en": "Planned Arrival",
    "id": "Rencana Kedatangan",
    "zh": "计划到货"
  },
  "statusCustom": {
    "en": "Custom Order",
    "id": "Pesanan Kustom",
    "zh": "定制订单"
  },
  "productSpeaker": {
    "en": "KEF LSX-I Speaker",
    "id": "Speaker KEF LSX-I",
    "zh": "KEF LSX-I 音箱"
  },
  "productIMac": {
    "en": "iMac 5K Monitor Conversion",
    "id": "Modifikasi iMac jadi Monitor 5K",
    "zh": "iMac 5K 显示器改装"
  },
  "productMagazine": {
    "en": "Vogue F4 Magazine + Photocard",
    "id": "Majalah Vogue F4 + Photocard",
    "zh": "Vogue F4 杂志及小卡"
  },
  "productMojo": {
    "en": "Mojo Carrot Plush + Bag",
    "id": "Boneka Mojo Carrot + Tas",
    "zh": "Mojo Carrot 毛绒玩具及袋子"
  },
  "productScaleSmall": {
    "en": "Shinko Gold Scale 2000 g / 0.01 g",
    "id": "Timbangan Emas Shinko 2000 g / 0,01 g",
    "zh": "Shinko 黄金秤 2000 克 / 0.01 克"
  },
  "productScaleLarge": {
    "en": "Shinko Gold Scale 3000 g / 0.01 g",
    "id": "Timbangan Emas Shinko 3000 g / 0,01 g",
    "zh": "Shinko 黄金秤 3000 克 / 0.01 克"
  },
  "productSealer": {
    "en": "Deli Vacuum Sealer",
    "id": "Mesin Vacuum Sealer Deli",
    "zh": "Deli 真空封口机"
  },
  "productGrill": {
    "en": "1.6 m Cart + 1.4 m Steel BBQ Grill",
    "id": "Gerobak 1,6 m + Panggangan BBQ Baja 1,4 m",
    "zh": "1.6 米推车及 1.4 米钢制烧烤炉"
  },
  "productOilMachine": {
    "en": "45 L Oil Filtration Machine",
    "id": "Mesin Filter Minyak 45 L",
    "zh": "45 升滤油机"
  },
  "productOilPaper": {
    "en": "Oil Filter Paper",
    "id": "Kertas Filter Minyak",
    "zh": "滤油纸"
  },
  "productSteering": {
    "en": "Power Steering for 2011 Honda CR-V",
    "id": "Power Steering Honda CR-V 2011",
    "zh": "2011 款本田 CR-V 助力转向配件"
  },
  "productTire": {
    "en": "Bridgestone Tire 245/50R20 102V",
    "id": "Ban Bridgestone 245/50R20 102V",
    "zh": "普利司通轮胎 245/50R20 102V"
  },
  "holoDetail": {
    "en": "Custom hologram seals for product authentication. Share a design or reference, the size, quantity, and how you plan to use the seal.",
    "id": "Segel hologram kustom untuk membantu verifikasi keaslian produk. Kirim desain atau referensi, ukuran, jumlah, dan tujuan penggunaannya.",
    "zh": "定制全息防伪贴有助于验证产品真伪。请提供设计或参考、尺寸、数量及用途。"
  },
  "holoQuoteCopy": {
    "en": "Your quote confirms materials, hologram effects, minimum order quantities, design fees, and production estimates.",
    "id": "Penawaran mencantumkan bahan, efek hologram, minimum pesanan, biaya desain, serta estimasi produksi.",
    "zh": "报价将确认材料、全息效果、最小起订量、设计费用及预计生产时间。"
  },
  "holoRequest": {
    "en": "Request Custom Holograms",
    "id": "Ajukan Hologram Kustom",
    "zh": "咨询定制全息贴"
  },
  "importFaq": {
    "en": "Import FAQ",
    "id": "FAQ Impor",
    "zh": "进口常见问题"
  },
  "faq1": {
    "en": "Can I import any product?",
    "id": "Apakah semua produk bisa diimpor?",
    "zh": "所有产品都可以进口吗？"
  },
  "faq1Copy": {
    "en": "Eligibility depends on the product, applicable regulations, and service terms. We check before providing a quote.",
    "id": "Kelayakan bergantung pada jenis produk, peraturan yang berlaku, dan ketentuan layanan. Kami memeriksanya sebelum memberikan penawaran.",
    "zh": "是否可进口取决于产品类型、适用法规和服务条款。我们会在报价前核实。"
  },
  "faq2": {
    "en": "Do I need a product link?",
    "id": "Apakah perlu mengirim tautan produk?",
    "zh": "必须提供产品链接吗？"
  },
  "faq2Copy": {
    "en": "A name, photo, or specifications are enough to get started. A link can speed up the search.",
    "id": "Nama, foto, atau spesifikasi produk cukup untuk memulai. Tautan dapat mempercepat pencarian.",
    "zh": "可先提供产品名称、照片或规格。链接有助于加快查找。"
  },
  "faq3": {
    "en": "How do I get an import quote?",
    "id": "Bagaimana cara mendapat penawaran impor?",
    "zh": "如何获取进口报价？"
  },
  "faq3Copy": {
    "en": "Share your requirements and quantity. We prepare a quote after confirming the product details.",
    "id": "Sampaikan kebutuhan dan jumlah. Kami menyiapkan penawaran setelah mengonfirmasi detail produk.",
    "zh": "请提供需求和数量。我们确认产品详情后会准备报价。"
  },
  "faq4": {
    "en": "How long does shipping take?",
    "id": "Berapa lama pengirimannya?",
    "zh": "运输需要多长时间？"
  },
  "faq4Copy": {
    "en": "Air freight is estimated at 8–14 days and sea freight at 30–40 days. The quote confirms when the estimate starts.",
    "id": "Estimasi udara 8–14 hari dan laut 30–40 hari. Waktu mulai perhitungan dikonfirmasi dalam penawaran.",
    "zh": "空运预计 8–14 天，海运预计 30–40 天。报价会说明预计时效的起算时间。"
  },
  "faq5": {
    "en": "What if there is an issue with my order?",
    "id": "Bagaimana jika pesanan bermasalah?",
    "zh": "如果订单出现问题怎么办？"
  },
  "faq5Copy": {
    "en": "We can help coordinate warranty requests with the seller. Coverage follows the seller’s terms.",
    "id": "Kami bisa membantu mengoordinasikan klaim garansi kepada penjual. Cakupan mengikuti ketentuan penjual.",
    "zh": "我们可协助向卖家提出保修申请。保修范围以卖家条款为准。"
  },
  "exportCapabilities":{"id":"Proses Ekspor Batu Apung","en":"Pumice Export Process","zh":"浮石出口流程"},
  "exportDevelopment":{"id":"Layanan Fasmart","en":"Fasmart services","zh":"Fasmart 服务"},
  "exportDevelopmentCopy":{"id":"Fasmart sedang menyiapkan layanan ekspor batu apung. Ketersediaan produk dan jadwal pengiriman perlu dikonfirmasi dengan pemasok untuk setiap pesanan.","en":"Fasmart is preparing its pumice export service. Product availability and shipping dates require supplier confirmation for each order.","zh":"Fasmart 正在筹备浮石出口服务。每笔订单的供货情况和发货日期均需与供应商确认。"},
  "exportSourceCopy":{"id":"Sampaikan penggunaan batu apung, ukuran butir, dan jumlah yang Anda butuhkan.","en":"Tell us your intended use, particle size and order quantity.","zh":"请说明用途、粒径和采购量。"},
  "exportSupplierCopy":{"id":"Fasmart meninjau pemasok di Indonesia berdasarkan spesifikasi dan kapasitas pasokan.","en":"Fasmart reviews Indonesian suppliers against your specifications and volume needs.","zh":"Fasmart 根据规格和供货能力筛选印尼供应商。"},
  "exportQualityCopy":{"id":"Sepakati ukuran dan mutu sampel sebagai acuan pemeriksaan sebelum pengiriman.","en":"Agree on sample size and grade as a reference for pre-shipment checks.","zh":"商定样品粒径和等级，作为发货前检验的依据。"},
  "exportShipmentCopy":{"id":"Konfirmasikan kemasan, dokumen ekspor, dan jadwal pengiriman ke pelabuhan tujuan.","en":"Confirm packaging, export documents and the shipping schedule to the destination port.","zh":"确认包装、出口文件及运往目的港的发货计划。"},
  "exportPortfolio": {
    "en":  "Explore Pumice Stone",
    "id":  "Lihat Batu Apung",
    "zh":  "了解浮石"
},
  "exportPortfolioCopy": {
    "en": "We’re developing a portfolio of Indonesian products for international buyers. Pumice stone is our first pilot product.",
    "id": "Kami sedang mengembangkan portofolio produk Indonesia untuk pembeli internasional. Batu apung menjadi produk pilot pertama.",
    "zh": "我们正在面向国际买家发展印度尼西亚产品组合，浮石是首个试点产品。"
  },
  "pumice": {
    "en": "Indonesian Pumice Export",
    "id": "Ekspor Batu Apung Indonesia",
    "zh": "印尼浮石出口"
  },
  "realSample":{"en":"Actual sample","id":"Sampel asli","zh":"实物样品"},
"sampleLabel":{"id":"Bandingkan ukuran butir","en":"Compare particle sizes","zh":"对比样品粒径"},
"gradeIntro":{"en":"Ready to export premium Indonesian pumice stone for denim stone washing, construction, growing media, and water filtration. Submit your requirements and request a quote now.","id":"Siap ekspor pasokan batu apung Indonesia terbaik untuk stone washing denim/jeans, kebutuhan konstruksi, media tanam, dan filtrasi air. Informasikan detail kebutuhan Anda dan buat penawaran sekarang.","zh":"我们可出口优质印尼浮石，适用于牛仔布石洗、建筑、栽培基质和水过滤。请提交您的具体需求，立即索取报价。"},
  "galleryEyebrow": {"en":"Graded export samples","id":"Sampel ekspor berdasarkan ukuran","zh":"出口粒径样品"},
  "galleryHeading": {"en":"Pumice Sample Gallery","id":"Galeri Sampel Batu Apung","zh":"浮石样品展"},
  "galleryIntro": {"en":"Compare six photographed sample sizes and review key checks for denim stone washing, construction, growing media, and water filtration.","id":"Bandingkan foto enam ukuran dan lihat hal yang perlu diperiksa untuk stone washing denim, konstruksi, media tanam, dan filtrasi air.","zh":"对比六种实物样品粒径，了解牛仔布石洗、建筑、栽培基质和水过滤的主要测试项目。"},
  "galleryDenimEyebrow": {"en":"Garment and denim laundry","id":"Pencucian garmen dan denim","zh":"服装与牛仔水洗"},
  "galleryDenim": {"en":"Denim Stone Washing","id":"Stone Washing Denim","zh":"牛仔布石洗"},
  "galleryDenimCopy": {"en":"In a wash trial, check for an even finish, stone wear, and any damage to the denim.","id":"Saat uji pencucian, periksa keseragaman hasil, keausan batu, dan kerusakan pada denim.","zh":"水洗试验时，检查磨洗效果是否均匀、浮石的磨损程度以及牛仔布是否受损。"},
  "galleryWashChecks": {"en":"Wash trial checks","id":"Pemeriksaan uji pencucian","zh":"水洗试验检查项目"},
  "galleryWashFinish": {"en":"Wash finish","id":"Hasil pencucian","zh":"水洗效果"},
  "galleryWashFinishCopy": {"en":"Compare the abrasion effect and consistency across the fabric.","id":"Bandingkan efek abrasi dan keseragaman hasil pada kain.","zh":"比较织物表面的磨洗效果及其均匀性。"},
  "galleryBreakdown": {"en":"Stone breakdown","id":"Pecahan batu","zh":"浮石破碎"},
  "galleryBreakdownCopy": {"en":"Check how much the stones chip or break down and how much dust or residue remains.","id":"Periksa seberapa banyak batu pecah serta debu atau residu yang tersisa.","zh":"检查浮石的破碎程度及残留粉尘或碎屑。"},
  "galleryFabric": {"en":"Fabric condition","id":"Kondisi kain","zh":"织物状况"},
  "galleryFabricCopy": {"en":"Check for unwanted fabric damage with your denim and equipment.","id":"Periksa risiko kerusakan kain pada denim dan peralatan yang Anda gunakan.","zh":"使用实际牛仔布和设备测试，检查是否出现织物损伤。"},
  "galleryGuide": {"en":"Read application guide","id":"Baca panduan penggunaan","zh":"阅读应用指南"},
  "galleryOther": {"en":"Other industrial and horticultural samples","id":"Sampel industri dan hortikultura lainnya","zh":"其他工业与园艺样品"},
  "galleryBefore": {"en":"Before ordering","id":"Sebelum memesan","zh":"订购前"},
  "galleryBeforeCopy": {"en":"Confirm the grade and sizing tolerance with a sample tested in your process.","id":"Pastikan ukuran dan toleransinya dengan menguji sampel dalam proses Anda.","zh":"通过实际工艺的样品试验确认粒径等级与允许偏差。"},
  "galleryClose": {"en":"Close","id":"Tutup","zh":"关闭"},
  "galleryHeroAlt": {"en":"Close-up of Indonesian pumice stones","id":"Tampilan dekat batu apung Indonesia","zh":"印尼浮石特写"},
  "galleryEnlarge": {"en":"Enlarge sample photo","id":"Perbesar foto sampel","zh":"放大样品照片"},
  "galleryPhotoLabel": {"en":"Actual sample","id":"Foto asli","zh":"实物照片"},
  "galleryExploreIndustry": {"en":"Explore by industry","id":"Jelajahi berdasarkan industri","zh":"按行业浏览"},
  "galleryLinkDenim": {"en":"Denim","id":"Denim","zh":"牛仔布石洗"},
  "galleryLinkConstruction": {"en":"Construction","id":"Konstruksi","zh":"建筑"},
  "galleryLinkGrowing": {"en":"Growing media","id":"Media tanam","zh":"栽培基质"},
  "galleryLinkFiltration": {"en":"Filtration","id":"Filtrasi","zh":"过滤"},
  "galleryExplore": {"en":"Explore Sample","id":"Lihat Sampel","zh":"查看样品"},
  "galleryGrowing": {"en":"Growing media","id":"Media tanam","zh":"栽培基质"},
  "galleryGrowingCopy": {"en":"For bonsai or succulent mixes, check how this particle size affects aeration and water retention.","id":"Untuk media bonsai atau sukulen, cek pengaruh ukuran butir terhadap aerasi dan kemampuan menahan air.","zh":"在盆景或多肉植物配方中，检查该粒径对透气性和保水性的影响。"},
  "galleryAquarium": {"en":"Aquarium and pond biofiltration","id":"Biofiltrasi akuarium dan kolam","zh":"水族箱与池塘生物过滤"},
  "galleryAquariumCopy": {"en":"For a filter chamber, check particle retention, water flow and how much dust remains after rinsing.","id":"Periksa apakah butiran tertahan di ruang filter, aliran air lancar, dan berapa banyak debu tersisa setelah dibilas.","zh":"检查滤仓对颗粒的拦截、水流通畅性及冲洗后的残留粉尘。"},
  "galleryHorticulture": {"en":"Horticulture","id":"Hortikultura","zh":"园艺"},
  "galleryHorticultureCopy": {"en":"For soilless mixes, test moisture retention and check how consistently the particles hold their size.","id":"Untuk media tanpa tanah, uji kemampuan menahan air dan kestabilan ukuran butir.","zh":"在无土栽培配方中测试保水性和颗粒尺寸的稳定性。"},
  "galleryConstruction": {"en":"Lightweight construction","id":"Konstruksi ringan","zh":"轻质建筑材料"},
  "galleryConstructionCopy": {"en":"When evaluating a lightweight aggregate, test absorption and its effect on the mix and strength.","id":"Saat menilai agregat ringan, uji daya serap serta pengaruhnya terhadap campuran dan kekuatan.","zh":"评估轻质骨料时，测试吸水性及其对配合比和强度的影响。"},
  "galleryPond": {"en":"Pond biofiltration","id":"Biofiltrasi kolam","zh":"池塘生物过滤"},
  "galleryPondCopy": {"en":"When evaluating a coarser filter medium, check that it fits the chamber and allows the intended flow.","id":"Untuk media filter yang lebih kasar, pastikan butirannya sesuai dengan ruang filter dan memungkinkan aliran yang dibutuhkan.","zh":"评估较粗的滤材时，确认粒径适合滤仓并能达到所需流量。"},
"pumicePilot": {
    "en":  "Export offer",
    "id":  "Penawaran ekspor",
    "zh":  "出口产品"
},
  "pumiceIntro": {
    "en":  "Fasmart is preparing to export Indonesian pumice stone for international buyers.",
    "id":  "Fasmart sedang menyiapkan ekspor batu apung Indonesia untuk pembeli internasional.",
    "zh":  "Fasmart 正在筹备向国际买家出口印度尼西亚浮石。"
},
  "pumiceToConfirm": {
    "en": "Grade, specifications, samples, minimum order, supply capacity, packaging, and shipment terms are confirmed with suppliers for each inquiry.",
    "id": "Mutu, spesifikasi, sampel, minimum pesanan, kapasitas pasokan, kemasan, dan ketentuan pengiriman dikonfirmasi dengan pemasok untuk setiap permintaan.",
    "zh": "每次询盘的品级、规格、样品、最小起订量、供应能力、包装及运输条款均需与供应商确认。"
  },
  "pumiceRFQ": {
    "en":  "View Offer Details",
    "id":  "Lihat Detail Penawaran",
    "zh":  "查看报价详情"
},
  "pumiceBuyerInfo": {
    "en": "Include the grade, size, quantity, packaging needs, and destination port in your inquiry.",
    "id": "Cantumkan mutu, ukuran, jumlah, kebutuhan kemasan, serta pelabuhan tujuan dalam permintaan Anda.",
    "zh": "请在询盘中注明品级、尺寸、数量、包装要求及目的港。"
  },
  "referencePhoto": {
    "en": "Reference photo",
    "id": "Foto referensi",
    "zh": "参考图片"
  },
  "pumiceAlt": {
    "en": "A close-up of porous pumice stones for reference",
    "id": "Tampilan dekat batu apung berpori sebagai referensi",
    "zh": "多孔浮石特写，仅供参考"
  },
  "productCasio": {
    "en": "Casio FX-CG50",
    "id": "Casio FX-CG50",
    "zh": "Casio FX-CG50"
  },
  "productStarBag": {
    "en": "Star Bag",
    "id": "Star Bag",
    "zh": "Star Bag"
  },
  "productSoundpeats": {
    "en": "TWS SoundPEATS Air6 HS Black",
    "id": "TWS SoundPEATS Air6 HS Black",
    "zh": "TWS SoundPEATS Air6 HS Black"
  },
  "navHome": {
    "en": "Home",
    "id": "Beranda",
    "zh": "首页"
  },
  "toggleImportMenu": {
    "en": "Import submenu",
    "id": "Submenu Impor",
    "zh": "进口子菜单"
  },
  "toggleExportMenu": {
    "en": "Export submenu",
    "id": "Submenu Ekspor",
    "zh": "出口子菜单"
  },
  "breadcrumbLabel": {
    "en": "Breadcrumb",
    "id": "Jejak navigasi",
    "zh": "路径导航"
  },
  "homeImportCta": {
    "en": "Explore Import",
    "id": "Lihat Layanan Impor",
    "zh": "了解进口服务"
  },
  "homeExportCta": {
    "en": "Explore Export",
    "id": "Lihat Layanan Ekspor",
    "zh": "了解出口服务"
  },
  "detailImportTitle": {
    "en": "Import from China to Indonesia by Sea or Air | Fasmart",
    "id": "Jasa Impor China ke Indonesia via Laut dan Udara | Fasmart",
    "zh": "中国至印度尼西亚进口服务 | Fasmart"
  },
  "detailExportTitle":{"id":"Ekspor Batu Apung Indonesia untuk Industri dan Distribusi – Fasmart","en":"Indonesian Pumice for Industry and Distribution – Fasmart","zh":"印尼浮石出口与工业采购 – Fasmart"},
  "detailImportDescription": {
    "en": "Import from China to Indonesia with Fasmart. Get supplier sourcing, quality checks in Guangzhou and Indonesia, sea LCL (30–40 days), or air freight (8–14 days).",
    "id": "Jasa impor China ke Indonesia dengan pencarian pemasok, pengecekan barang di Guangzhou dan Indonesia, serta pengiriman laut LCL (30–40 hari) atau udara (8–14 hari).",
    "zh": "Fasmart 提供中国至印度尼西亚进口服务，包括供应商寻找、广州与印尼验货、海运拼箱（30–40 天）及空运（8–14 天）。"
  },
  "detailExportDescription":{"id":"Bandingkan ukuran batu apung Indonesia untuk media tanam, filtrasi air, dan beton ringan. Minta penawaran ekspor berdasarkan volume dan pelabuhan tujuan.","en":"Compare Indonesian pumice sizes for growing media, water filtration and lightweight concrete. Request an export quote based on volume and destination port.","zh":"比较适用于园艺基质、水过滤和轻质混凝土的印尼浮石粒径，根据采购量和目的港询价。"},
  "detailExportIntro": {
    "en":  "Fasmart connects international buyers with Indonesian suppliers. Our current focus is pumice stone.",
    "id":  "Fasmart menghubungkan pembeli internasional dengan pemasok Indonesia. Saat ini kami fokus pada batu apung.",
    "zh":  "Fasmart 为国际买家对接印度尼西亚供应商，目前专注于浮石。"
},
  "importService": {
    "en": "Import Service",
    "id": "Layanan Impor",
    "zh": "进口服务"
  },
  "importPortfolio": {
    "en": "Import Portfolio",
    "id": "Portofolio Impor",
    "zh": "进口案例"
  },
  "seaLcl": {
    "en": "SEA FREIGHT · LCL",
    "id": "VIA LAUT · LCL",
    "zh": "海运拼箱（LCL）"
  },
  "importContact": {
    "en": "Contact Us for Imports",
    "id": "Hubungi Kami untuk Impor",
    "zh": "联系进口团队"
  },
  "importContactCopy": {
    "en": "Tell us what you want to import. Share a product link, quantity, and destination so we can review your request.",
    "id": "Ceritakan barang yang ingin Anda impor. Sertakan tautan produk, jumlah, dan tujuan agar kami bisa meninjau kebutuhan Anda.",
    "zh": "请告诉我们您想进口什么，并提供产品链接、数量和目的地，以便我们评估您的需求。"
  },
  "portfolioTitle": {
    "en": "Products We’ve Imported",
    "id": "Produk yang Pernah Kami Impor",
    "zh": "过往进口产品"
  },
  "portfolioIntro": {
    "en": "See examples of products sourced and imported through Fasmart, from electronics to equipment for businesses.",
    "id": "Lihat contoh barang yang pernah kami bantu impor, mulai dari elektronik hingga peralatan usaha.",
    "zh": "查看由 Fasmart 协助进口的产品案例，涵盖电子产品与商用设备。"
  },
  "portfolioAll": {
    "en": "All Products (11)",
    "id": "Semua Produk (11)",
    "zh": "全部产品（11）"
  },
  "portfolioElectronics": {
    "en": "Electronics & Audio",
    "id": "Elektronik & Audio",
    "zh": "电子及音响"
  },
  "portfolioModification": {
    "en": "Modifications & Measuring Tools",
    "id": "Modifikasi & Alat Ukur",
    "zh": "改装及测量工具"
  },
  "portfolioLifestyle": {
    "en": "Lifestyle & Business",
    "id": "Gaya Hidup & Usaha",
    "zh": "生活及商用"
  },
  "portfolioVia": {
    "en": "Imported through Fasmart",
    "id": "Impor via Fasmart",
    "zh": "由 Fasmart 协助进口"
  },
  "portfolioSimilar": {
    "en": "Request a Similar Product",
    "id": "Titip Beli Serupa",
    "zh": "咨询类似产品"
  },
  "portfolioFeatured": {
    "en": "Featured Products and Projects",
    "id": "Produk dan Proyek Unggulan",
    "zh": "特色产品与项目"
  },
  "portfolioBest": {
    "en": "Best Seller",
    "id": "Produk Terlaris",
    "zh": "畅销产品"
  },
  "portfolioLatest": {
    "en": "Latest Development",
    "id": "Pengembangan Terbaru",
    "zh": "最新开发"
  },
  "portfolioIMacCopy": {
    "en": "We sourced components to convert an older iMac into a 5K monitor.",
    "id": "Proyek pengadaan komponen untuk mengubah iMac lama menjadi monitor 5K.",
    "zh": "为旧款 iMac 改装成 5K 显示器采购零件。"
  },
  "portfolioImacInquiry": {
    "en": "Ask About the iMac Project",
    "id": "Tanyakan Proyek iMac",
    "zh": "咨询 iMac 改装"
  },
  "portfolioContactHeading": {
    "en": "Request a Similar Import",
    "id": "Ajukan Impor Produk Serupa",
    "zh": "咨询类似产品进口"
  },
  "portfolioDraft": {
    "en": "Open Email Draft",
    "id": "Buka Draf Email",
    "zh": "打开邮件草稿"
  },
  "portfolioSubject": {
    "en": "Fasmart import inquiry",
    "id": "Permintaan impor Fasmart",
    "zh": "Fasmart 进口咨询"
  },
  "portfolioSeeServices": {
    "en": "View Import Service",
    "id": "Lihat Layanan Impor",
    "zh": "查看进口服务"
  },
  "productDesc1": {
    "en": "A precision graphing calculator for academic and professional use.",
    "id": "Kalkulator grafik presisi untuk kebutuhan akademik dan profesional.",
    "zh": "适用于学习和专业工作的精密图形计算器。"
  },
  "productDesc2": {
    "en": "A compact wireless hi-fi speaker system.",
    "id": "Sistem audio Hi-Fi nirkabel berukuran ringkas.",
    "zh": "紧凑型无线高保真音响系统。"
  },
  "productDesc3": {
    "en": "Black wireless earbuds for everyday listening.",
    "id": "Earbud nirkabel berwarna hitam untuk penggunaan sehari-hari.",
    "zh": "适合日常使用的黑色无线耳机。"
  },
  "productDesc4": {
    "en": "Conversion components for turning an older iMac into a 5K monitor.",
    "id": "Komponen konversi untuk mengubah iMac lama menjadi monitor 5K.",
    "zh": "用于将旧款 iMac 改装成 5K 显示器的套件。"
  },
  "productDesc5": {
    "en": "A precision gold scale with 2,000 g capacity and 0.01 g resolution.",
    "id": "Timbangan emas berkapasitas 2.000 g dengan ketelitian 0,01 g.",
    "zh": "量程 2,000 克、精度 0.01 克的黄金秤。"
  },
  "productDesc6": {
    "en": "A precision gold scale with 3,000 g capacity and 0.01 g resolution.",
    "id": "Timbangan emas berkapasitas 3.000 g dengan ketelitian 0,01 g.",
    "zh": "量程 3,000 克、精度 0.01 克的黄金秤。"
  },
  "productDesc7": {
    "en": "A collectible Vogue F4 magazine and matching photocard.",
    "id": "Majalah koleksi Vogue F4 beserta photocard.",
    "zh": "供收藏的 Vogue F4 杂志及配套小卡。"
  },
  "productDesc8": {
    "en": "A fashion bag previously imported in purple and white.",
    "id": "Tas fashion yang pernah diimpor dalam warna ungu dan putih.",
    "zh": "曾进口紫色及白色款的时尚包。"
  },
  "productDesc9": {
    "en": "A Mojo Carrot plush with its companion bag.",
    "id": "Boneka Mojo Carrot beserta tas bawaannya.",
    "zh": "Mojo Carrot 毛绒玩具及配套小袋。"
  },
  "productDesc10": {
    "en": "A vacuum sealer for preparing and storing packaged products.",
    "id": "Mesin vacuum sealer untuk pengemasan dan penyimpanan produk.",
    "zh": "用于产品包装与储存的真空封口机。"
  },
  "productDesc11": {
    "en": "A cart paired with a steel barbecue grill for food businesses.",
    "id": "Gerobak dan panggangan BBQ baja untuk kebutuhan usaha kuliner.",
    "zh": "适用于餐饮业的推车与钢制烧烤炉组合。"
  },
  "serviceHeroLead": {
    "en": "Import from China",
    "id": "Impor dari China",
    "zh": "中国至印尼"
  },
  "serviceHeroCopy": {
    "en": "Fasmart handles the language barrier and manages everything from supplier communication to delivery.",
    "id": "Fasmart urus komunikasi beda bahasa dan seluruh proses sampai barang tiba di tangan Anda.",
    "zh": "Fasmart 负责跨语言沟通，从联系供应商到送货上门，全程跟进。"
  },
  "serviceHeroTail": {
    "en": "to Indonesia",
    "id": "ke Indonesia",
    "zh": "进口服务"
  },
  "serviceShipping": {
    "en": "Shipping Options",
    "id": "Pilihan Pengiriman",
    "zh": "运输方式"
  },
  "serviceShippingCopy": {
    "en": "Choose sea or air freight based on your shipment size and delivery needs.",
    "id": "Pilih pengiriman laut atau udara sesuai volume barang dan tenggat Anda.",
    "zh": "根据货量与到货时间选择海运或空运。"
  },
  "serviceSea": {
    "en": "Sea Freight · LCL",
    "id": "Via Laut LCL",
    "zh": "海运拼箱（LCL）"
  },
  "serviceAir": {
    "en": "Air Freight",
    "id": "Via Udara",
    "zh": "空运"
  },
  "serviceSeaCopy": {
    "en": "Less than Container Load (LCL) lets you ship goods without booking a full container.",
    "id": "Pengiriman Less than Container Load (LCL) memungkinkan Anda mengirim barang tanpa menyewa satu kontainer penuh.",
    "zh": "海运拼箱可在无需预订整柜的情况下运输货物。"
  },
  "serviceSeaOne": {
    "en": "Suitable for small to medium shipments",
    "id": "Cocok untuk volume kecil hingga menengah",
    "zh": "适合中小批量货物"
  },
  "serviceSeaTwo": {
    "en": "Your goods share container space with other shipments",
    "id": "Muatan berbagi ruang kontainer dengan pengiriman lain",
    "zh": "与其他货物共享集装箱空间"
  },
  "serviceAirCopy": {
    "en": "Air freight is suitable for smaller, lighter, or time-sensitive orders.",
    "id": "Pengiriman udara cocok untuk barang kecil, ringan, atau pesanan yang perlu cepat sampai.",
    "zh": "空运适合小件、轻量或对时效有要求的货物。"
  },
  "serviceAirOne": {
    "en": "Shorter transit time than sea freight",
    "id": "Waktu pengiriman lebih singkat dibanding jalur laut",
    "zh": "运输时间比海运短"
  },
  "serviceAirTwo": {
    "en": "Pricing depends on the shipment’s weight and dimensions",
    "id": "Biaya menyesuaikan berat dan dimensi barang",
    "zh": "费用取决于货物重量和尺寸"
  },
  "serviceFreightNote": {
    "en": "Estimates start when goods arrive at our Guangzhou warehouse. We confirm the estimate in your quote.",
    "id": "Estimasi dihitung sejak barang tiba di gudang kami di Guangzhou. Durasi dikonfirmasi dalam penawaran.",
    "zh": "预计时效从货物到达广州仓库起算，具体时效以报价为准。"
  },
  "serviceContactHeading": {
    "en": "Plan your import with Fasmart.",
    "id": "Rencanakan impor Anda bersama Fasmart.",
    "zh": "与 Fasmart 一起规划进口"
  },
  "serviceQuickTitle": {
    "en": "Start with your WhatsApp number.",
    "id": "Mulai dengan nomor WhatsApp Anda.",
    "zh": "留下您的 WhatsApp 号码"
  },
  "serviceQuickCopy": {
    "en": "Open an email draft with your number so our team knows how to contact you.",
    "id": "Buka draf email berisi nomor Anda agar tim kami tahu cara menghubungi Anda.",
    "zh": "打开包含您号码的邮件草稿，方便我们的团队联系您。"
  },
  "serviceViewPortfolio": {
    "en": "View Import Portfolio",
    "id": "Lihat Portofolio Impor",
    "zh": "查看进口案例"
  },
  "serviceContactSubject": {
    "en": "China to Indonesia import quote",
    "id": "Penawaran impor China ke Indonesia",
    "zh": "中国至印度尼西亚进口询价"
  },
  "serviceCallbackSubject": {
    "en": "Fasmart import consultation",
    "id": "Konsultasi impor Fasmart",
    "zh": "Fasmart 进口咨询"
  },
  "serviceSendEmail": {
    "en": "Continue by email",
    "id": "Lanjut via Email",
    "zh": "通过邮件继续"
  },
  "serviceSendWhatsApp": {
    "en": "Continue via WhatsApp",
    "id": "Lanjut via WhatsApp",
    "zh": "通过 WhatsApp 继续"
  },
  "serviceSendHelp": {
    "en": "Review and send your message in your email app or WhatsApp.",
    "id": "Tinjau dan kirim pesan Anda di aplikasi email atau WhatsApp.",
    "zh": "请在邮件应用或 WhatsApp 中检查并发送消息。"
  },
  "importPhasePrepare": {
    "en": "Preparation",
    "id": "Persiapan",
    "zh": "准备"
  },
  "importPhaseGuangzhou": {
    "en": "Guangzhou, China",
    "id": "Guangzhou, China",
    "zh": "中国广州"
  },
  "importPhaseIndonesia": {
    "en": "Indonesia",
    "id": "Indonesia",
    "zh": "印度尼西亚"
  },
  "heroRouteDelivery": {
    "en": "Delivery to your address",
    "id": "Pengantaran ke alamat Anda",
    "zh": "配送至您的地址"
  },
  "serviceBenefits": {
    "en": "What Fasmart handles",
    "id": "Yang Fasmart bantu",
    "zh": "Fasmart 提供的服务"
  },
  "benefitSourcingCopy": {
    "en": "Compare suppliers before you buy.",
    "id": "Bandingkan pemasok sebelum membeli.",
    "zh": "购买前比较供应商。"
  },
  "benefitQCCopy": {
    "en": "Goods are checked in Guangzhou and Indonesia.",
    "id": "Barang dicek di Guangzhou dan Indonesia.",
    "zh": "货物在广州和印度尼西亚验货。"
  },
  "benefitFreightCopy": {
    "en": "Choose sea LCL or air when you approve the quote.",
    "id": "Pilih laut LCL atau udara saat menyetujui penawaran.",
    "zh": "确认报价时选择海运拼箱或空运。"
  },
  "benefitWarrantyCopy": {
    "en": "Get help coordinating a claim with the seller.",
    "id": "Kami bantu koordinasi klaim dengan penjual.",
    "zh": "协助与卖家沟通保修索赔。"
  },
  "homeHighlightsLabel": {
    "en": "Fasmart sourcing and trade services",
    "id": "Layanan pengadaan dan perdagangan Fasmart",
    "zh": "Fasmart 采购与贸易服务"
  },
  "homeSourcingTitle": {
    "en": "AI-Powered China Sourcing",
    "id": "Sourcing China Berbasis AI",
    "zh": "AI 驱动的中国采购"
  },
  "homeSourcingCopyLead": {
    "en": "Smart price and supplier screening backed by our local ",
    "id": "Penyaringan harga dan supplier secara cerdas yang divalidasi langsung oleh tim ",
    "zh": "智能筛选价格与供应商，由我们在中国的"
  },
  "homeSourcingCopyTerm": {
    "en": "purchasing",
    "id": "purchasing",
    "zh": "采购"
  },
  "homeSourcingCopyTail": {
    "en": " team in China.",
    "id": " kami di China.",
    "zh": "团队核实。"
  },
  "homeExportTitle": {
    "en": "Cross-Border Export Support",
    "id": "Dukungan Ekspor Lintas Negara",
    "zh": "跨境出口支持"
  },
  "homeExportCopy": {
    "en": "Dedicated export channels bringing Indonesian commodities and goods into China and global markets.",
    "id": "Jalur ekspor terarah untuk membawa komoditas dan produk Indonesia menembus pasar China dan global.",
    "zh": "通过专门的出口渠道，将印度尼西亚的大宗商品和产品引入中国及全球市场。"
  },
  "homeTransitTitle": {
    "en": "Dual QC & Flexible Transit",
    "id": "QC Ganda & Jalur Kirim Fleksibel",
    "zh": "双重质检与灵活运输"
  },
  "homeTransitCopyLead": {
    "en": "Inspected at origin and destination, shipped via air (8–14 days) or sea (30–40 days) with ",
    "id": "Inspeksi di asal dan tujuan, pengiriman udara (8–14 hari) atau laut (30–40 hari), serta dukungan pesanan ",
    "zh": "在始发地和目的地验货，提供空运（8–14 天）或海运（30–40 天），并支持"
  },
  "homeTransitCopyTerm": {
    "en": "custom",
    "id": "custom",
    "zh": "定制"
  },
  "homeTransitCopyTail": {
    "en": " order support.",
    "id": ".",
    "zh": "订单。"
  },
  "whyPartner": {
    "en": "Proven Trade Partner",
    "id": "Mitra Dagang Tepercaya",
    "zh": "值得信赖的贸易伙伴"
  },
  "whyHeadingLead": {
    "en": "±20 Years Running China Imports",
    "id": "±20 Tahun Menjalankan Impor China",
    "zh": "约 20 年中国进口运营经验"
  },
  "whyHeadingTail": {
    "en": "at Fastprint Group.",
    "id": "di Fastprint Group.",
    "zh": "，源自 Fastprint Group。"
  },
  "whyIntroLead": {
    "en": "Built on proven import operations for ",
    "id": "Pengalaman mengelola operasional impor untuk ",
    "zh": "凭借为 "
  },
  "whyIntroMiddle": {
    "en": ", ",
    "id": " menjadi pijakan ",
    "zh": " 积累的进口运营经验，"
  },
  "whyIntroTail": {
    "en": " serves as a trusted import partner while expanding Indonesian commodity exports.",
    "id": " sebagai mitra impor terpercaya sekaligus mengembangkan ekspor komoditas dari Indonesia.",
    "zh": " 成为值得信赖的进口合作伙伴，并拓展印度尼西亚大宗商品出口。"
  },
  "whyPillarsEyebrow": {
    "en": "CORE SERVICE",
    "id": "LAYANAN INTI",
    "zh": "核心服务"
  },
  "whyPillars": {
    "en": "Fasmart Service Pillars",
    "id": "Fondasi Layanan Fasmart",
    "zh": "FASMART 服务支柱"
  },
  "whyPillarNetwork": {
    "en": "Cross-City Warehouse & Branch Network",
    "id": "Jaringan Gudang & Cabang Lintas Kota",
    "zh": "跨城市仓储与分支网络"
  },
  "whyPillarNetworkCopy": {
    "en": "Connected across a Guangzhou hub and 6 Indonesia branches (Surabaya, Jakarta, Bandung, Bekasi, Makassar, Medan) for smooth global distribution.",
    "id": "Terhubung antara hub Guangzhou dan 6 cabang di Indonesia (Surabaya, Jakarta, Bandung, Bekasi, Makassar, Medan) untuk kelancaran distribusi global.",
    "zh": "广州枢纽与印度尼西亚 6 个分支（泗水、雅加达、万隆、勿加泗、望加锡和棉兰）互联，助力全球配送。"
  },
  "whyPillarSourcing": {
    "en": "Smart Sourcing & Market Matching",
    "id": "Smart Sourcing & Pemetaan Pasar",
    "zh": "智能采购与市场匹配"
  },
  "whyPillarSourcingCopy": {
    "en": "Combining AI technology with Fasmart's field network to match the right suppliers and buyers.",
    "id": "Menggabungkan AI dan jaringan lapangan Fasmart untuk mencocokkan supplier serta pembeli yang tepat.",
    "zh": "结合 AI 技术与 Fasmart 的本地网络，匹配合适的供应商与买家。"
  },
  "whyPillarQC": {
    "en": "Dual-Stage Quality Control (Dual QC)",
    "id": "Kontrol Kualitas 2 Tahap (Dual QC)",
    "zh": "双阶段质量控制（Dual QC）"
  },
  "whyPillarQCCopy": {
    "en": "Origin inspection plus arrival re-checks to minimize specification mismatches.",
    "id": "Pemeriksaan di titik asal dan pengecekan ulang saat tiba untuk menekan risiko ketidaksesuaian.",
    "zh": "在起运地检验并在到货后复检，尽量降低规格不符的风险。"
  },
  "whyPillarExecution": {
    "en": "End-to-End Execution & Responsive CS",
    "id": "Eksekusi End-to-End & CS Responsif",
    "zh": "端到端执行与高效客服"
  },
  "whyPillarExecutionCopy": {
    "en": "Handles sourcing, paperwork, and door-to-door delivery with easy-to-follow status updates.",
    "id": "Mengurus alur dari sourcing, dokumen, hingga pengiriman door-to-door, dengan update status yang mudah dipantau.",
    "zh": "负责采购、单证及门到门配送，提供清晰易查的进度更新。"
  },
  "partnerStories": {
    "en": "BUSINESS PARTNER STORIES",
    "id": "PENGALAMAN MITRA BISNIS",
    "zh": "合作伙伴故事"
  },
  "partnerHeadingLead": {
    "en": "Real Trust",
    "id": "Kepercayaan Nyata",
    "zh": "值得信赖"
  },
  "partnerHeadingTail": {
    "en": "in Every Cross-Border Shipment",
    "id": "di Setiap Pengiriman Lintas Negara",
    "zh": "的每一次跨境运输"
  },
  "partnerIntro": {
    "en": "Experienced firsthand by business owners, distributors, and exporters who grow with Fasmart.",
    "id": "Dirasakan langsung oleh pemilik usaha, distributor, dan eksportir yang tumbuh bersama Fasmart.",
    "zh": "与 Fasmart 一同成长的企业主、经销商和出口商亲身见证。"
  },
  "partnerSourcingQuote": {
    "en": "Sourcing goods from Guangzhou is much more organized now. Fasmart’s two-stage quality checks help us receive stock that better matches our specifications.",
    "id": "Pengadaan barang dari Guangzhou kini jauh lebih tertata. Sistem QC 2 tahap Fasmart membuat stok datang lebih sesuai spesifikasi.",
    "zh": "从广州采购货物现在更有条理。Fasmart 的两阶段质检帮助我们收到更符合规格的货物。"
  },
  "partnerSourcingRole": {
    "en": "Electronics business owner",
    "id": "Pemilik usaha elektronik",
    "zh": "电子产品商家"
  },
  "partnerExportQuote": {
    "en": "Our commodity shipments to China received full support, from preparing documents through customs clearance. The workflow is clear and measurable.",
    "id": "Pengiriman komoditas ke pasar China terbantu penuh dari penyiapan dokumen hingga clearance. Alur kerjanya jelas dan terukur.",
    "zh": "我们发往中国的大宗商品从单证准备到清关都得到了全程支持，流程清晰可衡量。"
  },
  "partnerExportRole": {
    "en": "Commodity exporter",
    "id": "Eksportir komoditas",
    "zh": "大宗商品出口商"
  },
  "partnerSupportQuote": {
    "en": "Fasmart’s customer service team responds quickly to every question. Shipment status is always visible from the Guangzhou warehouse to the destination.",
    "id": "Tim CS Fasmart cepat merespons tiap pertanyaan. Info status pengiriman dari gudang Guangzhou sampai lokasi tujuan selalu terbuka.",
    "zh": "Fasmart 客服团队能快速回应每个问题。从广州仓库到目的地，运输状态始终清晰可查。"
  },
  "partnerSupportRole": {
    "en": "Logistics manager",
    "id": "Manajer logistik",
    "zh": "物流经理"
  },
  "testimonialNavigation": {
    "en": "Testimonial navigation",
    "id": "Navigasi testimoni",
    "zh": "见证导航"
  },
  "testimonialNext": {
    "en": "Next testimonial",
    "id": "Testimoni berikutnya",
    "zh": "下一条见证"
  },
  "partnerSupplierChoiceQuote": {
    "en": "We received several supplier options with clear specifications and prices. That made it easier to decide which one to order from.",
    "id": "Kami dapat beberapa pilihan pemasok dengan rincian spesifikasi dan harga yang jelas. Jadi lebih mudah menentukan pemasok sebelum pesan.",
    "zh": "我们收到了多家供应商的选项，每家都有清楚的规格和报价，所以下单前更容易做决定。"
  },
  "partnerSupplierChoiceRole": {
    "en": "Purchasing lead",
    "id": "Penanggung jawab pengadaan",
    "zh": "采购负责人"
  },
  "partnerPrinterPartsQuote": {
    "en": "The team double-checked the part number and dimensions before ordering our printer spares. It helped us avoid ordering the wrong component.",
    "id": "Sebelum pesan spare part printer, tim cek ulang nomor komponen dan ukurannya. Kami jadi lebih yakin barang yang dipesan cocok.",
    "zh": "下单打印机配件前，团队再次核对了零件编号和尺寸，让我们更有把握订到合适的配件。"
  },
  "partnerPrinterPartsRole": {
    "en": "Printing supplies distributor",
    "id": "Distributor perlengkapan percetakan",
    "zh": "印刷耗材经销商"
  },
  "partnerSeaFreightQuote": {
    "en": "We needed only a small shipment. The team explained how sea LCL would work, so we could plan without booking a full container.",
    "id": "Muatan kami belum sampai satu kontainer. Penjelasan soal laut LCL membantu kami mengatur pengiriman sesuai volume barang.",
    "zh": "我们的货量不足一整柜。团队对海运拼箱的解释帮助我们按实际货量安排发货。"
  },
  "partnerSeaFreightRole": {
    "en": "Home goods retailer",
    "id": "Peritel perlengkapan rumah",
    "zh": "家居用品零售商"
  },
  "partnerAirFreightQuote": {
    "en": "When we needed to replenish stock quickly, the team explained the air freight estimate. We could plan around it before confirming the order.",
    "id": "Waktu perlu tambah stok cepat, tim menjelaskan estimasi kirim via udara. Kami bisa menyusun jadwal sebelum menyetujui pesanan.",
    "zh": "急需补货时，团队说明了空运预计时效，让我们能在确认订单前安排好时间。"
  },
  "partnerAirFreightRole": {
    "en": "Online store owner",
    "id": "Pemilik toko online",
    "zh": "网店经营者"
  },
  "partnerSampleCheckQuote": {
    "en": "We shared photos and measurements from our sample. The team used those details when checking the product with the supplier.",
    "id": "Kami kirim foto dan ukuran dari sampel. Tim pakai detail itu untuk mencocokkan produk dengan pemasok.",
    "zh": "我们提供了样品照片和尺寸，团队用这些信息与供应商核对产品。"
  },
  "partnerSampleCheckRole": {
    "en": "Hardware shop owner",
    "id": "Pemilik toko perangkat keras",
    "zh": "五金店经营者"
  },
  "partnerWarrantyFollowUpQuote": {
    "en": "When we had a question about a component, the team helped relay it to the seller and explained the warranty process.",
    "id": "Saat ada pertanyaan soal salah satu komponen, tim membantu meneruskannya ke penjual dan menjelaskan proses garansinya.",
    "zh": "我们对一个零件有疑问时，团队帮忙向卖家转达，并解释了保修流程。"
  },
  "partnerWarrantyFollowUpRole": {
    "en": "Workshop owner",
    "id": "Pemilik bengkel",
    "zh": "维修工坊经营者"
  },
  "partnerBuyerRequirementsQuote": {
    "en": "Before preparing the export quotation, the team asked about the destination and how the buyer would use the product. That helped us align the specifications.",
    "id": "Sebelum menyiapkan penawaran ekspor, tim menanyakan tujuan pengiriman dan penggunaan barang oleh pembeli. Kami pun lebih mudah menyepakati spesifikasinya.",
    "zh": "准备出口报价前，团队询问了目的地和买家的用途，让我们更容易就规格达成一致。"
  },
  "partnerBuyerRequirementsRole": {
    "en": "Indonesian supplier",
    "id": "Pemasok Indonesia",
    "zh": "印度尼西亚供应商"
  },
  "footerFollow": {
    "en": "Follow Fasmart",
    "id": "Ikuti Fasmart",
    "zh": "关注 Fasmart"
  },
  "footerFollowCopy": {
    "en": "Updates on Fasmart services and recent projects.",
    "id": "Update layanan dan proyek terbaru Fasmart.",
    "zh": "了解 Fasmart 的服务动态和最新项目。"
  }
};
  const localeTags = { en: 'en', id: 'id', zh: 'zh-Hans' };
  const page = document.body.dataset.page;
  const pageCopy = { contact: {title:'locationsTitle',description:'locationsDesc'},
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
  const HERO = {
    import: { label: 'importQuestion', placeholder: 'importPlaceholder', cta: 'navImportQuote' },
    export: { label: 'exportQuestion', placeholder: 'exportPlaceholder', cta: 'navExportInquiry' }
  };
  const NEED = { import: 'needImport', hologram: 'needHologram', export: 'needExport' };
  const header = document.querySelector('.site-header-inner');
  const nav = document.getElementById('site-nav');
  const navToggle = document.querySelector('.site-nav-toggle');
  const menus = [...nav.querySelectorAll('.site-menu')];
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const pageLinks = [...document.querySelectorAll('a[data-page-href]')];
  const heroButtons = [...document.querySelectorAll('[data-hero]')];
  const heroCta = document.getElementById('hero-cta');
  const heroInput = document.getElementById('hero-in');
  const needButtons = [...document.querySelectorAll('[data-need]')];
  const message = document.getElementById('f-msg');
  let locale = getInitialLanguage();
  let heroLine = 'import';
  let need = page === 'export' ? 'export' : 'import';
  let suggestedInquiry = '';

  function getInitialLanguage() {
    const requested = new URLSearchParams(window.location.search).get('lang');
    return Object.hasOwn(localeTags, requested) ? requested : 'en';
  }
  function localized(key) {
    return messages[key][locale];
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
  function showHeroInquiry(line) {
    heroLine = line;
    const copy = HERO[line];
    setActive(heroButtons, 'hero', line);
    document.getElementById('hero-label').textContent = localized(copy.label);
    heroInput.placeholder = localized(copy.placeholder);
    heroCta.textContent = localized(copy.cta);
  }
  function showNeed(type) {
    need = type;
    setActive(needButtons, 'need', type);
    if(message) message.placeholder = localized(NEED[type]);
  }
  function showLanguage(language) {
    locale = language;
    document.documentElement.lang = localeTags[locale];
    document.title = localized(pageCopy.title);
    document.querySelector('meta[name="description"]').content = localized(pageCopy.description);
    document.querySelector('meta[property="og:title"]').content = localized(pageCopy.title);
    document.querySelector('meta[property="og:description"]').content = localized(pageCopy.description);
    document.querySelectorAll('[data-t]').forEach(function (element) {
      element.textContent = localized(element.dataset.t);
      if (element.dataset.t === 'gradeIntro' && locale === 'id') {
        const term = 'stone washing';
        const [before, after] = element.textContent.split(term);
        const emphasis = document.createElement('em');
        emphasis.textContent = term;
        element.replaceChildren(before, emphasis, after);
      }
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
    if (heroCta) showHeroInquiry(heroLine);
    showNeed(need);
  }
  languageButtons.forEach(function (button) {
    button.addEventListener('click', async function () {
      await showLanguage(button.dataset.language);
      try { window.history.replaceState(null, '', localizedUrl(window.location.href)); } catch {}
    });
  });
  heroButtons.forEach(function (button) {
    button.addEventListener('click', function () { showHeroInquiry(button.dataset.hero); });
  });
  heroCta?.addEventListener('click', function () {
    showNeed(heroLine);
    const value = heroInput.value.trim();
    if (value && !message.value) message.value = value;
  });
  needButtons.forEach(function (button) {
    button.addEventListener('click', function () { showNeed(button.dataset.need); });
  });
  document.querySelectorAll('[data-set-need]').forEach(function (link) {
    link.addEventListener('click', function () {
      showNeed(link.dataset.setNeed);
      if (link.dataset.inquiryProduct && (!message.value.trim() || message.value === suggestedInquiry)) {
        suggestedInquiry = localized(link.dataset.inquiryProduct);
        message.value = suggestedInquiry;
      }
    });
  });
  document.getElementById('quick-form')?.addEventListener('submit', function (event) {
    event.preventDefault();
    document.getElementById('quick-form').hidden = true;
    document.getElementById('quick-done').hidden = false;
  });

  const filters = [...document.querySelectorAll('[data-portfolio-filter]')];
  const cards = [...document.querySelectorAll('[data-portfolio-product]')];
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      const category = button.dataset.portfolioFilter;
      setActive(filters, 'portfolioFilter', category);
      cards.forEach(function (card) {
        card.hidden = category !== 'portfolioAll' && card.dataset.portfolioProduct !== category;
      });
    });
  });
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
  const testimonialTrack = document.getElementById('partner-testimonials-track');
  if (testimonialTrack) {
    const controls = document.querySelector('.partner-carousel-controls');
    const next = controls.querySelector('[data-testimonial-next]');
    function syncTestimonialControls() {
      controls.hidden = testimonialTrack.scrollWidth - testimonialTrack.clientWidth <= 1;
    }
    next.addEventListener('click', function () {
      const limit = testimonialTrack.scrollWidth - testimonialTrack.clientWidth;
      if (limit <= 1) return;
      if (testimonialTrack.scrollLeft >= limit - 1) {
        testimonialTrack.scrollBy({ left: -testimonialTrack.scrollLeft });
        return;
      }
      const [first, second] = testimonialTrack.children;
      const step = second ? second.offsetLeft - first.offsetLeft : testimonialTrack.clientWidth;
      testimonialTrack.scrollBy({ left: Math.min(step, limit - testimonialTrack.scrollLeft) });
    });
    window.addEventListener('resize', syncTestimonialControls);
    syncTestimonialControls();
  }
  window.addEventListener('hashchange', followLegacyLink);
  showLanguage(locale);
  followLegacyLink();
})();












