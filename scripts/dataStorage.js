/**
 * 数据存储服务
 * 负责处理表单数据的本地存储功能
 */

// 存储键名
const STORAGE_KEY = 'contactFormData';
// 最大存储数量
const MAX_STORAGE_ITEMS = 50;

// 保存表单数据到本地存储
export function saveFormData(data) {
  try {
    // 获取现有数据
    const existingData = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    
    // 添加新数据，包含时间戳
    const newData = {
      ...data,
      timestamp: new Date().toISOString()
    };
    
    // 限制存储数量
    const updatedData = [newData, ...existingData].slice(0, MAX_STORAGE_ITEMS);
    
    // 保存回本地存储
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
    console.log('表单数据已保存到本地存储');
    return true;
  } catch (error) {
    console.error('保存到本地存储失败:', error);
    return false;
  }
}

// 获取保存的表单数据
export function getSavedFormData() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    console.log('获取保存的表单数据:', data);
    return data;
  } catch (error) {
    console.error('获取保存的表单数据失败:', error);
    return [];
  }
}

// 清空保存的表单数据
export function clearSavedFormData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('保存的表单数据已清空');
    return true;
  } catch (error) {
    console.error('清空保存的表单数据失败:', error);
    return false;
  }
}

// 获取存储数据数量
export function getStorageItemCount() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return data.length;
  } catch (error) {
    console.error('获取存储数据数量失败:', error);
    return 0;
  }
}

// 导出存储的数据为JSON
export function exportStorageData() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const jsonString = JSON.stringify(data, null, 2);
    
    // 创建下载链接
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contact-form-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    console.log('存储数据已导出');
    return true;
  } catch (error) {
    console.error('导出存储数据失败:', error);
    return false;
  }
}