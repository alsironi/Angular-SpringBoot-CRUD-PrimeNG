import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-bulk-actions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class='bulk' *ngIf='ids.length'>
      <span>{{ ids.length }} selected</span>
      <button type='button' (click)='remove.emit(ids)'>Delete selected</button>
    </div>
  `,
  styles: [`.bulk{display:flex;gap:.75rem;align-items:center;margin:.75rem 0}`]
})
export class BulkActionsComponent {
  @Input() ids: number[] = [];
  @Output() remove = new EventEmitter<number[]>();
}
