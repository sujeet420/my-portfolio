import { Component, OnInit, HostListener } from '@angular/core';
import { UserService } from './user.service';
import { filter,of } from 'rxjs';
import {map} from 'rxjs/operators'
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent implements OnInit{
  title = 'my-portfolio';
  showScrollButton: boolean = false;

  constructor () {}

  ngOnInit(): void {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (window.scrollY > 200) { // Show button after scrolling down 200px
      this.showScrollButton = true;
    } else {
      this.showScrollButton = false;
    }
    const scrollButton = document.getElementById('scrollToTopBtn');
    if (scrollButton) {
      if (this.showScrollButton) {
        scrollButton.style.display = 'block';
      } else {
        scrollButton.style.display = 'none';
      }
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
