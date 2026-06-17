import { Direction, Directionality } from '@angular/cdk/bidi';
import { EventEmitter, Injectable, OnDestroy, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProvallDirectionality implements Directionality, OnDestroy {
  readonly change = new EventEmitter<Direction>();
  readonly valueSignal: WritableSignal<Direction> = signal<Direction>('ltr');

  get value(): Direction {
    return this.valueSignal();
  }

  ngOnDestroy(): void {
    this.change.complete();
  }

  setDirection(value: Direction): void {
    if (this.valueSignal() === value) {
      return;
    }

    this.valueSignal.set(value);
    this.change.emit(value);
  }
}
