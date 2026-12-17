// #region Imports
import { DestroyRef, Directive, ElementRef, inject } from '@angular/core';
// #endregion

/**
 * Closes the `<details>` menu that directly contains the host after any click inside the host, so
 * choosing a menu item dismisses the menu.
 *
 * @remarks
 * The listener runs in the capture phase: command bindings on the menu items stop the click's
 * propagation, which would hide it from a bubbling listener on the container. The item's own
 * handler still receives the click.
 *
 * @example
 * ```html
 * <details>
 *   <summary>More</summary>
 *   <div resonanzDetailsClose><mosaik-button [presenterCommand]="{ click: save }" /></div>
 * </details>
 * ```
 */
@Directive({ selector: '[resonanzDetailsClose]' })
export class DetailsCloseDirective {
  public constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const close = (): void => {
      const menu = element.parentElement;
      if (menu instanceof HTMLDetailsElement) menu.open = false;
    };
    element.addEventListener('click', close, { capture: true });
    inject(DestroyRef).onDestroy(() =>
      element.removeEventListener('click', close, { capture: true }),
    );
  }
}
