import { useState, useCallback, useMemo } from 'react';

export function useOptimizedCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);
  
  const decrement = useCallback(() => {
    setCount(prev => prev - 1);
  }, []);
  
  const isEven = useMemo(() => {
    return count % 2 === 0;
  }, [count]);
  
  return {
    count,
    increment,
    decrement,
    isEven
  };
}
