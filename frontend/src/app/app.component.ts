import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { Subscription } from 'rxjs';
import { IntercomComponent } from './intercom/intercom.component';
import { IntercomConfigService } from './core/intercom-config.service';
import { IntercomConfiguration } from './core/intercom.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, IntercomComponent],
  providers: [IntercomConfigService],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnDestroy {
  protected readonly loading = signal(true);
  protected readonly configuration = signal<IntercomConfiguration | null>(null);
  protected readonly loadError = signal<string | null>(null);
  private readonly subscriptions = new Subscription();

  constructor(private readonly configService: IntercomConfigService) {
    this.loadConfiguration();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  protected reload(): void {
    this.loadConfiguration();
  }

  private loadConfiguration(): void {
    this.loading.set(true);
    this.loadError.set(null);

    const sub = this.configService.loadConfiguration().subscribe({
      next: (config) => {
        this.configuration.set(config);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading configuration', error);
        this.loadError.set('No pudimos cargar el portero. Intenta nuevamente.');
        this.loading.set(false);
      }
    });

    this.subscriptions.add(sub);
  }
}
