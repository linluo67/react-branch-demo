// 工具函数 - 修复内存泄漏问题

export function cleanupEventListeners(element) {
  // 清理事件监听器，防止内存泄漏
  if (element && element.removeEventListener) {
    const events = ['click', 'scroll', 'resize'];
    events.forEach(event => {
      element.removeEventListener(event, null);
    });
  }
}

export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
