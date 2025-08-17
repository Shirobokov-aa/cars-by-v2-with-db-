import { pgTable, text, timestamp, serial, integer, boolean } from 'drizzle-orm/pg-core';

// Список доступных иконок
export const ICON_NAMES = [
    'car',
    'clock',
    'fileCheck',
    'shield',
    'fileText',
    'badgeDollarSign',
    'user',
    'trendingDown',
    'creditCard',
    'star',
    'send'
] as const;

// Список доступных типов контента для вариантов выкупа
export const CONTENT_TYPES = ['title', 'paragraph', 'list'] as const;

export const heroSection = pgTable('hero_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    buttonText: text('button_text').notNull(),
    imageBase64: text('image_base64').notNull().default('/img/image-banner-new.jpg'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const advantagesSection = pgTable('advantages_section', {
    id: serial('id').primaryKey(),
    icon: text('icon').notNull().$type<typeof ICON_NAMES[number]>(),
    title: text('title').notNull(),
    order: serial('order').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const aboutSection = pgTable('about_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const aboutContent = pgTable('about_content', {
    id: serial('id').primaryKey(),
    type: text('type').notNull().$type<typeof CONTENT_TYPES[number]>(),
    content: text('content').notNull(),
    style: text('style'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const aboutFeatures = pgTable('about_features', {
    id: serial('id').primaryKey(),
    content: text('content').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const carsBuySection = pgTable('cars_buy_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const carsBuySectionItems = pgTable('cars_buy_section_items', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    slug: text('slug').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const regionsSection = pgTable('regions_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    subtitle: text('subtitle').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const regions = pgTable('regions', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    slug: text('slug').notNull(),
    description: text('description'),
    advantages: text('advantages').array(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='), // Пустое прозрачное изображение по умолчанию
    imageName: text('image_name'),
    imageSize: text('image_size'),
    order: serial('order').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const regionsContent = pgTable('regions_content', {
    id: serial('id').primaryKey(),
    regionId: integer('region_id').references(() => regions.id, {
        onDelete: 'cascade'
    }).notNull(),
    type: text('type').notNull().$type<typeof CONTENT_TYPES[number]>(),
    content: text('content').notNull(),
    style: text('style'), // JSON строка для стилей
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const faqSection = pgTable('faq_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

export const faqItems = pgTable('faq_items', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

export const procedureSection = pgTable('procedure_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const procedureItems = pgTable('procedure_items', {
    id: serial('id').primaryKey(),
    stage: text('stage').notNull(),
    icon: text('icon').notNull(),
    time: text('time').notNull(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    button: text('button'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const teamSection = pgTable('team_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const teamMembers = pgTable("team_members", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    position: text("position").notNull(),
    imageBase64: text("image_base64").notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    order: integer("order").default(0),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
})

export const testimonialSection = pgTable('testimonial_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const testimonials = pgTable('testimonials', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    text: text('text').notNull(),
    rating: integer('rating').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const carEvaluationSection = pgTable('car_evaluation_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    buttonText: text('button_text').notNull(),
    phoneNumber: text('phone_number').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const carEvaluationBenefits = pgTable('car_evaluation_benefits', {
    id: serial('id').primaryKey(),
    icon: text('icon').notNull().$type<typeof ICON_NAMES[number]>(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Варианты выкупа
export const buyoutOptionsSection = pgTable('buyout_options_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    subtitle: text('subtitle'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const buyoutOptions = pgTable('buyout_options', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    slug: text('slug').notNull(),
    description: text('description').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='), // Пустое прозрачное изображение по умолчанию
    imageName: text('image_name'),
    imageSize: text('image_size'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const buyoutOptionsContent = pgTable('buyout_options_content', {
    id: serial('id').primaryKey(),
    optionId: integer('option_id').references(() => buyoutOptions.id, {
        onDelete: 'cascade'
    }).notNull(),
    type: text('type').notNull().$type<typeof CONTENT_TYPES[number]>(),
    content: text('content').notNull(),
    style: text('style'), // JSON строка для стилей
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Преимущества продажи авто
export const carSellingBenefits = pgTable('car_selling_benefits', {
    id: serial('id').primaryKey(),
    icon: text('icon').notNull(), // 'User', 'TrendingDown', etc.
    title: text('title').notNull(),
    description: text('description').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Преимущества продажи авто для разных страниц
export const buyoutOptionsCarSellingBenefits = pgTable('buyout_options_car_selling_benefits', {
    id: serial('id').primaryKey(),
    icon: text('icon').notNull(), // 'User', 'TrendingDown', etc.
    title: text('title').notNull(),
    description: text('description').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const regionsCarSellingBenefits = pgTable('regions_car_selling_benefits', {
    id: serial('id').primaryKey(),
    icon: text('icon').notNull(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Секция выкупа госномеров
export const stateNumbersSection = pgTable('state_numbers_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    imageName: text('image_name'),
    imageSize: text('image_size'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const stateNumbersContent = pgTable('state_numbers_content', {
    id: serial('id').primaryKey(),
    type: text('type').notNull().$type<typeof CONTENT_TYPES[number]>(),
    content: text('content').notNull(),
    style: text('style'), // JSON строка для стилей
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const stateNumbersCarSellingBenefits = pgTable('state_numbers_car_selling_benefits', {
    id: serial('id').primaryKey(),
    icon: text('icon').notNull(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Секция страхования
export const insuranceSection = pgTable('insurance_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    imageName: text('image_name'),
    imageSize: text('image_size'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const insuranceContent = pgTable('insurance_content', {
    id: serial('id').primaryKey(),
    type: text('type').notNull().$type<typeof CONTENT_TYPES[number]>(),
    content: text('content').notNull(),
    style: text('style'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const insuranceCarSellingBenefits = pgTable('insurance_car_selling_benefits', {
    id: serial('id').primaryKey(),
    icon: text('icon').notNull(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Добавляем новые таблицы для страхования
export const insuranceFeatures = pgTable('insurance_features', {
    id: serial('id').primaryKey(),
    content: text('content').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const insurancePartners = pgTable('insurance_partners', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    imageName: text('image_name'),
    imageSize: text('image_size'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Секция обмена автомобилей
export const exchangeSection = pgTable('exchange_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    imageName: text('image_name'),
    imageSize: text('image_size'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const exchangeContent = pgTable('exchange_content', {
    id: serial('id').primaryKey(),
    type: text('type').notNull().$type<typeof CONTENT_TYPES[number]>(),
    content: text('content').notNull(),
    style: text('style'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const exchangeCarSellingBenefits = pgTable('exchange_car_selling_benefits', {
    id: serial('id').primaryKey(),
    icon: text('icon').notNull(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Секция кредитования
export const creditSection = pgTable('credit_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    imageName: text('image_name'),
    imageSize: text('image_size'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const creditContent = pgTable('credit_content', {
    id: serial('id').primaryKey(),
    type: text('type').notNull().$type<typeof CONTENT_TYPES[number]>(),
    content: text('content').notNull(),
    style: text('style'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const creditCarSellingBenefits = pgTable('credit_car_selling_benefits', {
    id: serial('id').primaryKey(),
    icon: text('icon').notNull(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const creditFeatures = pgTable('credit_features', {
    id: serial('id').primaryKey(),
    content: text('content').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const creditPartners = pgTable('credit_partners', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    imageName: text('image_name'),
    imageSize: text('image_size'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const guaranteeSection = pgTable('guarantee_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    imageName: text('image_name'),
    imageSize: text('image_size'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const guaranteeContent = pgTable('guarantee_content', {
    id: serial('id').primaryKey(),
    type: text('type').notNull().$type<typeof CONTENT_TYPES[number]>(),
    content: text('content').notNull(),
    style: text('style'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const guaranteeCarSellingBenefits = pgTable('guarantee_car_selling_benefits', {
    id: serial('id').primaryKey(),
    icon: text('icon').notNull(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const guaranteeFeatures = pgTable('guarantee_features', {
    id: serial('id').primaryKey(),
    content: text('content').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const guaranteeTariffs = pgTable('guarantee_tariffs', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    price: text('price').notNull(),
    imageBase64: text('image_base64').notNull().default('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
    imageName: text('image_name'),
    imageSize: text('image_size'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Документы
export const docsSection = pgTable('docs_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const docsRequiredItems = pgTable('docs_required_items', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description'),
    highlight: boolean('highlight').default(false),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const docsValueIncreaseItems = pgTable('docs_value_increase_items', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const docsDownloadableItems = pgTable('docs_downloadable_items', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    fileUrl: text('file_url').notNull(),
    fileName: text('file_name'),
    fileSize: text('file_size'),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Контакты
export const contactsSection = pgTable('contacts_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    phone: text('phone').notNull(),
    email: text('email').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const contactsOffices = pgTable('contacts_offices', {
    id: serial('id').primaryKey(),
    address: text('address').notNull(),
    coordinates: text('coordinates').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const contactsSocials = pgTable('contacts_socials', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    url: text('url').notNull(),
    icon: text('icon').notNull(),
    order: integer('order').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Каталог автомобилей
export const carsSection = pgTable('cars_section', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const cars = pgTable('cars', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    slug: text('slug').notNull(),
    description: text('description').notNull(),
    price: integer('price').notNull(),
    features: text('features').array(),
    images: text('images').array(),
    order: integer('order').notNull().default(0),
    year: integer('year').notNull(),
    mileage: text('mileage').notNull(),
    engine: text('engine').notNull(),
    transmission: text('transmission').notNull(),
    drive: text('drive').notNull(),
    body: text('body').notNull(),
    color: text('color').notNull(),
    condition: text('condition').notNull(),
    documents: text('documents').notNull(),
    history: text('history'),
    inStock: boolean('in_stock').default(true),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

// Администратор
export const admins = pgTable('admins', {
    id: serial('id').primaryKey(),
    email: text('email').notNull().unique(),
    password: text('password').notNull(),
    name: text('name').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

