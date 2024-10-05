import { Component, HostListener } from '@angular/core';

@Component({
    selector: 'app-top-bar',
    templateUrl: './top-bar.component.html',
    styleUrls: ['./top-bar.component.css']
})
export class TopBarComponent {
    ngOnInit(): void {
        this.handleResize();
    }

    @HostListener('window:resize', ['$event'])
    onResize(event: Event): void {
        this.handleResize();
    }

    handleResize(): void {
        const container = document.getElementById('my-container');
        if (container) {
            if (window.innerWidth >= 768) {
                container.classList.add('mx-md-5', 'w-100', 'd-md-flex', 'justify-content-around');
                container.classList.remove('container');
            } else {
                container.classList.remove('mx-md-5', 'w-100', 'd-md-flex', 'justify-content-around');
                container.classList.add('container');
            }
        }
    }
}
