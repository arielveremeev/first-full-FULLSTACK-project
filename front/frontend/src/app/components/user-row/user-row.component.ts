import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../../models/user.model';
import { PhonePipe } from '../../pipes/phone.pipe';
import { TimeAgoPipe } from '../../pipes/time-ago.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';

@Component({
  selector: 'app-user-row',
  standalone: true,
  imports: [CommonModule, PhonePipe, TimeAgoPipe, HighlightDirective],
  templateUrl: './user-row.component.html',
  styleUrl: './user-row.component.css'
})
export class UserRowComponent {
  @Input() user!: User;
  @Output() editClick = new EventEmitter<string>();
  @Output() deleteClick = new EventEmitter<string>();

  onEdit(): void {
    this.editClick.emit(this.user.id);
  }

  onDelete(): void {
    this.deleteClick.emit(this.user.id);
  }
}
