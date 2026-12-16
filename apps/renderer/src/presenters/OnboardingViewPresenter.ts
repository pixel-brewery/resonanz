// #region Imports
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { command } from '@pixel-brewery/presenter-angular';
import type { ISetupStep } from '../components/setup-steps/ISetupStep';
import { MicrophonePreview } from '../services/MicrophonePreview';
import { ShellStore } from '../services/ShellStore';
import { SettingsViewPresenter } from './SettingsViewPresenter';
// #endregion

/**
 * Three explicit setup steps reuse the actual account and preference owner of Settings, adding the
 * step navigation and an owned microphone probe.
 */
@Injectable()
export class OnboardingViewPresenter extends SettingsViewPresenter {
  // #region Fields
  private readonly _router = inject(Router);
  private readonly _step = signal(0);
  private readonly _availableThrough = signal(0);
  private readonly _transitioning = signal(false);
  public readonly preview = inject(MicrophonePreview);
  public readonly shell = inject(ShellStore);
  public readonly step = this._step.asReadonly();
  public readonly availableThrough = this._availableThrough.asReadonly();
  public readonly transitioning = this._transitioning.asReadonly();
  public readonly steps: readonly ISetupStep[] = [
    {
      id: 'audio',
      label: 'loc.resonanz.common.audio',
      description: 'loc.resonanz.onboarding.audioStep',
    },
    {
      id: 'assistant',
      label: 'loc.resonanz.settings.assistant',
      description: 'loc.resonanz.onboarding.assistantStep',
    },
    {
      id: 'start',
      label: 'loc.resonanz.onboarding.start',
      description: 'loc.resonanz.onboarding.startStep',
    },
  ];
  /** Installation, account and test progress of each locally supported assistant. */
  public readonly assistants = computed(() => {
    const status = this.status();
    const selection = this.form.provider().value();
    return (
      [
        { id: 'claude', name: 'Claude Code', icon: 'claude' },
        { id: 'codex', name: 'Codex', icon: 'openai' },
      ] as const
    ).map((provider) => {
      const installation = this.shell.installations().find((item) => item.provider === provider.id);
      const account = status?.provider === provider.id ? status : null;
      const installed = account?.installed ?? installation?.installed ?? null;
      const test = selection === provider.id ? this.testResult() : null;
      return {
        ...provider,
        selected: selection === provider.id,
        installed,
        installation:
          installed === null
            ? 'loc.resonanz.onboarding.unchecked'
            : installed
              ? 'loc.resonanz.onboarding.installed'
              : 'loc.resonanz.auth.notInstalled',
        authenticated: account?.authenticated ?? null,
        account: account
          ? account.authenticated
            ? 'loc.resonanz.auth.signedIn'
            : 'loc.resonanz.auth.required'
          : 'loc.resonanz.onboarding.unchecked',
        tested: !!test,
        test:
          test ??
          (account?.authenticated
            ? 'loc.resonanz.onboarding.notTested'
            : 'loc.resonanz.onboarding.afterSignIn'),
      };
    });
  });
  public readonly testMicrophoneCommand = command<void>(() => void this.testMicrophone());
  public readonly goToStepCommand = command<number>((index) => void this.goToStep(index));
  public readonly previousStepCommand = command<void>(() => void this.goToStep(this._step() - 1));
  public readonly nextCommand = command<void>(() => void this.next());
  // #endregion

  // #region Methods
  /** Loads persisted choices without the Settings page's storage measurement or autosave. */
  protected override activate(): void {
    void this.load().catch((error) => this.library.report(error));
  }

  private async testMicrophone(): Promise<void> {
    try {
      if (this.preview.active()) await this.preview.stop();
      else await this.preview.start(this.capture.deviceId());
    } catch (error) {
      this.library.report(error);
    }
  }

  /** Navigation never leaves an owned microphone probe running in another step. */
  private async goToStep(index: number): Promise<void> {
    if (
      this._transitioning() ||
      index < 0 ||
      index > this._availableThrough() ||
      !Number.isInteger(index)
    )
      return;
    this._transitioning.set(true);
    try {
      if (index !== 0) await this.preview.stop();
      this._step.set(index);
    } catch (error) {
      this.library.report(error);
    } finally {
      this._transitioning.set(false);
    }
  }

  private async next(): Promise<void> {
    if (this._transitioning()) return;
    this._transitioning.set(true);
    try {
      await this.preview.stop();
      if (!(await this.save())) return;
      if (this._step() < 2) {
        const index = this._step() + 1;
        this._availableThrough.update((available) => Math.max(index, available));
        this._step.set(index);
        return;
      }
      await this.library.saveSettings({ onboardingComplete: true });
      await this._router.navigate(['/']);
      this.shell.openCapture();
    } catch (error) {
      this.library.report(error);
    } finally {
      this._transitioning.set(false);
    }
  }
  // #endregion
}
