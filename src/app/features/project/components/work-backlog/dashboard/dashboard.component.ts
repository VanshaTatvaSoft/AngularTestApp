import { Component } from '@angular/core';
import {CdkDragDrop, CdkDrag, CdkDropList, moveItemInArray, transferArrayItem, CdkDropListGroup} from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';

interface Task {
  id: number;
  taskCode: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High',
  name: string
}
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CdkDropListGroup, CdkDropList, CdkDrag],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  columns: {title: string, tasks: Task[]}[] = [
    {title: 'New', tasks: [
      { id: 1, taskCode: 'T1234', title: 'Research competitors', description: 'Analyze similar products in the market', priority: 'Low', name: 'Vansha Somani' },
      { id: 2, taskCode: 'T1235', title: 'Create user personas', description: 'Develop profiles of target users', priority: 'Medium', name: 'Vansha Somani' }
    ]},
    {title: 'In Progress', tasks: [
      { id: 3, taskCode: 'T1236', title: 'Design UI mockups', description: 'Create initial design concepts', priority: 'Low', name: 'Vansha Somani' },
      { id: 4, taskCode: 'T1237', title: 'Set up development environment', description: 'Install necessary tools and dependencies', priority: 'High', name: 'Vansha Somani' }
    ]},
    {title: 'Dev Completed', tasks: [
      { id: 5, taskCode: 'T1238', title: 'Implement authentication', description: 'Create login/signup functionality', priority: 'Low', name: 'Vansha Somani' }
    ]},
    {title: 'Ready For Testing', tasks: [
      { id: 6, taskCode: 'T1239', title: 'User profile page', description: 'Page for users to manage their settings', priority: 'Medium', name: 'Vansha Somani' }
    ]},
    {title: 'Closed', tasks: [
      { id: 7, taskCode: 'T12310', title: 'Project kickoff meeting', description: 'Initial meeting with stakeholders', priority: 'Low', name: 'Vansha Somani' }
    ]}
  ]

  priorityOptions: ('Low' | 'Medium' | 'High')[] = ['Low', 'Medium', 'High'];

  updatePriority(task: Task, newPriority: 'Low' | 'Medium' | 'High') {
    task.priority = newPriority;
  }

  drop(event: CdkDragDrop<Task[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }
  }
}
