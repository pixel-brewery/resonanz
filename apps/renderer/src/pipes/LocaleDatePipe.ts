import { formatDate } from '@angular/common';
import { Pipe, inject, type PipeTransform } from '@angular/core';
import { TranslateFacade } from '../services/TranslateFacade';

/** Formats an instant with Angular's date patterns in the interface locale. */
@Pipe({ name: 'localeDate', pure: false })
export class LocaleDatePipe implements PipeTransform {
  private readonly _intl = inject(TranslateFacade);
  public transform(value: string | number | Date | null | undefined, format: string): string {
    return value === null || value === undefined || value === ''
      ? ''
      : formatDate(value, format, this._intl.locale());
  }
}
