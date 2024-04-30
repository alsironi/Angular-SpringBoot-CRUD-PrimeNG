import { CacheService } from './cache.service';

describe('CacheService', () => {
  it('stores values and invalidates by prefix', () => {
    const cache = new CacheService();
    cache.set('products:a', [1]);
    cache.set('other', true);
    cache.invalidatePrefix('products:');
    expect(cache.get('products:a')).toBeNull();
    expect(cache.get('other')).toBeTrue();
  });
});
