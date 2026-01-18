import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MySupervisionsComponent } from './my-supervisions-component';

describe('MySupervisionsComponent', () => {
  let component: MySupervisionsComponent;
  let fixture: ComponentFixture<MySupervisionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MySupervisionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MySupervisionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
