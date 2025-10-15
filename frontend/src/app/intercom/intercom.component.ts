import { ChangeDetectionStrategy, Component, Input, computed, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { IntercomConfiguration, FloorConfiguration, ApartmentConfiguration } from '../core/intercom.models';

@Component({
  selector: 'app-intercom',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './intercom.component.html',
  styleUrls: ['./intercom.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IntercomComponent {
  private readonly configurationSignal = signal<IntercomConfiguration | null>(null);
  private readonly selectedFloorIndex = signal<number>(0);

  @Input({ required: true })
  set configuration(value: IntercomConfiguration) {
    this.configurationSignal.set(value);
    this.selectedFloorIndex.set(0);
  }

  protected readonly configuration = computed(() => this.configurationSignal());
  protected readonly floors = computed(() => this.configuration()?.floors ?? []);
  protected readonly buildingName = computed(() => this.configuration()?.buildingName ?? '');
  protected readonly prompt = computed(() => this.configuration()?.prompt ?? '');

  protected readonly selectedFloor = computed<FloorConfiguration | null>(() => {
    const floors = this.floors();
    const index = this.selectedFloorIndex();
    return floors[index] ?? null;
  });

  protected selectFloor(index: number): void {
    this.selectedFloorIndex.set(index);
  }

  protected telLink(apartment: ApartmentConfiguration): string {
    return `tel:${apartment.phoneNumber}`;
  }
}
