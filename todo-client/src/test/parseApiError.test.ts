import { describe, it, expect } from 'vitest';
import axios from 'axios';
import { parseApiError } from '../utils/parseApiError';

describe('parseApiError', () => {
  it('returns first error from errors array when present', () => {
    const err = new axios.AxiosError('Request failed');
    err.response = {
      data: { errors: ['Title is required.'], message: 'Validation failed' },
      status: 400,
      statusText: 'Bad Request',
      headers: {},
      config: {} as never,
    };
    expect(parseApiError(err)).toBe('Title is required.');
  });

  it('falls back to message when errors array is empty', () => {
    const err = new axios.AxiosError('Request failed');
    err.response = {
      data: { errors: [], message: 'Not found' },
      status: 404,
      statusText: 'Not Found',
      headers: {},
      config: {} as never,
    };
    expect(parseApiError(err)).toBe('Not found');
  });

  it('returns generic message for non-axios errors', () => {
    expect(parseApiError(new Error('oops'))).toBe('Something went wrong. Please try again.');
  });

  it('returns generic message for unknown errors', () => {
    expect(parseApiError('string error')).toBe('Something went wrong. Please try again.');
  });
});
