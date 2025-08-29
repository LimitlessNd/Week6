import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';
import { io } from 'socket.io-client';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent {
  socket: any;
  messages: string[] = [];
  message: string = '';

  constructor() {
    this.socket = io('http://localhost:3000');

    this.socket.on('chatMessage', (msg: string) => {
      this.messages.push(msg);
    });
  }

  sendMessage() {
    if (this.message.trim()) {
      this.socket.emit('chatMessage', this.message);
      this.message = '';
    }
  }
}
