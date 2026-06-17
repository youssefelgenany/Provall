import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar-panel-icon',
  template: `
    <svg
      class="sidebar-panel-icon"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" stroke="currentColor" stroke-width="1.5" />
      <line x1="9.25" y1="3.5" x2="9.25" y2="20.5" stroke="currentColor" stroke-width="1.5" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .sidebar-panel-icon {
      width: 1.125rem;
      height: 1.125rem;
      color: currentColor;
    }
  `
})
export class SidebarPanelIcon {}
