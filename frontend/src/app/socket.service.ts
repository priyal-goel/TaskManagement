import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Injectable({ providedIn: 'root' })
export class SocketService {
  private socket: Socket;

  constructor() {
    this.socket = io('http://localhost:5000');
  }

  onTaskCreated(callback: (task: any) => void) {
    this.socket.on('taskCreated', callback);
  }

  onTaskUpdated(callback: (task: any) => void) {
    this.socket.on('taskUpdated', callback);
  }

  onTaskDeleted(callback: (id: string) => void) {
    this.socket.on('taskDeleted', callback);
  }
}
