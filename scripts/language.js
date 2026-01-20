/**
 * 语言切换服务
 * 负责处理网站的多语言切换功能
 */

// 支持的语言
const SUPPORTED_LANGUAGES = ['zh', 'en'];

// 默认语言
const DEFAULT_LANGUAGE = 'zh';

// 语言数据
const LANGUAGE_DATA = {
  zh: {
    // 导航栏
    nav: {
      home: '首页',
      about: '品牌故事',
      contact: '联系我们'
    },
    // 首页
    home: {
      heroTitle: 'MY手提包系列',
      heroSubtitle: '精选优质材料，匠心工艺打造的时尚单品',
      heroButton: '探索系列',
      featuresTitle: '精选系列',
      feature1: {
        title: '经典奢华系列',
        description: '永恒经典，彰显品味'
      },
      feature2: {
        title: '现代简约系列',
        description: '时尚简约，轻盈随行'
      },
      feature3: {
        title: '复古风格系列',
        description: '怀旧经典，独特魅力'
      },
      feature4: {
        title: '高级皮革系列',
        description: '顶级材质，匠心工艺'
      },
      productInfo: '点击查看详情'
    },
    // 关于页面
    about: {
      title: '品牌故事',
      subtitle: '欢迎了解MY手袋的品牌故事！',
      content1: '创立于2024年，奢华手袋致力于打造高品质、时尚设计的手提包系列。我们的品牌理念是将传统工艺与现代设计相结合，为各类人群提供独特而实用的时尚单品。',
      content2: '我们的创始人有着多年的时尚行业经验，对材质和工艺有着极高的要求。每一件手提包都经过精心挑选的材料和严格的制作流程，确保从设计到成品的每一个环节都达到完美。',
      values: '我们的品牌价值观：',
      value1: '品质至上：选用顶级材料，坚持高标准制作工艺',
      value2: '创新设计：紧跟时尚潮流，不断推陈出新',
      value3: '可持续发展：关注环保，采用可持续材料和生产方式',
      value4: '客户至上：倾听客户需求，提供优质的产品和服务',
      content3: '今天，MY手袋已经成为时尚界的新锐品牌，受到了众多时尚爱好者的喜爱。我们将继续努力，为您带来更多优质的手提包产品。'
    },
    // 联系页面
    contact: {
      title: '联系我们',
      subtitle: '如果您对我们的产品有任何问题或建议，欢迎通过以下方式联系我们：',
      contactInfo: '联系信息',
      address: '地址：',
      phone: '电话：',
      email: '邮箱：',
      hours: '营业时间：',
      followUs: '关注我们',
      socialMedia: '关注我们的社交媒体，了解最新产品和促销信息：',
      wechat: '微信公众号：MY手袋',
      facebook: 'Facebook：MY手袋',
      instagram: 'Instagram：@luxury_handbag',
      sendMessage: '发送留言',
      name: '姓名',
      subject: '主题',
      message: '留言内容',
      submit: '提交留言',
      formSuccess: '留言提交成功！我们将尽快与您联系，为您提供更多关于奢华手袋的信息。'
    },
    // 产品详情页
    product: {
      buyNow: '立即购买',
      addToFavorites: '加入收藏',
      features: '产品特点',
      description: '产品描述',
      backToHome: '返回首页',
      buySuccess: '感谢您的购买！我们将尽快为您处理订单，为您带来高品质的奢华手袋体验。',
      favoriteSuccess: '已成功加入收藏！您可以在个人中心查看收藏的商品。'
    },
    // 通用
    common: {
      logo: 'MY手袋',
      copyright: '© 2026 MY手袋. 保留所有权利.',
      loading: '加载中...',
      imageShowcase: '图片展示区'
    }
  },
  en: {
    // 导航栏
    nav: {
      home: 'Home',
      about: 'About Us',
      contact: 'Contact Us'
    },
    // 首页
    home: {
      heroTitle: 'MY Handbag Collection',
      heroSubtitle: 'Exquisite materials, craftsmanship打造的时尚单品',
      heroButton: 'Explore Collection',
      featuresTitle: 'Featured Collection',
      feature1: {
        title: 'Classic Luxury Series',
        description: 'Timeless classic, showcasing taste'
      },
      feature2: {
        title: 'Modern Minimalist Series',
        description: 'Fashionable minimalist, lightweight and portable'
      },
      feature3: {
        title: 'Vintage Style Series',
        description: 'Nostalgic classic, unique charm'
      },
      feature4: {
        title: 'Premium Leather Series',
        description: 'Top-quality materials, craftsmanship'
      },
      productInfo: 'Click for details'
    },
    // 关于页面
    about: {
      title: 'About Us',
      subtitle: 'Welcome to learn about the story of MY Handbags!',
      content1: 'Founded in 2024, Luxury Handbags is dedicated to creating high-quality, fashionably designed handbag collections. Our brand philosophy is to combine traditional craftsmanship with modern design, providing unique and practical fashion items for all types of people.',
      content2: 'Our founder has many years of experience in the fashion industry and has extremely high requirements for materials and craftsmanship. Each handbag goes through carefully selected materials and strict production processes to ensure that every环节 from design to finished product achieves perfection.',
      values: 'Our brand values:',
      value1: 'Quality first: Using top materials, adhering to high standards of production craftsmanship',
      value2: 'Innovative design: Keeping up with fashion trends, constantly introducing new designs',
      value3: 'Sustainable development: Paying attention to environmental protection, using sustainable materials and production methods',
      value4: 'Customer first: Listening to customer needs, providing high-quality products and services',
      content3: 'Today, MY Handbags has become a new brand in the fashion industry, loved by many fashion enthusiasts. We will continue to work hard to bring you more high-quality handbag products.'
    },
    // 联系页面
    contact: {
      title: 'Contact Us',
      subtitle: 'If you have any questions or suggestions about our products, please feel free to contact us through the following methods:',
      contactInfo: 'Contact Information',
      address: 'Address:',
      phone: 'Phone:',
      email: 'Email:',
      hours: 'Business Hours:',
      followUs: 'Follow Us',
      socialMedia: 'Follow our social media to learn about the latest products and promotions:',
      wechat: 'WeChat: MY Handbags',
      facebook: 'Facebook: MY Handbags',
      instagram: 'Instagram: @luxury_handbag',
      sendMessage: 'Send Message',
      name: 'Name',
      subject: 'Subject',
      message: 'Message',
      submit: 'Submit Message',
      formSuccess: 'Message submitted successfully! We will contact you as soon as possible to provide you with more information about luxury handbags.'
    },
    // 产品详情页
    product: {
      buyNow: 'Buy Now',
      addToFavorites: 'Add to Favorites',
      features: 'Product Features',
      description: 'Product Description',
      backToHome: 'Back to Home',
      buySuccess: 'Thank you for your purchase! We will process your order as soon as possible to bring you a high-quality luxury handbag experience.',
      favoriteSuccess: 'Successfully added to favorites! You can view your favorite products in your personal center.'
    },
    // 通用
    common: {
      logo: 'MY Handbags',
      copyright: '© 2026 MY Handbags. All rights reserved.',
      loading: 'Loading...',
      imageShowcase: 'Image Showcase'
    }
  }
};

// 获取当前语言
export function getCurrentLanguage() {
  const savedLang = localStorage.getItem('language');
  return SUPPORTED_LANGUAGES.includes(savedLang) ? savedLang : DEFAULT_LANGUAGE;
}

// 设置语言
export function setLanguage(lang) {
  if (SUPPORTED_LANGUAGES.includes(lang)) {
    localStorage.setItem('language', lang);
    return true;
  }
  return false;
}

// 获取语言数据
export function getLanguageData(lang = getCurrentLanguage()) {
  return LANGUAGE_DATA[lang] || LANGUAGE_DATA[DEFAULT_LANGUAGE];
}

// 切换语言
export function toggleLanguage() {
  const currentLang = getCurrentLanguage();
  const newLang = currentLang === 'zh' ? 'en' : 'zh';
  setLanguage(newLang);
  return newLang;
}

// 初始化语言
export function initLanguage() {
  const currentLang = getCurrentLanguage();
  document.documentElement.lang = currentLang;
  return currentLang;
}