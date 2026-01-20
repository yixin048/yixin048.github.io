/**
 * 邮件发送服务
 * 负责处理表单数据的邮件发送功能
 */

// 发送邮件函数
export function sendEmail(data) {
  return new Promise((resolve, reject) => {
    // 这里使用EmailJS服务发送邮件
    // 实际使用时需要注册EmailJS账号并获取相应的ID
    // 以下是模拟实现，实际项目中需要替换为真实的EmailJS调用
    
    // 模拟邮件发送延迟
    setTimeout(() => {
      console.log('模拟邮件发送:', {
        to: 'info@luxuryhandbag.com',
        subject: `[MY手袋] ${data.subject}`,
        body: `姓名: ${data.name}\n邮箱: ${data.email}\n主题: ${data.subject}\n留言: ${data.message}`
      });
      
      // 模拟发送成功
      resolve();
      
      // 实际项目中使用EmailJS的代码示例：
      /*
      emailjs.send('service_id', 'template_id', {
        from_name: data.name,
        from_email: data.email,
        subject: data.subject,
        message: data.message,
        to_email: 'info@luxuryhandbag.com'
      }, 'user_id')
      .then((response) => {
        console.log('邮件发送成功:', response);
        resolve();
      }, (error) => {
        console.error('邮件发送失败:', error);
        reject(error);
      });
      */
    }, 1000);
  });
}

// 验证邮件格式
export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// 构建邮件内容
export function buildEmailContent(data) {
  return {
    to: 'info@luxuryhandbag.com',
    subject: `[MY手袋] ${data.subject}`,
    body: `姓名: ${data.name}\n邮箱: ${data.email}\n主题: ${data.subject}\n留言: ${data.message}`
  };
}