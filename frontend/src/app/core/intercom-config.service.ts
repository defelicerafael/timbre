import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { IntercomConfiguration } from './intercom.models';

@Injectable()
export class IntercomConfigService {
  private readonly http = inject(HttpClient);

  loadConfiguration(): Observable<IntercomConfiguration> {
    return this.http
      .get<IntercomConfiguration>('assets/intercom-config.json')
      .pipe(
        map((config) => ({
          ...config,
          floors: config.floors.map((floor) => ({
            ...floor,
            apartments: floor.apartments.map((apartment) => ({
              ...apartment,
              phoneNumber: this.normalizePhone(apartment.phoneNumber)
            }))
          }))
        }))
      );
  }

  private normalizePhone(phone: string): string {
    return phone.replace(/\s+/g, '');
  }
}
