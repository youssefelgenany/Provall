import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { BottomNav } from '../../shared/components/bottom-nav/bottom-nav';
import { MobileHeader } from '../../shared/components/mobile-header/mobile-header';
import { MobilePageHeading } from '../../shared/components/mobile-page-heading/mobile-page-heading';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, BottomNav, MobileHeader, MobilePageHeading],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss'
})
export class MainLayout {}
