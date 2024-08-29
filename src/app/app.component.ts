import { Component } from '@angular/core';
import {RouterModule, RouterOutlet} from '@angular/router';
import {NgFor, NgIf} from "@angular/common";
import {TeacherTableComponent} from "./components/teacher-table/teacher-table.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf, NgFor,RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'LMSFront';
}
