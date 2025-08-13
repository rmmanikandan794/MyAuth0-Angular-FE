import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecureApi } from './secure-api';

describe('SecureApi', () => {
  let component: SecureApi;
  let fixture: ComponentFixture<SecureApi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecureApi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecureApi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
