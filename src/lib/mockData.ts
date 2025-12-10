//todo: remove mock functionality
import { Product } from '@/components/ProductCard';
// import smartwatchImg from '@assets/generated_images/Smartwatch_product_image_15b2e6a6.png';
// import speakerImg from '@assets/generated_images/Bluetooth_speaker_product_63e35411.png';
// import tabletImg from '@assets/generated_images/Tablet_product_image_215383c1.png';
// import keyboardImg from '@assets/generated_images/Gaming_keyboard_product_0083062a.png';
// import hubImg from '@assets/generated_images/Charging_hub_product_13fa9148.png';
// import mouseImg from '@assets/generated_images/Wireless_mouse_product_7d95b799.png';
// import standImg from '@assets/generated_images/Laptop_stand_product_a05002b4.png';
// import laptopImg from '@assets/generated_images/Laptop_category_showcase_1d1bc2ad.png';
// import smartphoneImg from '@assets/generated_images/Smartphone_category_showcase_87da54d7.png';
// import headphonesImg from '@assets/generated_images/Headphones_category_showcase_22fbb22f.png';
// import cameraImg from '@assets/generated_images/Camera_category_showcase_a2de1f7c.png';
import machine from "@assets/generated_images/EECI.png";
import RangeofUltrasonicThicknessGauges from "@assets/generated_images/Range-of-Ultrasonic-Thickness-Gauges.png";
import DIGITAL_POCKET_DOSIMETER from "@assets/generated_images/DIGITAL_POCKET_DOSIMETER.png";
import EECIFLUXPortablePowerSource from "@assets/generated_images/EECIFLUX-Portable-Power-Source.png";
import DSMRadiationSurveyMeter from "@assets/generated_images/DSM_Radiation-Survey-Meter.png";
import ultrasonicflawdetectormistakes from "@assets/generated_images/ultrasonic-flaw-detector-mistakes.png";
import flawdetection from "../../public/WhatsApp Image 2025-12-07 at 11.56.10 AM (1).jpeg"
import flawdetection2 from "../../public/WhatsApp Image 2025-12-07 at 11.56.10 AM.jpeg"

export const mockProducts: Product[] = [
  {
    id: "1",
    name: { en: "Gamma Radiation Monitor", ar: "ساعة ذكية متميزة" },
    price: 299,
    image: machine,
    category: "accessories",
    description: {
      en: "Staying Safe Around Radiation: Why the Gamma Radiation Monitor Matters\nWhether it’s in a nuclear power plant or hospital’s radiotherapy room, one thing is always top priority: safety around radiation. Gamma radiation, in particular, is invisible, powerful, and can pose serious health risks if not properly monitored.",
      ar: "تتبع لياقة متقدم مع مراقبة معدل ضربات القلب و GPS",
    },
    specs: {
      en: [
        "Real-time gamma radiation monitoring",
        "Large LED display readable from a distance",
        "Audio and visual alarm system",
        "High-accuracy calibrated readings (AERB & NABL accredited)",
        "Supports internal and external GM tubes",
        "Durable, compact design for industrial and medical use",
      ],
      ar: [
        "مراقبة فورية لإشعاع جاما",
        "شاشة LED كبيرة قابلة للقراءة من مسافة",
        "نظام إنذار صوتي وضوئي",
        "قراءات عالية الدقة بمعايرة معتمدة من AERB وNABL",
        "يدعم أنابيب GM الداخلية والخارجية",
        "تصميم متين ومضغوط للاستخدام الصناعي والطبي",
      ],
    },
  },
  {
    id: "2",
    name: { en: "Ultrasonic Thickness Gauges", ar: "مكبر صوت بلوتوث لاسلكي" },
    price: 149,
    image: RangeofUltrasonicThicknessGauges,
    category: "accessories",
    description: {
      en: "Ultrasonic testing (UT) is a trusted, widely used non-destructive testing (NDT) method for detecting internal flaws in materials. However, even the best ultrasonic flaw detectors won’t deliver accurate results if the operator makes common mistakes.",
      ar: "صوت 360 درجة مع باس عميق وبطارية 12 ساعة",
    },
    specs: {
      en: ["Bluetooth 5.0", "360° sound", "Waterproof IPX7", "12h battery"],
      ar: ["بلوتوث 5.0", "صوت 360°", "مقاوم للماء IPX7", "بطارية 12 ساعة"],
    },
  },
  {
    id: "3",
    name: { en: 'DIGITAL POCKET DOSIMETER"', ar: "جهاز لوحي احترافي 11 بوصة" },
    price: 649,
    image: DIGITAL_POCKET_DOSIMETER,
    category: "DIGITAL POCKET DOSIMETER",
    description: {
      en: "Radiation exposure is a serious concern in many industries. Whether you’re working in a hospital, a nuclear plant, or an industrial facility, it’s critical to know how much ionizing radiation you’re exposed to. That’s where a digital pocket dosimeter comes in.",
      ar: "جهاز لوحي قوي مع دعم القلم للعمل والإبداع",
    },
    specs: {
      en: ['11" Display', "8GB RAM", "256GB Storage", "Stylus included"],
      ar: ["شاشة 11 بوصة", "8 جيجا رام", "تخزين 256 جيجا", "قلم مرفق"],
    },
  },
  {
    id: "4",
    name: { en: "FLUX Portable Power Source", ar: "لوحة مفاتيح ألعاب RGB" },
    price: 129,
    image: EECIFLUXPortablePowerSource,
    category: "accessories",
    description: {
      en: "The EECIFLUX MPI Portable Power Source is designed to meet the diverse energy demands of NDT industries worldwide. this portable power source delivers consistent energy for various applications & job inspection.",
      ar: "لوحة مفاتيح ميكانيكية مع إضاءة RGB قابلة للتخصيص",
    },
    specs: {
      en: [
        "Mechanical switches",
        "RGB backlight",
        "N-key rollover",
        "Programmable keys",
      ],
      ar: [
        "مفاتيح ميكانيكية",
        "إضاءة RGB",
        "N-key rollover",
        "مفاتيح قابلة للبرمجة",
      ],
    },
  },
  {
    id: "5",
    name: { en: "DSM Radiation Survey Meter", ar: "محول USB-C 7 في 1" },
    price: 79,
    image: DSMRadiationSurveyMeter,
    category: "accessories",
    description: {
      en: "It is an advanced instrument for measuring gamma and X-ray radiation. Its rugged, compact design makes it durable and reliable in environments where radiation monitoring is critical. Engineered for precision it supports many applications where safety and compliance is paramount.",
      ar: "محول متعدد المنافذ مع HDMI و USB 3.0 وقارئ بطاقة SD",
    },
    specs: {
      en: ["7 ports", "HDMI 4K@60Hz", "3x USB 3.0", "SD/microSD reader"],
      ar: ["7 منافذ", "HDMI 4K@60Hz", "3x USB 3.0", "قارئ SD/microSD"],
    },
  },
  {
    id: "6",
    name: { en: "Ultra Sonic Flaw Detector Mistakes", ar: "محول USB-C 7 في 1" },
    price: 79,
    image: ultrasonicflawdetectormistakes,
    category: "accessories",
    description: {
      en: "In industries like manufacturing, construction, and maintenance the ability to measure material thickness is critical for product quality, safety, and longevity. Traditional methods like micrometers or calipers fail when it comes to measuring materials that are hard to reach, too thin, or subject to wear and tear. That’s where ultrasonic thickness gauges come in.",
      ar: "محول متعدد المنافذ مع HDMI و USB 3.0 وقارئ بطاقة SD",
    },
    specs: {
      en: ["7 ports", "HDMI 4K@60Hz", "3x USB 3.0", "SD/microSD reader"],
      ar: ["7 منافذ", "HDMI 4K@60Hz", "3x USB 3.0", "قارئ SD/microSD"],
    },
  },
  {
    id: "7",
    name: { en: "Flaw Detector", ar: "محول USB-C 7 في 1" },
    price: 79,
    image: flawdetection,
    category: "accessories",
    description: {
      en: "Ultrasonic testing (UT) is a trusted, widely used non-destructive testing (NDT) method for detecting internal flaws in materials. However, even the best ultrasonic flaw detectors won’t deliver accurate results if the operator makes common mistakes.",
      ar: "محول متعدد المنافذ مع HDMI و USB 3.0 وقارئ بطاقة SD",
    },
    specs: {
      en: ["7 ports", "HDMI 4K@60Hz", "3x USB 3.0", "SD/microSD reader"],
      ar: ["7 منافذ", "HDMI 4K@60Hz", "3x USB 3.0", "قارئ SD/microSD"],
    },
  },
  {
    id: "8",
    name: { en: "Digi Scan", ar: "محول USB-C 7 في 1" },
    price: 79,
    image: flawdetection2,
    category: "accessories",
    description: {
      en: "DIGISCAN DS-702 ultrasonic Flaw detector EECIThe DIGISCAN DS-702 is a robust, portable digital ultrasonic flaw detector by EECI, used in NDT (Non-Destructive Testing) for finding internal defects in materials like aerospace parts, railways, and welds",
      ar: "محول متعدد المنافذ مع HDMI و USB 3.0 وقارئ بطاقة SD",
    },
    specs: {
      en: ["7 ports", "HDMI 4K@60Hz", "3x USB 3.0", "SD/microSD reader"],
      ar: ["7 منافذ", "HDMI 4K@60Hz", "3x USB 3.0", "قارئ SD/microSD"],
    },
  },
];

export const mockTestimonials = [
  {
    id: '1',
    name: { en: 'Sarah Johnson', ar: 'سارة جونسون' },
    role: { en: 'Tech Enthusiast', ar: 'عاشقة التقنية' },
    image: '@assets/generated_images/Customer_testimonial_portrait_1_6d89650a.png',
    rating: 5,
    review: { 
      en: 'Amazing quality products and fast shipping! The customer service was exceptional.',
      ar: 'منتجات ذات جودة مذهلة وشحن سريع! كانت خدمة العملاء استثنائية.'
    }
  },
  {
    id: '2',
    name: { en: 'Michael Chen', ar: 'مايكل تشين' },
    role: { en: 'Professional Photographer', ar: 'مصور محترف' },
    image: '@assets/generated_images/Customer_testimonial_portrait_2_08b63251.png',
    rating: 5,
    review: { 
      en: 'Best place to buy electronics. Great prices and authentic products.',
      ar: 'أفضل مكان لشراء الإلكترونيات. أسعار رائعة ومنتجات أصلية.'
    }
  },
  {
    id: '3',
    name: { en: 'Fatima Al-Rashid', ar: 'فاطمة الراشد' },
    role: { en: 'Software Developer', ar: 'مطورة برمجيات' },
    image: '@assets/generated_images/Customer_testimonial_portrait_3_c61db239.png',
    rating: 5,
    review: { 
      en: 'Excellent experience from start to finish. Highly recommended!',
      ar: 'تجربة ممتازة من البداية إلى النهاية. موصى به بشدة!'
    }
  },
  {
    id: '4',
    name: { en: 'David Martinez', ar: 'ديفيد مارتينيز' },
    role: { en: 'Content Creator', ar: 'منشئ محتوى' },
    image: '@assets/generated_images/Customer_testimonial_portrait_4_3c8f664c.png',
    rating: 5,
    review: { 
      en: 'The product quality exceeded my expectations. Will definitely shop here again!',
      ar: 'جودة المنتج تجاوزت توقعاتي. سأتسوق هنا بالتأكيد مرة أخرى!'
    }
  },
];

export const mockFAQs = [
  {
    question: { en: 'What is your shipping policy?', ar: 'ما هي سياسة الشحن الخاصة بك؟' },
    answer: { 
      en: 'We offer free shipping on orders over $100. Standard shipping takes 3-5 business days, and express shipping is available for next-day delivery.',
      ar: 'نقدم شحن مجاني للطلبات التي تزيد عن 100 دولار. يستغرق الشحن القياسي 3-5 أيام عمل، والشحن السريع متاح للتسليم في اليوم التالي.'
    }
  },
  {
    question: { en: 'What is your return policy?', ar: 'ما هي سياسة الإرجاع؟' },
    answer: { 
      en: 'We accept returns within 30 days of purchase. Products must be in original condition with all accessories and packaging.',
      ar: 'نقبل الإرجاع خلال 30 يومًا من الشراء. يجب أن تكون المنتجات في حالتها الأصلية مع جميع الملحقات والتغليف.'
    }
  },
  {
    question: { en: 'Do you offer warranty on products?', ar: 'هل تقدمون ضمان على المنتجات؟' },
    answer: { 
      en: 'Yes, all our products come with a manufacturer warranty. The warranty period varies by product, typically ranging from 1-2 years.',
      ar: 'نعم، جميع منتجاتنا تأتي مع ضمان الشركة المصنعة. تختلف فترة الضمان حسب المنتج، وعادة ما تتراوح من 1-2 سنة.'
    }
  },
  {
    question: { en: 'How can I track my order?', ar: 'كيف يمكنني تتبع طلبي؟' },
    answer: { 
      en: 'Once your order is shipped, you will receive a tracking number via email. You can use this number to track your package on our website.',
      ar: 'بمجرد شحن طلبك، ستتلقى رقم تتبع عبر البريد الإلكتروني. يمكنك استخدام هذا الرقم لتتبع الطرد على موقعنا.'
    }
  },
];
