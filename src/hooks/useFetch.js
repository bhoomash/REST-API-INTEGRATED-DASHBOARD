import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Enterprise Custom Hook for Async Data Fetching with AbortController cancellation signal
 * and memory leak protection.
 */
export const useFetch = (fetchFn, params = {}, _deps = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  const paramsString = JSON.stringify(params);

  const executeFetch = useCallback(async () => {
    // Abort previous in-flight request if pending
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const parsedParams = paramsString ? JSON.parse(paramsString) : {};
      const result = await fetchFn({ ...parsedParams, signal: controller.signal });
      if (!controller.signal.aborted) {
        setData(result);
      }
    } catch (err) {
      if (err.name !== 'AbortError' && !controller.signal.aborted) {
        setError(err.message || 'Failed to fetch data from remote endpoint');
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [fetchFn, paramsString]);

  useEffect(() => {
    executeFetch();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [executeFetch]);

  return { data, loading, error, refetch: executeFetch };
};


