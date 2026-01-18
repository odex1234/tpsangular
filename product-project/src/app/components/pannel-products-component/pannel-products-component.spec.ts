import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PannelProductsComponent } from './pannel-products-component';

describe('PannelProductsComponent', () => {
  let component: PannelProductsComponent;
  let fixture: ComponentFixture<PannelProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PannelProductsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PannelProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
