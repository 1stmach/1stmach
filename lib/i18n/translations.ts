export type Locale = 'en' | 'zh' | 'ru' | 'es' | 'ar';

export const locales: Locale[] = ['en', 'zh', 'ru', 'es', 'ar'];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  zh: '中文',
  ru: 'Русский',
  es: 'Español',
  ar: 'العربية',
};

export const rtlLocales: Locale[] = ['ar'];

export const isRtl = (locale: Locale): boolean => rtlLocales.includes(locale);

export type TranslationKey = keyof typeof translations.en;

export const translations = {
  en: {
    // Navigation
    nav_about: 'About Us',
    nav_products: 'Products',
    nav_cases: 'Project Cases',
    nav_quote: 'Get Quote',
    
    // Hero Section
    hero_slide1_title: 'Mini Concrete Pump',
    hero_slide1_desc: 'Compact yet powerful, ideal for small to medium construction sites',
    hero_slide2_title: 'Four-cylinder diesel concrete pump',
    hero_slide2_desc: 'Diesel-powered, no need for external power supply. Suitable for mountainous areas, remote roads, water conservancy projects, construction sites with power shortages, and sites with unstable voltage.',
    hero_slide3_title: 'Premium concrete pump',
    hero_slide3_desc: 'Engineering is the top choice, featuring greater stability, greater durability, higher efficiency, less downtime, and lower long-term operation and maintenance costs.',
    hero_cta: 'GET QUOTE',
    
    // Factory Section
    factory_title: '1stMach provides professional construction machinery solutions for global clients.',
    factory_desc1: 'Supported by our subsidiary Chendong Machinery Factory with over 20 years of experience, we integrate R&D, production and manufacturing.',
    factory_desc2: 'Our self-developed intelligent concrete delivery pump raises conveying efficiency by 15% and reduces failure rate by 30%.',
    factory_desc3: 'With reliable products and comprehensive after-sales service, we have served thousands of infrastructure projects worldwide and gained wide recognition.',
    factory_desc4: 'We are your trusted partner for construction machinery procurement.',
    
    // Features
    feature1_title: 'Source Manufacturer',
    feature1_desc: 'Own stamping & machining workshop, independent R&D and complete machine production',
    feature2_title: 'Strict QC System',
    feature2_desc: 'Full-load hydraulic pressure test for all finished pumps before factory delivery',
    feature3_title: 'Customized Production',
    feature3_desc: 'Customize motor power & conveying height according to customer requirements',
    feature4_title: 'Global Aftermarket Network',
    feature4_desc: 'Overseas spare parts warehouses plus on-site maintenance service',
    
    // Team Section
    team_title: 'Our Team',
    team_desc: 'It brings together 10 senior mechanical design experts and 2 full-time quality control personnel; it also boasts an elite sales team of 20 members and a dedicated after-sales team of 10 members, providing full-process professional support covering R&D, quality control, sales and after-sales services.',
    
    team1_name: 'Yunbo Wang',
    team1_role: 'Chief Engineer',
    team1_desc: 'Has dedicated 40 years to the field of machinery manufacturing, leading product development and technical breakthroughs, while overseeing process optimization, quality control, and management of technical teams.',
    
    team2_name: 'Bing Wang',
    team2_role: 'New-generation Technical Expert',
    team2_desc: 'Has long been engaged in in-depth research in the field of mechanical research and development, and has demonstrated a strong commitment to making innovative breakthroughs, providing solid technical support for product iteration.',
    
    team3_name: 'Shaobo Wang',
    team3_role: 'Sales Director',
    team3_desc: 'Has 30 years of extensive experience in the construction machinery sales sector, and is responsible for overall sales planning, channel development and liaison with clients at home and abroad.',
    
    team4_name: 'Zhilong Zhao',
    team4_role: 'Head of After-sales Support',
    team4_desc: 'Oversees after-sales operation and maintenance, equipment maintenance, and technical liaison with clients, and leads his team to provide full-lifecycle support to guarantee customer experience.',
    
    // Products Section
    products_title: 'Core Products',
    product_cta: 'Get Quotation',
    
    // Product Parameters
    param_motor_power: 'Motor Power',
    param_max_height: 'Max Conveying Height',
    param_output: 'Theoretical Output',
    param_cylinder: 'Cylinder Diameter',
    param_hopper: 'Hopper Volume',
    param_weight: 'Total Weight',
    param_dimension: 'Overall Dimension',
    param_concrete_grade: 'Applicable Concrete Grade',
    
    // Contact Section
    contact_title: 'Get In Touch',
    contact_desc: 'Ready to discuss your equipment needs? Contact our sales team for personalized assistance and competitive quotes.',
    contact_address: 'Room 608, Building B, Tian Dao United Plaza, Yizhuang, Daxing District, Beijing, China',
    contact_hours: 'Monday - Friday: 9:00 AM - 6:00 PM (GMT+8)',
    
    // Quote Form
    form_title: 'Request a Quote',
    form_desc: 'Fill out the form below, and our team will contact you within 24 hours to provide detailed product specifications.',
    form_first_name: 'First Name',
    form_last_name: 'Last Name',
    form_email: 'Email Address',
    form_phone: 'Phone Number',
    form_company: 'Company Name',
    form_country: 'Country',
    form_product: 'Interested Product',
    form_quantity: 'Quantity Required',
    form_needs: 'Describe your needs and the use case',
    form_submit: 'Submit Request',
    form_required: 'Required',
    form_select_country: 'Select a country',
    form_select_product: 'Select a product',
    form_success: 'Thank you! We will contact you within 24 hours.',
    
    // About Page
    about_title: 'About 1stMach',
    about_history_title: 'Company History',
    about_history_desc: 'Founded in 2003, 1stMach (Chendong Machinery Factory) has grown from a small workshop to a leading concrete pump manufacturer with over 20 years of industry experience.',
    about_facility_title: 'Production Facility',
    about_facility_desc: 'Our state-of-the-art factory spans over 10,000 square meters, equipped with advanced CNC machines, welding robots, and comprehensive testing equipment.',
    about_cert_title: 'Certifications',
    about_cert_desc: 'All our products are CE and ISO certified, meeting international quality standards for construction machinery.',
    about_capacity_title: 'Annual Production Capacity',
    about_capacity_desc: 'With a dedicated workforce of 200+ employees, we produce over 500 concrete pumps annually, serving customers in 50+ countries worldwide.',
    
    // Products Page
    products_page_title: 'Our Products',
    products_small: 'Small Concrete Pump',
    products_medium: 'Medium Concrete Pump',
    products_electric: 'Electric Concrete Pump',
    products_diesel: 'Diesel Concrete Pump',
    products_view_details: 'View Details',
    
    // Cases Page
    cases_title: 'Project Cases',
    cases_desc: 'Discover how our concrete pumps have been successfully deployed in construction projects around the world.',
    
    // Stats
    stat_factory: 'Production Area',
    stat_employees: 'Customer Satisfaction',
    stat_years: 'Years Experience',
    stat_countries: 'Export Countries',
    factory_operational: 'Production Line Active',
    about_us: 'About Us',
    
    // Footer
    footer_rights: 'All rights reserved.',
    footer_download: 'Download Catalog',
  },
  zh: {
    // Navigation
    nav_about: '关于我们',
    nav_products: '产品中心',
    nav_cases: '工程案例',
    nav_quote: '获取报价',
    
    // Hero Section
    hero_slide1_title: '小型混凝土泵',
    hero_slide1_desc: '体积小巧，功能强大，适用于中小型施工现场',
    hero_slide2_title: '四缸柴油混凝土泵',
    hero_slide2_desc: '柴油动力，无需外接电源。适用于山区、偏远道路、水利工程、电力短缺的施工现场以及电压不稳定的场所。',
    hero_slide3_title: '高端混凝土泵',
    hero_slide3_desc: '工程首选，具有更高的稳定性、更强的耐久性、更高的效率、更少的停机时间，以及更低的长期运维成本。',
    hero_cta: '获取报价',
    
    // Factory Section
    factory_title: '1stMach为全球客户提供专业的建筑机械解决方案。',
    factory_desc1: '依托旗下拥有20多年经验的辰东机械厂，我们集研发、生产、制造于一体。',
    factory_desc2: '我们自主研发的智能混凝土输送泵将输送效率提高15%，故障率降低30%。',
    factory_desc3: '凭借可靠的产品和完善的售后服务，我们已为全球数千个基础设施项目提供服务，赢得了广泛认可。',
    factory_desc4: '我们是您值得信赖的建筑机械采购合作伙伴。',
    
    // Features
    feature1_title: '源头厂家',
    feature1_desc: '自有冲压加工车间，独立研发和整机生产',
    feature2_title: '严格质检',
    feature2_desc: '所有成品泵出厂前进行满载液压压力测试',
    feature3_title: '定制生产',
    feature3_desc: '根据客户需求定制电机功率和输送高度',
    feature4_title: '全球售后网络',
    feature4_desc: '海外备件仓库及现场维修服务',
    
    // Team Section
    team_title: '我们的团队',
    team_desc: '汇聚10位资深机械设计专家和2名专职质检人员；拥有20人精英销售团队和10人专业售后团队，提供涵盖研发、质检、销售和售后的全流程专业支持。',
    
    team1_name: '王云波',
    team1_role: '总工程师',
    team1_desc: '从事机械制造领域40年，主导产品研发和技术突破，负责工艺优化、质量管控和技术团队管理。',
    
    team2_name: '王兵',
    team2_role: '新一代技术专家',
    team2_desc: '长期从事机械研发领域深度研究，致力于创新突破，为产品迭代提供坚实技术支撑。',
    
    team3_name: '王少波',
    team3_role: '销售总监',
    team3_desc: '拥有30年工程机械销售丰富经验，负责整体销售规划、渠道拓展及国内外客户对接。',
    
    team4_name: '赵志龙',
    team4_role: '售后支持主管',
    team4_desc: '负责售后运维、设备维护和客户技术对接，带领团队提供全生命周期支持，保障客户体验。',
    
    // Products Section
    products_title: '核心产品',
    product_cta: '获取报价',
    
    // Product Parameters
    param_motor_power: '电机功率',
    param_max_height: '最大输送高度',
    param_output: '理论排量',
    param_cylinder: '缸径',
    param_hopper: '料斗容积',
    param_weight: '整机重量',
    param_dimension: '外形尺寸',
    param_concrete_grade: '适用混凝土等级',
    
    // Contact Section
    contact_title: '联系我们',
    contact_desc: '准备好讨论您的设备需求了吗？联系我们的销售团队，获取个性化服务和有竞争力的报价。',
    contact_address: '中国北京市大兴区亦庄天道联合大厦B座608室',
    contact_hours: '周一至周五：上午9:00 - 下午6:00（北京时间）',
    
    // Quote Form
    form_title: '请求报价',
    form_desc: '填写下方表单，我们的团队将在24小时内与您联系，提供详细的产品规格。',
    form_first_name: '名',
    form_last_name: '姓',
    form_email: '电子邮箱',
    form_phone: '电话号码',
    form_company: '公司名称',
    form_country: '国家',
    form_product: '感兴趣的产品',
    form_quantity: '需求数量',
    form_needs: '描述您的需求和使用场景',
    form_submit: '提交请求',
    form_required: '必填',
    form_select_country: '选择国家',
    form_select_product: '选择产品',
    form_success: '感谢您的咨询！我们将在24小时内与您联系。',
    
    // About Page
    about_title: '关于1stMach',
    about_history_title: '公司发展历程',
    about_history_desc: '1stMach（辰东机械厂）成立于2003年，从一个小作坊发展成为拥有20多年行业经验的领先混凝土泵制造商。',
    about_facility_title: '生产设施',
    about_facility_desc: '我们的先进工厂占地10,000多平方米，配备先进的数控机床、焊接机器人和完善的检测设备。',
    about_cert_title: '资质认证',
    about_cert_desc: '我们所有产品均通过CE和ISO认证，符合建筑机械国际质量标准。',
    about_capacity_title: '年产能',
    about_capacity_desc: '拥有200多名员工的专业团队，年产混凝土泵500多台，服务全球50多个国家的客户。',
    
    // Products Page
    products_page_title: '产品中心',
    products_small: '小型混凝土泵',
    products_medium: '中型混凝土泵',
    products_electric: '电动混凝土泵',
    products_diesel: '柴油混凝土泵',
    products_view_details: '查看详情',
    
    // Cases Page
    cases_title: '工程案例',
    cases_desc: '了解我们的混凝土泵如何在全球各地的建筑项目中成功应用。',
    
    // Stats
    stat_factory: '生产面积',
    stat_employees: '客户满意度',
    stat_years: '行业经验',
    stat_countries: '出口国家',
    factory_operational: '生产线运行中',
    about_us: '关于我们',
    
    // Footer
    footer_rights: '版权所有。',
    footer_download: '下载产品手册',
  },
  ru: {
    // Navigation
    nav_about: 'О нас',
    nav_products: 'Продукция',
    nav_cases: 'Проекты',
    nav_quote: 'Запрос цены',
    
    // Hero Section
    hero_slide1_title: 'Мини бетононасос',
    hero_slide1_desc: 'Компактный и мощный, идеален для малых и средних строительных площадок',
    hero_slide2_title: 'Четырехцилиндровый дизельный бетононасос',
    hero_slide2_desc: 'Дизельное питание, не требует внешнего источника питания. Подходит для горных районов, удаленных дорог, гидротехнических сооружений, строительных площадок с дефицитом электроэнергии и объектов с нестабильным напряжением.',
    hero_slide3_title: 'Премиальный бетононасос',
    hero_slide3_desc: 'Инженерный топ-выбор, отличающийся большей стабильностью, большей долговечностью, более высокой эффективностью, меньшим временем простоя и более низкими долгосрочными затратами на эксплуатацию и обслуживание.',
    hero_cta: 'ЗАПРОСИТЬ ЦЕНУ',
    
    // Factory Section
    factory_title: '1stMach предоставляет профессиональные решения в области строительной техники для клиентов по всему миру.',
    factory_desc1: 'Опираясь на нашу дочернюю компанию Chendong Machinery Factory с более чем 20-летним опытом, мы объединяем НИОКР, производство и изготовление.',
    factory_desc2: 'Наш интеллектуальный бетононасос собственной разработки повышает эффективность транспортировки на 15% и снижает частоту отказов на 30%.',
    factory_desc3: 'Благодаря надежной продукции и комплексному послепродажному обслуживанию мы обслужили тысячи инфраструктурных проектов по всему миру и получили широкое признание.',
    factory_desc4: 'Мы — ваш надежный партнер в закупках строительной техники.',
    
    // Features
    feature1_title: 'Прямой производитель',
    feature1_desc: 'Собственный штамповочный и механический цех, независимые НИОКР и полный цикл производства',
    feature2_title: 'Строгий контроль качества',
    feature2_desc: 'Полная гидравлическая проверка под нагрузкой всех насосов перед отгрузкой',
    feature3_title: 'Индивидуальное производство',
    feature3_desc: 'Настройка мощности двигателя и высоты подачи по требованиям клиента',
    feature4_title: 'Глобальная сервисна�� сеть',
    feature4_desc: 'Зарубежные склады запчастей и выездное обслуживание',
    
    // Team Section
    team_title: 'Наша команда',
    team_desc: 'Объединяет 10 старших экспертов по механическому проектированию и 2 специалистов по контролю качества; а также элитную команду продаж из 20 человек и команду послепродажного обслуживания из 10 человек, обеспечивая полную профессиональную поддержку в области НИОКР, контроля качества, продаж и послепродажного обслуживания.',
    
    team1_name: 'Юньбо Ван',
    team1_role: 'Главный инженер',
    team1_desc: 'Посвятил 40 лет машиностроению, руководит разработкой продукции и техническими прорывами, контролирует оптимизацию процессов, качество и управление техническими командами.',
    
    team2_name: 'Бин Ван',
    team2_role: 'Технический эксперт нового поколения',
    team2_desc: 'Долгое время занимается глубокими исследованиями в области механических разработок, демонстрирует приверженность инновациям, обеспечивает техническую поддержку для итерации продукции.',
    
    team3_name: 'Шаобо Ван',
    team3_role: 'Директор по продажам',
    team3_desc: 'Имеет 30-летний опыт в продажах строительной техники, отвечает за планирование продаж, развитие каналов и связь с клиентами.',
    
    team4_name: 'Чжилун Чжао',
    team4_role: 'Руководитель послепродажной поддержки',
    team4_desc: 'Контролирует послепродажное обслуживание, техническое обслуживание оборудования и техническую связь с клиентами, обеспечивая полную поддержку жизненного цикла.',
    
    // Products Section
    products_title: 'Основная продукция',
    product_cta: 'Запросить цену',
    
    // Product Parameters
    param_motor_power: 'Мощность двигателя',
    param_max_height: 'Макс. высота подачи',
    param_output: 'Теоретическая производительность',
    param_cylinder: 'Диаметр цилиндра',
    param_hopper: 'Объем бункера',
    param_weight: 'Общий вес',
    param_dimension: 'Габаритные размеры',
    param_concrete_grade: 'Класс бетона',
    
    // Contact Section
    contact_title: 'Связаться с нами',
    contact_desc: 'Готовы обсудить ваши потребности в оборудовании? Свяжитесь с нашей командой продаж для персонализированной помощи и конкурентных цен.',
    contact_address: 'Комната 608, Здание B, Тянь Дао Юнайтед Плаза, Ичжуан, район Дасин, Пекин, Китай',
    contact_hours: 'Понедельник - Пятница: 9:00 - 18:00 (GMT+8)',
    
    // Quote Form
    form_title: 'Запрос цены',
    form_desc: 'Заполните форму ниже, и наша команда свяжется с вами в течение 24 часов для предоставления подробных технических характеристик.',
    form_first_name: 'Имя',
    form_last_name: 'Фамилия',
    form_email: 'Электронная почта',
    form_phone: 'Телефон',
    form_company: 'Название компании',
    form_country: 'Страна',
    form_product: 'Интересующий продукт',
    form_quantity: 'Требуемое количество',
    form_needs: 'Опишите ваши потребности и сценарий использования',
    form_submit: 'Отправить запрос',
    form_required: 'Обязательно',
    form_select_country: 'Выберите страну',
    form_select_product: 'Выберите продукт',
    form_success: 'Спасибо! Мы свяжемся с вами в течение 24 часов.',
    
    // About Page
    about_title: 'О компании 1stMach',
    about_history_title: 'История компании',
    about_history_desc: 'Основанная в 2003 году, 1stMach (Завод Chendong Machinery) выросла из небольшой мастерской в ведущего производителя бетононасосов с более чем 20-летним опытом в отрасли.',
    about_facility_title: 'Производственные мощности',
    about_facility_desc: 'Наш современный завод занимает более 10 000 квадратных метров и оснащен передовыми станками с ЧПУ, сварочными роботами и комплексным испытательным оборудованием.',
    about_cert_title: 'Сертификаты',
    about_cert_desc: 'Вся наша продукция имеет сертификаты CE и ISO, соответствует международным стандартам качества строительной техники.',
    about_capacity_title: 'Годовая производственная мощность',
    about_capacity_desc: 'С командой из более чем 200 сотрудников мы производим более 500 бетононасосов ежегодно, обслуживая клиентов в более чем 50 странах мира.',
    
    // Products Page
    products_page_title: 'Наша продукция',
    products_small: 'Малый бетононасос',
    products_medium: 'Средний бетононасос',
    products_electric: 'Электрический бетононасос',
    products_diesel: 'Дизельный бетононасос',
    products_view_details: 'Подробнее',
    
    // Cases Page
    cases_title: 'Проекты',
    cases_desc: 'Узнайте, как наши бетононасосы успешно применялись в строительных проектах по всему миру.',
    
    // Stats
    stat_factory: 'Производственная площадь',
    stat_employees: 'Удовлетворенность клиентов',
    stat_years: 'Лет опыта',
    stat_countries: 'Экспорт в страны',
    factory_operational: 'Производственная линия активна',
    about_us: 'О нас',
    
    // Footer
    footer_rights: 'Все права защищены.',
    footer_download: 'Скачать каталог',
  },
  es: {
    // Navigation
    nav_about: 'Nosotros',
    nav_products: 'Productos',
    nav_cases: 'Proyectos',
    nav_quote: 'Cotización',
    
    // Hero Section
    hero_slide1_title: 'Bomba de Concreto Mini',
    hero_slide1_desc: 'Compacta pero potente, ideal para obras de construcción pequeñas y medianas',
    hero_slide2_title: 'Bomba de concreto diésel de cuatro cilindros',
    hero_slide2_desc: 'Energía diésel, no requiere fuente de alimentación externa. Adecuada para zonas montañosas, carreteras remotas, proyectos de conservación de agua, obras con escasez de energía y sitios con voltaje inestable.',
    hero_slide3_title: 'Bomba de concreto premium',
    hero_slide3_desc: 'La opción preferida en ingeniería, con mayor estabilidad, mayor durabilidad, mayor eficiencia, menos tiempo de inactividad y menores costos de operación y mantenimiento a largo plazo.',
    hero_cta: 'SOLICITAR COTIZACIÓN',
    
    // Factory Section
    factory_title: '1stMach proporciona soluciones profesionales de maquinaria de construcción para clientes globales.',
    factory_desc1: 'Respaldados por nuestra subsidiaria Chendong Machinery Factory con más de 20 años de experiencia, integramos I+D, producción y fabricación.',
    factory_desc2: 'Nuestra bomba inteligente de entrega de concreto de desarrollo propio aumenta la eficiencia de transporte en un 15% y reduce la tasa de fallas en un 30%.',
    factory_desc3: 'Con productos confiables y servicio postventa integral, hemos servido a miles de proyectos de infraestructura en todo el mundo y ganado amplio reconocimiento.',
    factory_desc4: 'Somos su socio de confianza para la adquisición de maquinaria de construcción.',
    
    // Features
    feature1_title: 'Fabricante Directo',
    feature1_desc: 'Taller propio de estampado y mecanizado, I+D independiente y producción completa de máquinas',
    feature2_title: 'Sistema de QC Estricto',
    feature2_desc: 'Prueba de presión hidráulica a plena carga para todas las bombas terminadas antes de la entrega',
    feature3_title: 'Producción Personalizada',
    feature3_desc: 'Personalización de potencia del motor y altura de transporte según los requisitos del cliente',
    feature4_title: 'Red de Postventa Global',
    feature4_desc: 'Almacenes de repuestos en el extranjero más servicio de mantenimiento in situ',
    
    // Team Section
    team_title: 'Nuestro Equipo',
    team_desc: 'Reúne a 10 expertos senior en diseño mecánico y 2 personal de control de calidad a tiempo completo; también cuenta con un equipo de ventas de élite de 20 miembros y un equipo de postventa dedicado de 10 miembros, brindando soporte profesional completo que abarca I+D, control de calidad, ventas y servicios postventa.',
    
    team1_name: 'Yunbo Wang',
    team1_role: 'Ingeniero Jefe',
    team1_desc: 'Ha dedicado 40 años al campo de la fabricación de maquinaria, liderando el desarrollo de productos y avances técnicos, supervisando la optimización de procesos, control de calidad y gestión de equipos técnicos.',
    
    team2_name: 'Bing Wang',
    team2_role: 'Experto Técnico de Nueva Generación',
    team2_desc: 'Ha estado comprometido durante mucho tiempo en la investigación profunda en el campo del desarrollo mecánico, demostrando un fuerte compromiso con los avances innovadores, proporcionando soporte técnico sólido para la iteración de productos.',
    
    team3_name: 'Shaobo Wang',
    team3_role: 'Director de Ventas',
    team3_desc: 'Tiene 30 años de amplia experiencia en el sector de ventas de maquinaria de construcción, es responsable de la planificación general de ventas, desarrollo de canales y enlace con clientes nacionales y extranjeros.',
    
    team4_name: 'Zhilong Zhao',
    team4_role: 'Jefe de Soporte Postventa',
    team4_desc: 'Supervisa la operación y mantenimiento postventa, mantenimiento de equipos y enlace técnico con clientes, lidera su equipo para brindar soporte de ciclo de vida completo para garantizar la experiencia del cliente.',
    
    // Products Section
    products_title: 'Productos Principales',
    product_cta: 'Solicitar Cotización',
    
    // Product Parameters
    param_motor_power: 'Potencia del Motor',
    param_max_height: 'Altura Máx. de Transporte',
    param_output: 'Producción Teórica',
    param_cylinder: 'Diámetro del Cilindro',
    param_hopper: 'Volumen de Tolva',
    param_weight: 'Peso Total',
    param_dimension: 'Dimensión General',
    param_concrete_grade: 'Grado de Concreto Aplicable',
    
    // Contact Section
    contact_title: 'Contáctenos',
    contact_desc: '¿Listo para discutir sus necesidades de equipo? Contacte a nuestro equipo de ventas para asistencia personalizada y cotizaciones competitivas.',
    contact_address: 'Habitación 608, Edificio B, Tian Dao United Plaza, Yizhuang, Distrito Daxing, Beijing, China',
    contact_hours: 'Lunes - Viernes: 9:00 AM - 6:00 PM (GMT+8)',
    
    // Quote Form
    form_title: 'Solicitar Cotización',
    form_desc: 'Complete el formulario a continuación y nuestro equipo lo contactará dentro de las 24 horas para proporcionar especificaciones detalladas del producto.',
    form_first_name: 'Nombre',
    form_last_name: 'Apellido',
    form_email: 'Correo Electrónico',
    form_phone: 'Número de Teléfono',
    form_company: 'Nombre de la Empresa',
    form_country: 'País',
    form_product: 'Producto de Interés',
    form_quantity: 'Cantidad Requerida',
    form_needs: 'Describa sus necesidades y caso de uso',
    form_submit: 'Enviar Solicitud',
    form_required: 'Requerido',
    form_select_country: 'Seleccione un país',
    form_select_product: 'Seleccione un producto',
    form_success: '¡Gracias! Nos pondremos en contacto con usted dentro de las 24 horas.',
    
    // About Page
    about_title: 'Acerca de 1stMach',
    about_history_title: 'Historia de la Empresa',
    about_history_desc: 'Fundada en 2003, 1stMach (Fábrica de Maquinaria Chendong) ha crecido de un pequeño taller a un fabricante líder de bombas de concreto con más de 20 años de experiencia en la industria.',
    about_facility_title: 'Instalaciones de Producción',
    about_facility_desc: 'Nuestra fábrica de última generación abarca más de 10,000 metros cuadrados, equipada con máquinas CNC avanzadas, robots de soldadura y equipo de prueba integral.',
    about_cert_title: 'Certificaciones',
    about_cert_desc: 'Todos nuestros productos tienen certificación CE e ISO, cumpliendo con los estándares internacionales de calidad para maquinaria de construcción.',
    about_capacity_title: 'Capacidad de Producción Anual',
    about_capacity_desc: 'Con una fuerza laboral dedicada de más de 200 empleados, producimos más de 500 bombas de concreto anualmente, sirviendo a clientes en más de 50 países en todo el mundo.',
    
    // Products Page
    products_page_title: 'Nuestros Productos',
    products_small: 'Bomba de Concreto Pequeña',
    products_medium: 'Bomba de Concreto Mediana',
    products_electric: 'Bomba de Concreto Eléctrica',
    products_diesel: 'Bomba de Concreto Diésel',
    products_view_details: 'Ver Detalles',
    
    // Cases Page
    cases_title: 'Casos de Proyectos',
    cases_desc: 'Descubra cómo nuestras bombas de concreto se han desplegado con éxito en proyectos de construcción en todo el mundo.',
    
    // Stats
    stat_factory: 'Área de Producción',
    stat_employees: 'Satisfacción del Cliente',
    stat_years: 'Años de Experiencia',
    stat_countries: 'Países de Exportación',
    factory_operational: 'Línea de Producción Activa',
    about_us: 'Sobre Nosotros',
    
    // Footer
    footer_rights: 'Todos los derechos reservados.',
    footer_download: 'Descargar Catálogo',
  },
  ar: {
    // Navigation
    nav_about: 'من نحن',
    nav_products: 'المنتجات',
    nav_cases: 'المشاريع',
    nav_quote: 'طلب عرض سعر',
    
    // Hero Section
    hero_slide1_title: 'مضخة خرسانة صغيرة',
    hero_slide1_desc: 'صغيرة الحجم وقوية، مثالية لمواقع البناء الصغيرة والمتوسطة',
    hero_slide2_title: 'مضخة خرسانة ديزل بأربع أسطوانات',
    hero_slide2_desc: 'تعمل بالديزل، لا تحتاج إلى مصدر طاقة خارجي. مناسبة للمناطق الجبلية، والطرق النائية، ومشاريع الموارد المائية، ومواقع البناء التي تعاني من نقص في الطاقة، والمواقع ذات الجهد الكهربائي غير المستقر.',
    hero_slide3_title: 'مضخة خرسانة فاخرة',
    hero_slide3_desc: 'الخيار الأول في الهندسة، يتميز بثبات أكبر ومتانة أكبر وكفاءة أعلى ووقت توقف أقل وتكاليف تشغيل وصيانة أقل على المدى الطويل.',
    hero_cta: 'طلب عرض سعر',
    
    // Factory Section
    factory_title: '1stMach توفر حلول آلات البناء المهنية للعملاء في جميع أنحاء العالم.',
    factory_desc1: 'بدعم من مصنع تشيندونج للآلات التابع لنا بخبرة تزيد عن 20 عامًا، نحن ندمج البحث والتطوير والإنتاج والتصنيع.',
    factory_desc2: 'مضخة توصيل الخرسانة الذكية المطورة ذاتيًا ترفع كفاءة النقل بنسبة 15% وتقلل معدل الأعطال بنسبة 30%.',
    factory_desc3: 'مع المنتجات الموثوقة وخدمة ما بعد البيع الشاملة، خدمنا آلاف مشاريع البنية التحتية في جميع أنحاء العالم وحصلنا على اعتراف واسع.',
    factory_desc4: 'نحن شريكك الموثوق لشراء آلات البناء.',
    
    // Features
    feature1_title: 'مصنع المصدر',
    feature1_desc: 'ورشة ختم وتصنيع خاصة، بحث وتطوير مستقل وإنتاج آلات كاملة',
    feature2_title: 'نظام مراقبة جودة صارم',
    feature2_desc: 'اختبار ضغط هيدروليكي بالحمل الكامل لجميع المضخات النهائية قبل التسليم',
    feature3_title: 'إنتاج مخصص',
    feature3_desc: 'تخصيص طاقة المحرك وارتفاع النقل وفقًا لمتطلبات العميل',
    feature4_title: 'شبكة خدمة ما بعد البيع العالمية',
    feature4_desc: 'مستودعات قطع غيار في الخارج بالإضافة إلى خدمة الصيانة في الموقع',
    
    // Team Section
    team_title: 'فريقنا',
    team_desc: 'يجمع 10 خبراء كبار في التصميم الميكانيكي و2 موظفين متفرغين لمراقبة الجودة؛ كما يضم فريق مبيعات نخبة من 20 عضوًا وفريق خدمة ما بعد البيع مخصص من 10 أعضاء، يوفر دعمًا مهنيًا كاملاً يغطي البحث والتطوير ومراقبة الجودة والمبيعات وخدمات ما بعد البيع.',
    
    team1_name: 'يونبو وانغ',
    team1_role: 'كبير المهندسين',
    team1_desc: 'كرّس 40 عامًا في مجال تصنيع الآلات، يقود تطوير المنتجات والاختراقات التقنية، ويشرف على تحسين العمليات ومراقبة الجودة وإدارة الفرق التقنية.',
    
    team2_name: 'بينغ وانغ',
    team2_role: 'خبير تقني من الجيل الجديد',
    team2_desc: 'يعمل منذ فترة طويلة في البحث المعمق في مجال البحث والتطوير الميكانيكي، ويظهر التزامًا قويًا بالاختراقات المبتكرة، ويوفر دعمًا تقنيًا قويًا لتكرار المنتج.',
    
    team3_name: 'شاوبو وانغ',
    team3_role: 'مدير المبيعات',
    team3_desc: 'لديه 30 عامًا من الخبرة الواسعة في قطاع مبيعات آلات البناء، وهو مسؤول عن التخطيط العام للمبيعات وتطوير القنوات والاتصال بالعملاء في الداخل والخارج.',
    
    team4_name: 'تشيلونغ تشاو',
    team4_role: 'رئيس دعم ما بعد البيع',
    team4_desc: 'يشرف على عمليات ما بعد البيع والصيانة وصيانة المعدات والاتصال التقني بالعملاء، ويقود فريقه لتقديم دعم دورة الحياة الكاملة لضمان تجربة العميل.',
    
    // Products Section
    products_title: 'المنتجات الأساسية',
    product_cta: 'طلب عرض سعر',
    
    // Product Parameters
    param_motor_power: 'قوة المحرك',
    param_max_height: 'أقصى ارتفاع نقل',
    param_output: 'الإنتاج النظري',
    param_cylinder: 'قطر الأسطوانة',
    param_hopper: 'حجم القادوس',
    param_weight: 'الوزن الكلي',
    param_dimension: 'الأبعاد الكلية',
    param_concrete_grade: 'درجة الخرسانة المطبقة',
    
    // Contact Section
    contact_title: 'تواصل معنا',
    contact_desc: 'هل أنت مستعد لمناقشة احتياجاتك من المعدات؟ اتصل بفريق المبيعات لدينا للحصول على مساعدة مخصصة وأسعار تنافسية.',
    contact_address: 'غرفة 608، المبنى B، تيان داو يونايتد بلازا، ييتشوانغ، منطقة داشينغ، بكين، الصين',
    contact_hours: 'الاثنين - الجمعة: 9:00 صباحًا - 6:00 مساءً (GMT+8)',
    
    // Quote Form
    form_title: 'طلب عرض سعر',
    form_desc: 'املأ النموذج أدناه، وسيتصل بك فريقنا خلال 24 ساعة لتزويدك بمواصفات المنتج التفصيلية.',
    form_first_name: 'الاسم الأول',
    form_last_name: 'اسم العائلة',
    form_email: 'عنوان البريد الإلكتروني',
    form_phone: 'رقم الهاتف',
    form_company: 'اسم الشركة',
    form_country: 'البلد',
    form_product: 'المنتج المهتم به',
    form_quantity: 'الكمية المطلوبة',
    form_needs: 'صف احتياجاتك وحالة الاستخدام',
    form_submit: 'إرسال الطلب',
    form_required: 'مطلوب',
    form_select_country: 'اختر بلدًا',
    form_select_product: 'اختر منتجًا',
    form_success: 'شكرًا لك! سنتواصل معك خلال 24 ساعة.',
    
    // About Page
    about_title: 'عن 1stMach',
    about_history_title: 'تاريخ الشركة',
    about_history_desc: 'تأسست في عام 2003، نمت 1stMach (مصنع تشيندونغ للآلات) من ورشة صغيرة إلى شركة رائدة في تصنيع مضخات الخرسانة مع أكثر من 20 عامًا من الخبرة في الصناعة.',
    about_facility_title: 'مرافق الإنتاج',
    about_facility_desc: 'يمتد مصنعنا الحديث على مساحة تزيد عن 10,000 متر مربع، مجهز بآلات CNC متقدمة وروبوتات لحام ومعدات اختبار شاملة.',
    about_cert_title: 'الشهادات',
    about_cert_desc: 'جميع منتجاتنا معتمدة من CE و ISO، وتلبي المعايير الدولية لجودة آلات البناء.',
    about_capacity_title: 'الطاقة الإنتاجية السنوية',
    about_capacity_desc: 'مع قوة عاملة مخصصة تضم أكثر من 200 موظف، ننتج أكثر من 500 مضخة خرسانة سنويًا، نخدم العملاء في أكثر من 50 دولة حول العالم.',
    
    // Products Page
    products_page_title: 'منتجاتنا',
    products_small: 'مضخة خرسانة صغيرة',
    products_medium: 'مضخة خرسانة متوسطة',
    products_electric: 'مضخة خرسانة كهربائية',
    products_diesel: 'مضخة خرسانة ديزل',
    products_view_details: 'عرض التفاصيل',
    
    // Cases Page
    cases_title: 'حالات المشاريع',
    cases_desc: 'اكتشف كيف تم نشر مضخات الخرسانة لدينا بنجاح في مشاريع البناء حول العالم.',
    
    // Stats
    stat_factory: 'مساحة الإنتاج',
    stat_employees: 'رضا العملاء',
    stat_years: 'سنوات الخبرة',
    stat_countries: 'دول التصدير',
    factory_operational: 'خط الإنتاج نشط',
    about_us: 'من نحن',
    
    // Footer
    footer_rights: 'جميع الحقوق محفوظة.',
    footer_download: 'تحميل الكتالوج',
  },
} as const;

export function getTranslation(locale: Locale, key: TranslationKey): string {
  return translations[locale][key] || translations.en[key] || key;
}

export function t(locale: Locale) {
  return (key: TranslationKey): string => getTranslation(locale, key);
}
