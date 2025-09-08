import { TestBed } from '@angular/core/testing';
import { Header } from './header';
import { State } from '../../services/state';
import { signal } from '@angular/core';

class FakeState {
  headerTitle = signal('IPSA');
  headerPrice = signal(6500);
  headerPerfAbs = signal(10);
  headerPerfRel = signal(0.15);
}

describe('HeaderComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Header],
      providers: [{ provide: State, useClass: FakeState }]
    });
  });

  it('renders header values from signals', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('IPSA');
    expect(el.textContent).toContain('10');
  });
});
