import { Component, OnInit } from '@angular/core';
import { MessageService } from 'src/app/services/message.service';

interface Message {
    text: string;
    bgColor?: string | null;
    icon?: string | null;
    iconType?: string | null;
}

@Component({
    selector: 'app-show-message',
    templateUrl: './show-message.component.html',
})
export class ShowMessageComponent implements OnInit {
    message: Message | null = null;

    constructor(private messageService: MessageService) { }

    ngOnInit() {
        this.messageService.message$.subscribe(message => this.message = message);
    }

    clearMessage() {
        this.messageService.clearMessage();
    }
}
