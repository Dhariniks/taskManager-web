import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, NgIf, NgFor, DatePipe } from '@angular/common';
import { ApiService }  from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { DashboardData } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, DatePipe],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  data!: DashboardData;
  loading = true;

  constructor(private api: ApiService, public auth: AuthService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.api.getDashboard().subscribe({
      next:  d => { this.data = d; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  priorityClass(p: string) { return p === 'High' ? 'danger' : p === 'Medium' ? 'warning' : 'success'; }
  statusClass(s: string)   { return s === 'Done' ? 'success' : s === 'InProgress' ? 'primary' : 'secondary'; }
}