import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { CatService } from './cat.service';

describe('CatService', () => {
  let service: CatService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CatService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('should emit the image URL from /api/cat', () => {
    let result: string | undefined;
    service.getRandomCat().subscribe((url) => (result = url));

    httpTesting.expectOne('/api/cat').flush({ url: 'https://example.com/cat.jpg' });

    expect(result).toBe('https://example.com/cat.jpg');
  });
});
