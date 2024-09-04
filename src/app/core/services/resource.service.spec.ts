import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ProductService } from './product.service';
import { ResourceService } from './resource.service';

describe('ResourceService', () => {
  it('delegates list to ProductService', () => {
    const api = jasmine.createSpyObj('ProductService', ['getAll']);
    api.getAll.and.returnValue(of([]));
    TestBed.configureTestingModule({
      providers: [ResourceService, { provide: ProductService, useValue: api }]
    });
    const resource = TestBed.inject(ResourceService);
    resource.list().subscribe((items) => expect(items).toEqual([]));
    expect(api.getAll).toHaveBeenCalled();
  });
});
