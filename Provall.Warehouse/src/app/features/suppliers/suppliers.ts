import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { PageHeader } from '../../shared/components/page-header/page-header';
import { ProvallCard } from '../../shared/components/provall-card/provall-card';
import { ProvallInput } from '../../shared/components/provall-input/provall-input';
import { MOCK_SUPPLIERS } from './suppliers.mock';

@Component({
  selector: 'app-suppliers',
  imports: [ReactiveFormsModule, PageHeader, ProvallCard, ProvallInput],
  templateUrl: './suppliers.html',
  styleUrl: './suppliers.scss'
})
export class Suppliers {
  protected readonly suppliers = MOCK_SUPPLIERS;
  protected readonly searchControl = new FormControl('', { nonNullable: true });

  protected filteredSuppliers() {
    const query = this.searchControl.value.trim().toLowerCase();
    if (!query) {
      return this.suppliers;
    }

    return this.suppliers.filter(
      (supplier) =>
        supplier.name.toLowerCase().includes(query) ||
        supplier.phone.includes(query) ||
        supplier.address.toLowerCase().includes(query)
    );
  }
}
