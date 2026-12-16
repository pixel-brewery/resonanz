// #region Imports
import { Directive, input } from '@angular/core';
import type { Command } from '@pixel-brewery/presenter-angular';
// #endregion

/**
 * Runs a command when the host is activated with Enter or Space, for elements that act as buttons
 * without native keyboard activation (for example a `mosaik-chip` with `role="button"`).
 *
 * @remarks
 * Only a command that can execute consumes the key: its default action is prevented and the
 * command runs with `keyActivationParameter`. Otherwise the key keeps its default behaviour. The
 * event keeps propagating.
 *
 * @example
 * ```html
 * <mosaik-chip role="button" [resonanzKeyActivation]="ask" [keyActivationParameter]="text" />
 * ```
 */
@Directive({
  selector: '[resonanzKeyActivation]',
  host: { '(keydown)': 'activate($event)' },
})
export class KeyActivationDirective<T> {
  /** The command the key runs. */
  public readonly resonanzKeyActivation = input.required<Command<T>>();

  /** The parameter handed to the command. */
  public readonly keyActivationParameter = input.required<T>();

  /** Runs the command for Enter or Space while it can execute. */
  protected activate(event: KeyboardEvent): void {
    const command = this.resonanzKeyActivation();
    if ((event.key === 'Enter' || event.key === ' ') && command.canExecute()) {
      event.preventDefault();
      command.execute(this.keyActivationParameter());
    }
  }
}
