import { Pipe, inject, type PipeTransform } from '@angular/core';
import { TranslateFacade } from '../services/TranslateFacade';

/** Words a local `yyyy-mm-dd` due date relative to today; other text stays unchanged. */
@Pipe({ name: 'dueLabel', pure: false })
export class DueLabelPipe implements PipeTransform {
  private readonly _intl = inject(TranslateFacade);
  public transform(value: string): string {
    return this._intl.dueLabel(value);
  }
}
