export const UNIT_EN: Record<string, string> = {
    kg: 'kg',
    litre: 'litre',
    dozen: 'dozen',
    piece: 'piece',
};

export const unitEn = (unit: string) => UNIT_EN[unit] ?? unit;

export const en = (n: number) => n.toLocaleString('en-US');

export const CATEGORY_EN: Record<string, string> = {
    chal: 'Rice',
    dal: 'Pulses',
    tel: 'Oil',
    sobji: 'Vegetables',
    mach: 'Fish',
    mangsho: 'Meat',
    'dim-dui': 'Eggs & Dairy',
    mosla: 'Spices',
};

const CATEGORY_BN_TO_EN: Record<string, string> = {
    চাল: 'Rice',
    ডাল: 'Pulses',
    তেল: 'Oil',
    সবজি: 'Vegetables',
    মাছ: 'Fish',
    মাংস: 'Meat',
    'ডিম-দুধ': 'Eggs & Dairy',
    মসলা: 'Spices',
};

export const categoryEn = (slugOrName: string) =>
    CATEGORY_EN[slugOrName] ?? CATEGORY_BN_TO_EN[slugOrName] ?? slugOrName;

const PRODUCT_EN_BY_SLUG: Record<string, string> = {
    // Live API products
    'sorno-machi-chal': 'Sonamachi Rice',
    'miniket-chal': 'Miniket Rice',
    'nazir-chal': 'Nazir Rice',
    'batam-size-chal': 'Batam Size Rice',
    'mosur-dal': 'Masoor Dal',
    'mug-dal': 'Mung Dal',
    'chola-dal': 'Chickpeas',
    'aman-dal-khosasila': 'Aman Dal (Khosa Sila)',
    'sorishar-tel': 'Mustard Oil',
    'pam-tel': 'Palm Oil',
    'ghani-banga-sorishar-tel': 'Ghani-Pressed Mustard Oil',
    alu: 'Potato',
    peyaj: 'Onion',
    'kaccha-moric': 'Green Chili',
    begun: 'Eggplant',
    dhenders: 'Okra',
    'rui-mach': 'Rui Fish',
    'telapiya-mach': 'Tilapia',
    'ilish-mach': 'Hilsa Fish',
    'katla-mach': 'Katla Fish',
    'chingri-mach': 'Shrimp (Peeled)',
    'murgi-r-mangsho': 'Chicken Meat',
    'goru-r-mangsho': 'Beef',
    'khasir-mangsho': 'Mutton',
    'hanser-mangsho': 'Duck Meat',
    dim: 'Eggs',
    'dui-dudh': 'Milk',
    doi: 'Yogurt',
    mokhhan: 'Butter (100g)',
    ada: 'Ginger',
    roshun: 'Garlic',
    'morich-gunda': 'Chili Powder',
    'dhanepata-gunda': 'Coriander Powder',

    // Local dataset products (public/product.json)
    'polao-chal': 'Polao Rice',
    'chinigura-chal': 'Chinigura Rice',
    'bri-28-chal': 'BRRI-28 Rice',
    'motor-dal': 'Motor Dal',
    'khesari-dal': 'Khesari Dal',
    'orhor-dal': 'Orhor Dal',
    'soyabean-tel': 'Soybean Oil',
    'sunflower-tel': 'Sunflower Oil',
    'nariker-tel': 'Coconut Oil',
    tomato: 'Tomato',
    fulkopi: 'Cauliflower',
    badhakopi: 'Cabbage',
    lau: 'Bottle Gourd',
    kumra: 'Sweet Pumpkin',
    potol: 'Pointed Gourd',
    korola: 'Bitter Gourd',
    'pangas-mach': 'Pangas Fish',
    'shing-mach': 'Shing Fish',
    'koi-mach': 'Koi Fish',
    'pabda-mach': 'Pabda Fish',
    'boal-mach': 'Boal Fish',
    'broiler-murgi': 'Broiler Chicken',
    'sonali-murgi': 'Sonali Chicken',
    'mohisher-mangsho': 'Buffalo Meat',
    'hanser-dim': 'Duck Eggs',
    'gura-dudh': 'Powdered Milk',
    ghee: 'Ghee',
    'holud-gunda': 'Turmeric Powder',
    jira: 'Cumin',
    elach: 'Cardamom',
    daruchini: 'Cinnamon',
    labongo: 'Cloves',
    golmorich: 'Black Pepper',
};

const PRODUCT_EN_BY_BN: Record<string, string> = {
    'স্বর্ণমাছি চাল': 'Sonamachi Rice',
    'মিনিকেট চাল': 'Miniket Rice',
    'নাজির চাল': 'Nazir Rice',
    'বাটাম সাইজ চাল': 'Batam Size Rice',
    'মসুর ডাল': 'Masoor Dal',
    'মুগ ডাল': 'Mung Dal',
    ছোলা: 'Chickpeas',
    'আমন ডাল (খোসাসিলা)': 'Aman Dal (Khosa Sila)',
    'সরিষার তেল': 'Mustard Oil',
    'পাম তেল': 'Palm Oil',
    'ঘানি ভাঙা সরিষার তেল': 'Ghani-Pressed Mustard Oil',
    আলু: 'Potato',
    'পেঁয়াজ': 'Onion',
    'কাঁচামরিচ': 'Green Chili',
    বেগুন: 'Eggplant',
    'ঢেঁড়স': 'Okra',
    'রুই মাছ': 'Rui Fish',
    তেলাপিয়া: 'Tilapia',
    'ইলিশ মাছ': 'Hilsa Fish',
    'কাতলা মাছ': 'Katla Fish',
    'চিংড়ি মাছ (খোলা)': 'Shrimp (Peeled)',
    'মুরগির মাংস': 'Chicken Meat',
    'গরুর মাংস': 'Beef',
    'খাসির মাংস': 'Mutton',
    'হাঁসের মাংস': 'Duck Meat',
    ডিম: 'Eggs',
    দুধ: 'Milk',
    দই: 'Yogurt',
    'মাখন (১০০ গ্রাম)': 'Butter (100g)',
    আদা: 'Ginger',
    রসুন: 'Garlic',
    'মরিচ গুঁড়া': 'Chili Powder',
    'ধনেপাতা গুঁড়া': 'Coriander Powder',
    'পোলাও চাল': 'Polao Rice',
    'চিনিগুঁড়া চাল': 'Chinigura Rice',
    'ব্রি-২৮ চাল': 'BRRI-28 Rice',
    'মটর ডাল': 'Motor Dal',
    'খেসারি ডাল': 'Khesari Dal',
    'অড়হর ডাল': 'Orhor Dal',
    'সয়াবিন তেল': 'Soybean Oil',
    'সানফ্লাওয়ার তেল': 'Sunflower Oil',
    'নারকেল তেল': 'Coconut Oil',
    টমেটো: 'Tomato',
    ফুলকপি: 'Cauliflower',
    'বাঁধাকপি': 'Cabbage',
    লাউ: 'Bottle Gourd',
    'মিষ্টি কুমড়া': 'Sweet Pumpkin',
    পটল: 'Pointed Gourd',
    করলা: 'Bitter Gourd',
    'পাঙ্গাশ মাছ': 'Pangas Fish',
    'শিং মাছ': 'Shing Fish',
    'কই মাছ': 'Koi Fish',
    'পাবদা মাছ': 'Pabda Fish',
    'বোয়াল মাছ': 'Boal Fish',
    'ব্রয়লার মুরগি': 'Broiler Chicken',
    'সোনালী মুরগি': 'Sonali Chicken',
    'মহিষের মাংস': 'Buffalo Meat',
    'হাঁসের ডিম': 'Duck Eggs',
    'গুঁড়া দুধ': 'Powdered Milk',
    ঘি: 'Ghee',
    'হলুদ গুঁড়া': 'Turmeric Powder',
    জিরা: 'Cumin',
    এলাচ: 'Cardamom',
    দারুচিনি: 'Cinnamon',
    লবঙ্গ: 'Cloves',
    গোলমরিচ: 'Black Pepper',
};

const titleFromSlug = (slug: string) =>
    slug
        .split('-')
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

export const productNameEn = (product: {
    slug?: string;
    nameBn?: string;
    nameEn?: string;
}): string => {
    if (product.nameEn) return product.nameEn;
    if (product.slug && PRODUCT_EN_BY_SLUG[product.slug]) {
        return PRODUCT_EN_BY_SLUG[product.slug];
    }
    if (product.nameBn && PRODUCT_EN_BY_BN[product.nameBn]) {
        return PRODUCT_EN_BY_BN[product.nameBn];
    }
    if (product.slug) return titleFromSlug(product.slug);
    return product.nameBn ?? '';
};

export const MARKET_EN: Record<string, string> = {
    'কারওয়ান বাজার': 'Karwan Bazar',
    'গ্রীন মার্কেট, মিরপুর': 'Green Market, Mirpur',
    'চৌদগ্রাম বাজার': 'Chaudagram Bazar',
    'আমতলী বাজার': 'Amtali Bazar',
    'সদর বাজার': 'Sadar Bazar',
    'বাসারহাট বাজার': 'Basarhat Bazar',
    'মাঠ বাজার': 'Math Bazar',
    'চৌর বাজার': 'Chaur Bazar',
    বাজারহাট: 'Bazarhat',
    'ডবলগেট বাজার': 'Doublegate Bazar',
    আমবাজার: 'Ambazar',
    'চৌরাস্তা বাজার': 'Chaurasta Bazar',
};

export const marketEn = (market: string) => MARKET_EN[market] ?? market;

export const DIVISION_EN: Record<string, string> = {
    ঢাকা: 'Dhaka',
    চট্টগ্রাম: 'Chattogram',
    রাজশাহী: 'Rajshahi',
    ময়মনসিংহ: 'Mymensingh',
    খুলনা: 'Khulna',
    সিলেট: 'Sylhet',
};

export const divisionEn = (division: string) => DIVISION_EN[division] ?? division;
