import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PannelListComponent } from './pannel-list-component';

describe('PannelListComponent', () => {
  let component: PannelListComponent;
  let fixture: ComponentFixture<PannelListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PannelListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PannelListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
