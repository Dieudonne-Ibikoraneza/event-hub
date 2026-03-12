import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RotatingBadge } from './rotating-badge';

describe('RotatingBadge', () => {
  let component: RotatingBadge;
  let fixture: ComponentFixture<RotatingBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RotatingBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(RotatingBadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
