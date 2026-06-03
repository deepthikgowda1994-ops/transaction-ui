import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BudgetHelperService } from './core/services/budget-helper.service';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  helperService = inject(BudgetHelperService);
  protected readonly title = signal('budget-app');

  ngOnInit(): void {
    this.helperService.init();
  }
}
