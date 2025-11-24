import React, { useDeferredValue, useState } from 'react';

function ConcurrentDemo() {
  const [input, setInput] = useState('');
  const deferredInput = useDeferredValue(input);

  return (
    <div>
      <h2>并发渲染演示</h2>
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="输入文本测试并发渲染"
      />
      <div>延迟值: {deferredInput}</div>
    </div>
  );
}

export default ConcurrentDemo;
