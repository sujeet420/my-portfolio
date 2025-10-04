import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  @HostListener('window:scroll', ['$event'])
  onScroll(): void {
    const currentScrollPos = window.pageYOffset;
    const heroSection = document.getElementById('hero');

    if (heroSection) {
      const heroHeight = heroSection.offsetHeight;
      const header = document.querySelector('.site-header') as HTMLElement;

      if (currentScrollPos > heroHeight) {
        header.classList.add('hide-header');
      } else {
        header.classList.remove('hide-header');
      }
    }
  }
}
