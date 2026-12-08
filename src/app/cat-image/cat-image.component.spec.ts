import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { of } from 'rxjs';

import { CatImageComponent } from './cat-image.component';
import { CatService } from '../services/cat.service';

describe('CatImageComponent', () => {
  let component: CatImageComponent;
  let fixture: ComponentFixture<CatImageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatImageComponent],
      providers: [
        provideRouter([]),
        { provide: CatService, useValue: { getRandomCat: () => of('cat.jpg') } },
      ],
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CatImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
