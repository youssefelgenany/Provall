import {
  Component,
  ElementRef,
  HostListener,
  output,
  input,
  viewChild
} from '@angular/core';

import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-bottom-sheet',
  imports: [TranslatePipe],
  templateUrl: './bottom-sheet.html',
  styleUrl: './bottom-sheet.scss'
})
export class BottomSheet {
  readonly open = input(false);
  readonly title = input('');

  readonly closed = output<void>();

  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  private dragStartY = 0;
  private dragCurrentY = 0;
  private dragging = false;

  close(): void {
    this.closed.emit();
  }

  onTouchStart(event: TouchEvent): void {
    const touch = event.touches[0];
    this.dragStartY = touch.clientY;
    this.dragCurrentY = touch.clientY;
    this.dragging = true;
  }

  onTouchMove(event: TouchEvent): void {
    if (!this.dragging) {
      return;
    }

    const touch = event.touches[0];
    this.dragCurrentY = touch.clientY;
    const delta = Math.max(0, this.dragCurrentY - this.dragStartY);
    const panelEl = this.panel()?.nativeElement;

    if (panelEl) {
      panelEl.style.transform = `translateY(${delta}px)`;
    }
  }

  onTouchEnd(): void {
    if (!this.dragging) {
      return;
    }

    const delta = this.dragCurrentY - this.dragStartY;
    const panelEl = this.panel()?.nativeElement;

    if (panelEl) {
      panelEl.style.transform = '';
    }

    this.dragging = false;

    if (delta > 100) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) {
      this.close();
    }
  }
}
