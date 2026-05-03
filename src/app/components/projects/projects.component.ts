import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Project } from '../../models/models';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, FormsModule],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  newName  = '';
  newDesc  = '';
  showForm = false;

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.load(); }

  load() {
    this.api.getProjects().subscribe(p => {
      this.projects = p;
      this.cdr.detectChanges();
    });
  }

  create() {
    if (!this.newName.trim()) return;
    this.api.createProject(this.newName, this.newDesc).subscribe(() => {
      this.newName = '';
      this.newDesc = '';
      this.showForm = false;
      this.load();
    });
  }

  del(id: number) {
    if (!confirm('Delete this project and all its tasks?')) return;
    this.api.deleteProject(id).subscribe(() => this.load());
  }
}