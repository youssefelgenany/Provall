import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.html',
  styleUrl: './settings.scss'
})
export class Settings {
  protected readonly appName = 'Provall Warehouse';
  protected readonly appVersion = '1.0.0';
}
