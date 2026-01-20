// 基本交互功能
console.log('Luxury Handbag Collection website loaded successfully!');

// 平滑滚动功能
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// 按钮点击事件
const btn = document.querySelector('.btn');
if (btn) {
  btn.addEventListener('click', function() {
    alert('感谢您的关注！我们的手提包系列将为您带来优雅与品质的完美结合。');
  });
}

// 导入服务模块
import { sendEmail, validateEmail } from './emailService.js';
import { saveFormData, getSavedFormData, clearSavedFormData, exportStorageData } from './dataStorage.js';
import { getCurrentLanguage, setLanguage, getLanguageData, toggleLanguage, initLanguage } from './language.js';

// 表单提交处理
const contactForm = document.querySelector('form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    console.log('Form submitted:', data);
    
    // 验证邮箱格式
    if (!validateEmail(data.email)) {
      alert('请输入有效的邮箱地址');
      return;
    }
    
    // 保存到本地存储
    const saved = saveFormData(data);
    
    // 尝试发送邮件
    sendEmail(data).then(() => {
      alert('留言提交成功！我们将尽快与您联系，为您提供更多关于奢华手袋的信息。');
      this.reset();
    }).catch(error => {
      console.error('邮件发送失败:', error);
      if (saved) {
        alert('留言已保存，我们将尽快与您联系。');
      } else {
        alert('留言提交失败，请稍后重试。');
      }
      this.reset();
    });
  });
}

// 处理语言切换
function handleLanguageSwitch() {
  const lang = this.getAttribute('data-lang');
  console.log('Language switch clicked:', lang);
  
  setLanguage(lang);
  
  // 更新按钮状态
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach(b => b.classList.remove('active'));
  this.classList.add('active');
  
  // 更新页面内容
  updatePageContent();
  console.log('Page content updated for language:', lang);
}

// 语言切换功能
function initLanguageSwitcher() {
  console.log('Initializing language switcher...');
  
  // 初始化语言
  const currentLang = initLanguage();
  console.log('Current language:', currentLang);
  
  // 查找现有的语言切换器
  const langSwitcher = document.querySelector('.language-switcher');
  console.log('Language switcher found:', !!langSwitcher);
  
  if (langSwitcher) {
    console.log('Configuring existing language switcher...');
    
    // 更新按钮状态
    const langBtns = document.querySelectorAll('.lang-btn');
    console.log('Language buttons found:', langBtns.length);
    
    langBtns.forEach(btn => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === currentLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    
    // 添加切换事件
    langBtns.forEach(btn => {
      // 直接添加事件监听器（不尝试移除，因为可能不存在）
      btn.addEventListener('click', handleLanguageSwitch);
      console.log('Event listener added to button:', btn.getAttribute('data-lang'));
    });
    
    console.log('Language switcher events added');
  } else {
    console.error('Language switcher not found!');
    // 如果没有找到语言切换器，尝试创建一个
    createLanguageSwitcher();
  }
}

// 创建语言切换器（备用方案）
function createLanguageSwitcher() {
  console.log('Creating fallback language switcher...');
  
  const nav = document.querySelector('.nav');
  if (nav) {
    console.log('Creating language switcher in nav...');
    
    const langSwitcher = document.createElement('div');
    langSwitcher.className = 'language-switcher';
    langSwitcher.innerHTML = `
      <button class="lang-btn active" data-lang="zh">中文</button>
      <button class="lang-btn" data-lang="en">English</button>
    `;
    nav.appendChild(langSwitcher);
    
    console.log('Fallback language switcher created');
    
    // 添加事件监听器
    const langBtns = langSwitcher.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
      btn.addEventListener('click', handleLanguageSwitch);
    });
  }
}

// 更新页面内容
function updatePageContent() {
  console.log('Updating page content...');
  const langData = getLanguageData();
  console.log('Language data:', langData);
  
  // 更新导航栏
  updateNavigation(langData);
  console.log('Navigation updated');
  
  // 更新首页内容
  updateHomePage(langData);
  console.log('Home page updated');
  
  // 更新关于页面内容
  updateAboutPage(langData);
  console.log('About page updated');
  
  // 更新联系页面内容
  updateContactPage(langData);
  console.log('Contact page updated');
  
  // 更新产品详情页内容
  updateProductPage(langData);
  console.log('Product page updated');
  
  // 更新通用内容
  updateCommonContent(langData);
  console.log('Common content updated');
  console.log('Page content update completed');
}

// 更新导航栏
function updateNavigation(langData) {
  console.log('Updating navigation...');
  
  const navLinks = document.querySelectorAll('.nav-menu a');
  console.log('Navigation links found:', navLinks.length);
  
  if (navLinks.length >= 3) {
    navLinks[0].textContent = langData.nav.home;
    navLinks[1].textContent = langData.nav.about;
    navLinks[2].textContent = langData.nav.contact;
    console.log('Navigation links updated');
  }
  
  const logo = document.querySelector('.logo');
  console.log('Logo found:', !!logo);
  
  if (logo) {
    // 检查是否已有logo-text元素
    let logoText = logo.querySelector('span.logo-text');
    if (!logoText) {
      // 查找现有的文本节点
      const textNode = Array.from(logo.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
      if (textNode) {
        // 更新现有文本节点
        textNode.textContent = ' ' + langData.common.logo;
        console.log('Updated existing logo text node');
      } else {
        // 创建新的文本节点
        const newTextNode = document.createTextNode(' ' + langData.common.logo);
        logo.appendChild(newTextNode);
        console.log('Created new logo text node');
      }
    } else {
      // 更新现有的logo-text元素
      logoText.textContent = langData.common.logo;
      console.log('Updated existing logo-text element');
    }
  }
  
  console.log('Navigation update completed');
}

// 更新首页内容
function updateHomePage(langData) {
  const hero = document.querySelector('.hero');
  if (hero) {
    const heroTitle = hero.querySelector('h1');
    const heroSubtitle = hero.querySelector('p');
    const heroButton = hero.querySelector('.btn');
    
    if (heroTitle) heroTitle.textContent = langData.home.heroTitle;
    if (heroSubtitle) heroSubtitle.textContent = langData.home.heroSubtitle;
    if (heroButton) heroButton.textContent = langData.home.heroButton;
  }
  
  const features = document.querySelector('.products');
  if (features) {
    const featuresTitle = features.querySelector('.section-title');
    if (featuresTitle) featuresTitle.textContent = langData.home.featuresTitle;
    
    const productItems = features.querySelectorAll('.product-item');
    if (productItems.length >= 4) {
      productItems[0].querySelector('h3').textContent = langData.home.feature1.title;
      productItems[0].querySelector('p').textContent = langData.home.feature1.description;
      productItems[1].querySelector('h3').textContent = langData.home.feature2.title;
      productItems[1].querySelector('p').textContent = langData.home.feature2.description;
      productItems[2].querySelector('h3').textContent = langData.home.feature3.title;
      productItems[2].querySelector('p').textContent = langData.home.feature3.description;
      productItems[3].querySelector('h3').textContent = langData.home.feature4.title;
      productItems[3].querySelector('p').textContent = langData.home.feature4.description;
      
      // 更新产品信息文本
      const productInfos = features.querySelectorAll('.product-info');
      productInfos.forEach(info => {
        info.textContent = langData.home.productInfo;
      });
    }
  }
}

// 更新关于页面内容
function updateAboutPage(langData) {
  const aboutPage = document.querySelector('.page');
  if (aboutPage) {
    const title = aboutPage.querySelector('h1');
    const subtitle = aboutPage.querySelector('p');
    const content = aboutPage.querySelectorAll('p');
    const values = aboutPage.querySelector('h3');
    const valueItems = aboutPage.querySelectorAll('li');
    
    if (title) title.textContent = langData.about.title;
    if (subtitle) subtitle.textContent = langData.about.subtitle;
    if (content.length >= 5) {
      content[1].textContent = langData.about.content1;
      content[2].textContent = langData.about.content2;
      content[4].textContent = langData.about.content3;
    }
    if (values) values.textContent = langData.about.values;
    if (valueItems.length >= 4) {
      valueItems[0].textContent = langData.about.value1;
      valueItems[1].textContent = langData.about.value2;
      valueItems[2].textContent = langData.about.value3;
      valueItems[3].textContent = langData.about.value4;
    }
  }
}

// 更新联系页面内容
function updateContactPage(langData) {
  const contactPage = document.querySelector('.page');
  if (contactPage) {
    const title = contactPage.querySelector('h1');
    const subtitle = contactPage.querySelector('p');
    const contactInfo = contactPage.querySelector('.contact-info');
    const form = contactPage.querySelector('form');
    
    if (title) title.textContent = langData.contact.title;
    if (subtitle) subtitle.textContent = langData.contact.subtitle;
    
    if (contactInfo) {
      const contactItem = contactInfo.querySelector('.contact-item');
      if (contactItem) {
        const contactItemTitle = contactItem.querySelector('h3');
        const contactDetails = contactItem.querySelectorAll('p');
        if (contactItemTitle) contactItemTitle.textContent = langData.contact.contactInfo;
        if (contactDetails.length >= 4) {
          contactDetails[0].innerHTML = `<strong>${langData.contact.address}</strong>上海市浦东新区张江高科技园区博云路2号`;
          contactDetails[1].innerHTML = `<strong>${langData.contact.phone}</strong>18028232532`;
          contactDetails[2].innerHTML = `<strong>${langData.contact.email}</strong>info@luxuryhandbag.com`;
          contactDetails[3].innerHTML = `<strong>${langData.contact.hours}</strong>From Monday to Saturday 8:00-21:00`;
        }
      }
      
      const followItem = contactInfo.querySelectorAll('.contact-item')[1];
      if (followItem) {
        const followItemTitle = followItem.querySelector('h3');
        const followContent = followItem.querySelector('p');
        const socialItems = followItem.querySelectorAll('li');
        if (followItemTitle) followItemTitle.textContent = langData.contact.followUs;
        if (followContent) followContent.textContent = langData.contact.socialMedia;
        if (socialItems.length >= 3) {
          socialItems[0].textContent = langData.contact.wechat;
          socialItems[1].textContent = langData.contact.facebook;
          socialItems[2].textContent = langData.contact.instagram;
        }
      }
    }
    
    if (form) {
      const formTitle = form.querySelector('h3');
      const nameLabel = form.querySelector('label[for="name"]');
      const emailLabel = form.querySelector('label[for="email"]');
      const subjectLabel = form.querySelector('label[for="subject"]');
      const messageLabel = form.querySelector('label[for="message"]');
      const submitBtn = form.querySelector('button[type="submit"]');
      
      if (formTitle) formTitle.textContent = langData.contact.sendMessage;
      if (nameLabel) nameLabel.textContent = langData.contact.name;
      if (emailLabel) emailLabel.textContent = langData.contact.email;
      if (subjectLabel) subjectLabel.textContent = langData.contact.subject;
      if (messageLabel) messageLabel.textContent = langData.contact.message;
      if (submitBtn) submitBtn.textContent = langData.contact.submit;
    }
  }
}

// 更新产品详情页内容
function updateProductPage(langData) {
  const productPage = document.querySelector('.product-detail');
  if (productPage) {
    const buyBtn = document.querySelector('.btn-primary');
    const favoriteBtn = document.querySelector('.btn-secondary');
    const featuresTitle = document.querySelector('.product-features h3');
    const backLink = document.querySelector('.back-link');
    
    if (buyBtn) buyBtn.textContent = langData.product.buyNow;
    if (favoriteBtn) favoriteBtn.textContent = langData.product.addToFavorites;
    if (featuresTitle) featuresTitle.textContent = langData.product.features;
    if (backLink) backLink.textContent = langData.product.backToHome;
  }
}

// 更新通用内容
function updateCommonContent(langData) {
  const footer = document.querySelector('.footer');
  if (footer) {
    const copyright = footer.querySelector('p');
    if (copyright) copyright.textContent = langData.common.copyright;
  }
  
  // 更新图片展示区标签
  const imageShowcases = document.querySelectorAll('.image-showcase');
  imageShowcases.forEach(showcase => {
    const beforeElement = window.getComputedStyle(showcase, '::before');
    if (beforeElement.content === '"图片展示区"') {
      // 这里需要通过重新创建元素来更新伪元素内容
      const parent = showcase.parentElement;
      const clone = showcase.cloneNode(true);
      parent.replaceChild(clone, showcase);
    }
  });
}

// 调试工具函数（全局可用）
window.viewSavedFormData = function() {
  return getSavedFormData();
};

window.clearSavedFormData = function() {
  return clearSavedFormData();
};

window.exportStorageData = function() {
  return exportStorageData();
};

// 语言切换工具函数
window.switchLanguage = function(lang) {
  setLanguage(lang);
  updatePageContent();
  return lang;
};

window.getCurrentLanguage = function() {
  return getCurrentLanguage();
};

// 特性卡片悬停效果
const featureItems = document.querySelectorAll('.feature-item');
featureItems.forEach(item => {
  item.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-10px)';
  });
  item.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// 导航栏滚动效果
const header = document.querySelector('.header');
window.addEventListener('scroll', function() {
  if (window.scrollY > 100) {
    header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.backgroundColor = '#fff';
    header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
  }
});

// 响应式菜单切换
const toggleMenu = () => {
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu) {
    navMenu.classList.toggle('active');
  }
};

// 添加移动端菜单按钮
const nav = document.querySelector('.nav');
if (nav && window.innerWidth <= 768) {
  const menuBtn = document.createElement('button');
  menuBtn.className = 'menu-btn';
  menuBtn.textContent = '菜单';
  menuBtn.style.marginTop = '15px';
  menuBtn.style.padding = '8px 15px';
  menuBtn.style.backgroundColor = '#8b4513';
  menuBtn.style.color = '#fff';
  menuBtn.style.border = 'none';
  menuBtn.style.borderRadius = '2px';
  menuBtn.style.cursor = 'pointer';
  menuBtn.style.fontFamily = "'Playfair Display', serif";
  menuBtn.style.letterSpacing = '1px';
  menuBtn.addEventListener('click', toggleMenu);
  nav.appendChild(menuBtn);
}

// 图片懒加载功能
function lazyLoadImages() {
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
        
        // 图片加载完成后显示
        if (img.complete) {
          img.style.opacity = '1';
        } else {
          img.addEventListener('load', function() {
            img.style.opacity = '1';
          });
        }
      }
    });
  });
  
  images.forEach(img => {
    imageObserver.observe(img);
  });
}

// 图片加载效果
const images = document.querySelectorAll('img');
images.forEach(img => {
  img.style.opacity = '0';
  img.style.transition = 'opacity 0.5s ease';
  
  if (img.complete) {
    img.style.opacity = '1';
  } else {
    img.addEventListener('load', function() {
      img.style.opacity = '1';
    });
  }
});

// 初始化懒加载
if ('IntersectionObserver' in window) {
  lazyLoadImages();
}

// 产品图片点击效果
const productItems = document.querySelectorAll('.product-item');
productItems.forEach(item => {
  item.addEventListener('click', function() {
    const productName = this.querySelector('h3').textContent;
    alert(`您正在查看 ${productName} 的详情`);
  });
});

// 平滑滚动到图片展示区域
const showcaseLinks = document.querySelectorAll('a[href="#showcase"]');
showcaseLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const showcase = document.querySelector('.image-showcase');
    if (showcase) {
      showcase.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// 初始化语言切换功能
function initializeLanguageFeatures() {
  console.log('Starting language feature initialization...');
  
  // 确保DOM加载完成
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      console.log('DOM content loaded, initializing language features...');
      initLanguageSwitcher();
      updatePageContent();
    });
  } else {
    console.log('DOM already loaded, initializing language features...');
    initLanguageSwitcher();
    updatePageContent();
  }
}

// 立即执行初始化
initializeLanguageFeatures();