import { Directive, HostBinding, Input } from '@angular/core';

@Directive({
    selector: '[btnColor]',
    standalone: true
})
export class BtnColorDirective {
    @Input() btnColor: string = '';

    @HostBinding('style.backgroundColor')
    get backgroundColor(): string {
        return this.btnColor;
    }
}
