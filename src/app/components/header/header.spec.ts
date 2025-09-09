import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection, signal } from '@angular/core';
import { Header } from './header';
import { State } from '../../services/state';

class FakeState {
  headerTitle = signal('IPSA');
  headerPrice = signal(6500);
  headerPerfAbs = signal(10);
  headerPerfRel = signal(0.15);
}

describe('HeaderComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        { provide: State, useClass: FakeState },
        provideZonelessChangeDetection() // 👈 igual que en App y Chart
      ]
    }).compileComponents();
  });

  it('renders header values from signals', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('IPSA');
    expect(el.textContent).toContain('10');
  });
});
