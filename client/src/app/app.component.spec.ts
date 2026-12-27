import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';

describe('AppComponent', () => {
  it('should create the app', () => {
    TestBed.configureTestingModule({ imports: [AppComponent] });
    expect(TestBed.createComponent(AppComponent).componentInstance).toBeTruthy();
  });
});

describe('HomeComponent best scores', () => {
  const flaps = () => {
    TestBed.configureTestingModule({ imports: [HomeComponent], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    return Array.from(root.querySelectorAll('.flap')).map((el) => el.lastChild?.textContent?.trim());
  };

  it('shows the score each game saved, and dashes for none or junk', () => {
    const saved: Record<string, string> = { atcTap_highScore: '7', fuelGauge_highScore: 'x' };
    spyOn(Storage.prototype, 'getItem').and.callFake((key) => saved[key] ?? null);
    expect(flaps()).toEqual(['007', '---', '---', '---']);
  });

  it('still opens when storage is blocked', () => {
    spyOn(Storage.prototype, 'getItem').and.throwError('SecurityError');
    expect(flaps()).toEqual(['---', '---', '---', '---']);
  });
});
