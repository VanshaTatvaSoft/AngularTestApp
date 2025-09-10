import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CarouselModule, OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet, CommonModule, CarouselModule],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.css'
})
export class AuthLayoutComponent {
  slides = [
    '../../../../assets/images/login-bg.jpg',
    '../../../../assets/images/login-bg.webp'
  ];
  activeSlideIndex = 0;

  owlCarouselOption: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    dots: true,
    nav: false,
    animateOut: 'fadeOut',
    animateIn: 'fadeIn',
    responsive: {
      0: {
        items: 1
      },
      600: {
        items: 1
      },
      1000: {
        items: 1
      }
    }
  }

  onSlideChange(event: SlidesOutputData) {
    if (event && event.startPosition !== undefined) {
      this.activeSlideIndex = event.startPosition % this.slides.length;
    }
  }

  get backgroundImage() {
    return `url('${this.slides[this.activeSlideIndex]}')`;
  }
}
