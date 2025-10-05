import { Component, inject, OnInit } from '@angular/core';
import { Task } from '../../../core/services/task/task';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SocketService } from '../../../socket.service';


@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.html',
  imports: [CommonModule, FormsModule],
  styleUrls: ['./task-list.scss']
})
export class TaskList implements OnInit {
  tasks: any[] = [];
  filterType: 'all' | 'pending' | 'completed' = 'all';
  private socketService = inject(SocketService);

newTask = {
  title: '',
  description: '',
  status: 'pending' as 'pending', 
};


  constructor(private taskService: Task) {}

  ngOnInit() {
    this.loadTasks();
    this.socketService.onTaskCreated((task) => this.tasks.push(task));
  this.socketService.onTaskUpdated((task) => {
    const index = this.tasks.findIndex(t => t._id === task._id);
    if (index !== -1) this.tasks[index] = task;
  });
  this.socketService.onTaskDeleted((id) => {
    this.tasks = this.tasks.filter(t => t._id !== id);
  });
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: (res) => (this.tasks = res),
      error: (err) => console.error('Error fetching tasks', err),
    });
  }

addTask() {
  if (!this.newTask.title.trim()) return;

  const taskToAdd = {
    title: this.newTask.title,
    description: this.newTask.description,
    status: 'pending' as 'pending',
  };

  this.taskService.addTask(taskToAdd).subscribe({
    next: () => {
      this.loadTasks();
      this.newTask = { title: '', description: '', status: 'pending' as 'pending' };
    },
    error: (err) => console.error('Error adding task', err),
  });
}


  deleteTask(id: string) {
    this.taskService.deleteTask(id).subscribe({
      next: () => this.loadTasks(),
      error: (err) => console.error('Error deleting task', err),
    });
  }

  // --- update / edit support ---
  editingTaskId: string | null = null;
  editModel: { title: string; description: string; status: 'pending' | 'completed' } = {
    title: '',
    description: '',
    status: 'pending',
  };

  startEdit(task: any) {
    this.editingTaskId = task._id;
    this.editModel = { title: task.title, description: task.description, status: task.status };
  }

  cancelEdit() {
    this.editingTaskId = null;
    this.editModel = { title: '', description: '', status: 'pending' };
  }

  saveEdit(id: string) {
    const payload: Partial<{ title: string; description: string; status: 'pending' | 'completed' }> = {
      title: this.editModel.title,
      description: this.editModel.description,
      status: this.editModel.status,
    };

    this.taskService.updateTask(id, payload).subscribe({
      next: () => {
        this.loadTasks();
        this.cancelEdit();
      },
      error: (err) => console.error('Error updating task', err),
    });
  }

  filter(type: 'all' | 'pending' | 'completed') {
    this.filterType = type;
  }

  get filteredTasks() {
    if (this.filterType === 'all') return this.tasks;
    return this.tasks.filter((t) => t.status === this.filterType);
  }
}
