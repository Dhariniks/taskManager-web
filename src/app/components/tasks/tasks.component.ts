import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, NgIf, NgFor, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { TaskItem, Project, CreateTaskDto } from '../../models/models';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, DatePipe, FormsModule],
  templateUrl: './tasks.component.html'
})
export class TasksComponent implements OnInit {
  tasks: TaskItem[]   = [];
  projects: Project[] = [];
  loading    = false;
  showForm   = false;
  editingTask: TaskItem | null = null;

  filterStatus   = '';
  filterPriority = '';
  filterProject  = 0;

  form: CreateTaskDto = {
    title: '', status: 'Todo', priority: 'Medium', projectId: 0
  };

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadTasks();
    this.api.getProjects().subscribe(p => this.projects = p);
  }

  loadTasks() {
    this.loading = true;
    this.api.getTasks({
      status:    this.filterStatus   || undefined,
      priority:  this.filterPriority || undefined,
      projectId: this.filterProject  || undefined
    }).subscribe({
      next:  t => { this.tasks = t; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  openNewForm() {
    this.editingTask = null;
    this.form = {
      title: '', status: 'Todo', priority: 'Medium',
      projectId: this.projects[0]?.id ?? 0
    };
    this.showForm = true;
  }

  editTask(t: TaskItem) {
    this.editingTask = t;
    this.form = {
      title:        t.title,
      description:  t.description,
      status:       t.status,
      priority:     t.priority,
      projectId:    t.projectId,
      assignedToId: t.assignedToId,
      dueDate:      t.dueDate?.substring(0, 10)
    };
    this.showForm = true;
  }

  saveTask() {
    if (!this.form.title.trim()) return;
    const obs$ = this.editingTask
      ? this.api.updateTask(this.editingTask.id, this.form)
      : this.api.createTask(this.form);
    (obs$ as any).subscribe(() => { this.showForm = false; this.loadTasks(); });
  }

  deleteTask(id: number) {
    if (!confirm('Delete this task?')) return;
    this.api.deleteTask(id).subscribe(() => this.loadTasks());
  }

  changeStatus(t: TaskItem, status: string) {
    this.api.updateTaskStatus(t.id, status).subscribe(() => t.status = status);
  }

  priorityClass(p: string) { return p === 'High' ? 'danger' : p === 'Medium' ? 'warning' : 'success'; }
  statusClass(s: string)   { return s === 'Done' ? 'success' : s === 'InProgress' ? 'primary' : 'secondary'; }
}