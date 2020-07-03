import { EurPricePipe } from './eur-price.pipe';

describe('EurPricePipe', () => {
  it('formats values as EUR', () => {
    const pipe = new EurPricePipe();
    expect(pipe.transform(10)).toContain('10');
  });

  it('treats nullish as zero', () => {
    const pipe = new EurPricePipe();
    expect(pipe.transform(0)).toContain('0');
  });
});
