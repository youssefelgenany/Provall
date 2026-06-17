import { Component, inject, input, output, signal, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize, switchMap } from 'rxjs';

import { TreasuryService } from '../../services/treasury.service';
import { PinInput, TREASURY_PIN_LENGTH } from '../pin-input/pin-input';

type SetupStep = 'enter' | 'confirm';

@Component({
  selector: 'app-treasury-pin-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, PinInput, TranslatePipe],
  templateUrl: './treasury-pin-page.html',
  styleUrl: './treasury-pin-page.scss'
})
export class TreasuryPinPage {
  readonly hasPin = input.required<boolean>();

  readonly verified = output<void>();

  private readonly treasuryService = inject(TreasuryService);
  private readonly pinInput = viewChild.required(PinInput);

  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly setupStep = signal<SetupStep>('enter');
  protected readonly setupPin = signal('');

  submit(): void {
    if (this.submitting()) {
      return;
    }

    const pin = this.pinInput().getValue();
    if (pin.length !== TREASURY_PIN_LENGTH) {
      return;
    }

    this.errorMessage.set('');

    if (this.hasPin()) {
      this.verifyExistingPin(pin);
      return;
    }

    if (this.setupStep() === 'enter') {
      this.setupPin.set(pin);
      this.setupStep.set('confirm');
      this.pinInput().reset();
      return;
    }

    if (pin !== this.setupPin()) {
      this.handleInvalidAttempt('TREASURY.PIN.MISMATCH');
      this.setupStep.set('enter');
      this.setupPin.set('');
      return;
    }

    this.createPin(pin);
  }

  protected stepLabelKey(): string {
    if (this.hasPin()) {
      return 'TREASURY.PIN.SUBTITLE';
    }

    return this.setupStep() === 'enter'
      ? 'TREASURY.PIN.SETUP_STEP_ENTER'
      : 'TREASURY.PIN.SETUP_STEP_CONFIRM';
  }

  protected pinReady(): boolean {
    return this.pinInput()?.complete() ?? false;
  }

  protected actionLabelKey(): string {
    if (this.hasPin()) {
      return 'TREASURY.PIN.VERIFY';
    }

    return this.setupStep() === 'enter' ? 'TREASURY.PIN.CONTINUE' : 'TREASURY.PIN.CREATE';
  }

  private verifyExistingPin(pin: string): void {
    this.submitting.set(true);

    this.treasuryService
      .verifyPin(pin)
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => this.verified.emit(),
        error: () => this.handleInvalidAttempt('TREASURY.PIN.INVALID')
      });
  }

  private createPin(pin: string): void {
    this.submitting.set(true);

    this.treasuryService
      .setPin(pin)
      .pipe(
        switchMap(() => this.treasuryService.verifyPin(pin)),
        finalize(() => this.submitting.set(false))
      )
      .subscribe({
        next: () => this.verified.emit(),
        error: () => {
          this.setupStep.set('enter');
          this.setupPin.set('');
          this.handleInvalidAttempt('TREASURY.PIN.INVALID');
        }
      });
  }

  private handleInvalidAttempt(messageKey: string): void {
    this.errorMessage.set(messageKey);
    this.pinInput().shake();
    this.pinInput().reset();
  }
}
