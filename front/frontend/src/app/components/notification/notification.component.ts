import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Notification } from '../../services/notification.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css'
})
export class NotificationComponent implements OnInit, OnDestroy {
  notifications: Map<string, Notification> = new Map();
  private destroy$ = new Subject<void>();

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.notificationService.notification$
      .pipe(takeUntil(this.destroy$))
      .subscribe(notification => {
        this.notifications.set(notification.id, notification);
      });

    this.notificationService.remove$
      .pipe(takeUntil(this.destroy$))
      .subscribe(id => {
        this.notifications.delete(id);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  removeNotification(id: string): void {
    this.notifications.delete(id);
  }

  getNotificationClass(type: string): string {
    return `notification-${type}`;
  }

  get notificationsList(): Notification[] {
    return Array.from(this.notifications.values());
  }
}
