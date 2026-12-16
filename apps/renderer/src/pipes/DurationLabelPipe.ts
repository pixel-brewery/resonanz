import { Pipe, inject, type PipeTransform } from '@angular/core';
import { TranslateFacade } from '../services/TranslateFacade';

/** Words a media duration as seconds, minutes or hours and minutes in the interface language. */
@Pipe({ name: 'durationLabel', pure: false })
export class DurationLabelPipe implements PipeTransform {
  private readonly _intl = inject(TranslateFacade);
  public transform(milliseconds: number): string {
    return this._intl.durationLabel(milliseconds);
  }
}
