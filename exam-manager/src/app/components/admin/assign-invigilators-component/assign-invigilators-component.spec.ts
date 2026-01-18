import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignInvigilatorsComponent } from './assign-invigilators-component';

describe('AssignInvigilatorsComponent', () => {
  let component: AssignInvigilatorsComponent;
  let fixture: ComponentFixture<AssignInvigilatorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignInvigilatorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignInvigilatorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
