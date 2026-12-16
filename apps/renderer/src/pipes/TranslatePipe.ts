import { Pipe, inject, type PipeTransform } from '@angular/core';
import { isTranslationKey } from '@resonanz/intl';
import { TranslateFacade } from '../services/TranslateFacade';

/**
 * Translates an application key with optional positional `{0}` parameters.
 *
 * @remarks Mosaik 0.1.183's pure pipe caches unchanged keys across language changes, so this one
 * stays impure and reads the reactive language through {@link TranslateFacade}.
 */
@Pipe({ name: 'translate', pure: false })
export class TranslatePipe implements PipeTransform {
  private readonly _intl = inject(TranslateFacade);
  public transform(key: string, ...parameters: readonly (string | number)[]): string {
    return isTranslationKey(key) ? this._intl.t(key, ...parameters) : `### ${key} ###`;
  }
}
