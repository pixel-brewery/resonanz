import { Pipe, inject, type PipeTransform } from '@angular/core';
import { TranslateFacade } from '../services/TranslateFacade';

/** Names a speech locale's language in the interface language. */
@Pipe({ name: 'languageName', pure: false })
export class LanguageNamePipe implements PipeTransform {
  private readonly _intl = inject(TranslateFacade);
  public transform(locale: string): string {
    return this._intl.languageName(locale);
  }
}
