import { Pipe, inject, type PipeTransform } from '@angular/core';
import { TranslateFacade } from '../services/TranslateFacade';

/** Formats a number with fixed fraction digits in the interface locale. */
@Pipe({ name: 'localeNumber', pure: false })
export class LocaleNumberPipe implements PipeTransform {
  private readonly _intl = inject(TranslateFacade);
  public transform(value: number, digits = 0): string {
    return this._intl.number(value, digits);
  }
}
