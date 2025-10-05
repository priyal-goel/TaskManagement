import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CreateTaskDto, Task } from '../../../core/services/task/task';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss'
})
export class TaskForm {
 private fb = inject(FormBuilder);
  private taskService = inject(Task);
  @Output() taskCreated = new EventEmitter<void>();

  form = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    status: ['pending']
  });

onSubmit() {
  if (this.form.valid) {
    const task = this.form.value as CreateTaskDto;

    this.taskService.addTask(task).subscribe(() => {
      this.form.reset({ status: 'pending' });
      this.taskCreated.emit();
    });
  }
}

}
