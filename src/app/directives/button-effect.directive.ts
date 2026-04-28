import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appButtonEffect]'
})
export class ButtonEffectDirective {
  @Input() background: string = 'linear-gradient(90deg, #71081e, #d7485c)';
  @Input() hoverBackground: string = 'linear-gradient(90deg, #d7485c, #71081e)';

  @HostBinding('style.background')
  currentBackground: string = this.background;

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.currentBackground = this.hoverBackground;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.currentBackground = this.background;
  }
}
