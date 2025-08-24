import { Component, Input } from '@angular/core';
import { Modal } from 'bootstrap';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-dialog',
  imports: [CommonModule],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss'
})
export class Dialog {
  @Input() header!: string;
  @Input() has_red_color?: boolean;
  @Input() onClose?: () => void;

  message: string = '';
  private modal: Modal | null = null;

  ngAfterViewInit() {
    const modalElement = document.getElementById('infoModal');
    if (modalElement) {
      this.modal = new Modal(modalElement);

      modalElement.addEventListener('hidden.bs.modal', () => {
        if (this.onClose) {
          this.onClose();
        }
        else{

        }
      });
    }
  }

  show(message: string) {
    this.message = message;
    this.modal?.show();
  }
}
