import { Directive, HostBinding } from '@angular/core';

@Directive({
    selector: '[btn]',
    standalone: true
})
export class BtnDirective {
    @HostBinding('style.display') display = 'flex';
    @HostBinding('style.width') width = 'auto';
    @HostBinding('style.margin') margin = 'auto';
    @HostBinding('style.fontSize') fontSize = '2rem';
    @HostBinding('style.borderRadius') borderRadius = '0.8rem';
    @HostBinding('style.padding') padding = '0.5rem 1rem';
    @HostBinding('style.border') border = 'none';
}
