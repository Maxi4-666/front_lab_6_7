// src/components/useTitle.js
import { useEffect } from 'react';

export default function useTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
