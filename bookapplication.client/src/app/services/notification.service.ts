import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface Notification {
    message: string;
    type: 'success' | 'error' | 'info';
}

@Injectable({
    providedIn: 'root'
})
export class NotificationService {
    private notificationSubject = new Subject<Notification | null>();
    public notification$ = this.notificationSubject.asObservable();

    show(message: string, type: 'success' | 'error' | 'info' = 'success') {
        this.notificationSubject.next({ message, type });

        // Auto-hide after 3 seconds
        setTimeout(() => {
            this.clear();
        }, 3000);
    }

    clear() {
        this.notificationSubject.next(null);
    }
}
