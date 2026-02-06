import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AngularGitpodComponent } from './angular-gitpod-component';

describe('AngularGitpodComponent', () => {
  let component: AngularGitpodComponent;
  let fixture: ComponentFixture<AngularGitpodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AngularGitpodComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AngularGitpodComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
