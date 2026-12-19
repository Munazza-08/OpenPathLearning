import { useCallback, useState } from 'react';
import { getErrorMessage } from '../utils/formatters';

export function useAsyncAction() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const run = useCallback(async (fn, successMsg = '') => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const result = await fn();
      if (successMsg) setSuccess(successMsg);
      return result;
    } catch (err) {
      setError(getErrorMessage(err));
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearFeedback = useCallback(() => {
    setError('');
    setSuccess('');
  }, []);

  return { loading, error, success, run, setError, setSuccess, clearFeedback };
}
