import { Component, EventEmitter, Output } from '@angular/core';
import { parseCsv } from '../../shared/utils/import-csv.util';

@Component({
  selector: 'app-product-import',
  standalone: true,
  template: `<input type='file' accept='.csv' (change)='onFile($event)' aria-label='Import products CSV' />`
})
export class ProductImportComponent {
  @Output() imported = new EventEmitter<string[][]>();
  onFile(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.imported.emit(parseCsv(String(reader.result ?? '')));
    reader.readAsText(file);
  }
}
