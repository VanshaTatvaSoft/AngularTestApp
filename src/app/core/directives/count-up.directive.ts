import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appCountUp]',
  standalone: true
})
export class CountUpDirective implements OnInit {
  @Input('appCountUp') endValue: number = 0;
  @Input() duration: number = 2000;
  @Input() startValue: number = 0;
  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.animateCount();
  }

  animateCount() {
    let start = this.startValue;
    let end = this.endValue;
    let range = end - start;
    let current = start;
    let increment = end > start ? 1 : -1;

    let stepTime = Math.abs(Math.floor(this.duration / range));

    let timer = setInterval(() => {
      current += increment;
      this.el.nativeElement.innerText = current;
      if (current == end) {
        clearInterval(timer);
      }
    }, stepTime);
  }
}
