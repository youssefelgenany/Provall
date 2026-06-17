import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { PageHeader } from '../../shared/components/page-header/page-header';
import { ProvallCard } from '../../shared/components/provall-card/provall-card';
import { ProvallInput } from '../../shared/components/provall-input/provall-input';
import { MOCK_CLIENTS } from './clients.mock';

@Component({
  selector: 'app-clients',
  imports: [ReactiveFormsModule, PageHeader, ProvallCard, ProvallInput],
  templateUrl: './clients.html',
  styleUrl: './clients.scss'
})
export class Clients {
  protected readonly clients = MOCK_CLIENTS;
  protected readonly searchControl = new FormControl('', { nonNullable: true });

  protected filteredClients() {
    const query = this.searchControl.value.trim().toLowerCase();
    if (!query) {
      return this.clients;
    }

    return this.clients.filter(
      (client) =>
        client.name.toLowerCase().includes(query) ||
        client.phone.includes(query) ||
        client.address.toLowerCase().includes(query)
    );
  }
}
