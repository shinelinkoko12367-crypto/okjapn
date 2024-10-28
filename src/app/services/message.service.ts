import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface Message {
    text: string;
    bgColor?: string | null;
    icon?: string | null;
    iconType?: string | null;
}

@Injectable({
    providedIn: 'root'
})
export class MessageService {
    private messageSubject = new BehaviorSubject < Message | null > (null);
    message$ = this.messageSubject.asObservable();

    setMessage(text: string, bgColor?: string | null, icon?: string | null, iconType?: string | null) {
        this.messageSubject.next({ text, bgColor, icon, iconType });
        this.clearMessageAfterDelay();
    }

    private clearMessageAfterDelay() {
        setTimeout(() => {
            this.messageSubject.next(null);
        }, 5000);
    }

    clearMessage() {
        this.messageSubject.next(null);
    }
}
