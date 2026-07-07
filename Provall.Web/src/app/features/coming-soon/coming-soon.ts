import { Component, inject, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../core/services/language.service';
import { LanguageSwitcher } from '../../shared/components/language-switcher/language-switcher';

@Component({
  selector: 'app-coming-soon',
  imports: [TranslatePipe, LanguageSwitcher],
  templateUrl: './coming-soon.html',
  styleUrl: './coming-soon.scss'
})
export class ComingSoon implements OnInit {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly languageService = inject(LanguageService);

  protected readonly direction = this.languageService.direction;

  ngOnInit(): void {
    this.title.setTitle('Provall Client Dashboard | Coming Soon');
    this.meta.updateTag({
      name: 'description',
      content:
        'The Provall Client Dashboard is currently under development and will be available soon.'
    });
  }
}
