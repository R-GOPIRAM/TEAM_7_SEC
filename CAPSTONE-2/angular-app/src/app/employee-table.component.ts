
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { Employee } from "./employee.model";
import {
  BonusPipe,
  EmployeeDatePipe,
  SalaryPipe,
  TitlecaseTextPipe
} from "./pipes";

@Component({
  selector: "app-employee-table",
  standalone: true,
  imports: [SalaryPipe, EmployeeDatePipe, TitlecaseTextPipe, BonusPipe],

  template: `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th class="checkbox-column">Select</th>
            <th>Employee ID</th>
            <th>Employee Name</th>
            <th>Department</th>
            <th>Job Role</th>
            <th>Salary</th>
            <th>Total Compensation</th>
            <th>Joining Date</th>
          </tr>
        </thead>

        <tbody>
          @for (employee of employees; track employee.id) {
            <tr [class.selected]="selectedIds.has(employee.id)">

              <td>
                <input
                  type="checkbox"
                  [checked]="selectedIds.has(employee.id)"
                  (change)="toggle(employee)"
                >
              </td>

              <td class="employee-id">
                #{{ employee.id }}
              </td>

              <td>
                <div class="employee-name">
                  <div class="employee-avatar">
                    {{ employee.name.charAt(0).toUpperCase() }}
                  </div>

                  <span>{{ employee.name | titlecaseText }}</span>
                </div>
              </td>

              <td>
                <span class="department-badge"
                  [class.it]="employee.department === 'IT'"
                  [class.finance]="employee.department === 'Finance'"
                  [class.hr]="employee.department === 'HR'"
                  [class.engineering]="employee.department === 'Engineering'"
                  [class.operations]="employee.department === 'Operations'">
                  {{ employee.department }}
                </span>
              </td>

              <td class="role-cell">
                {{ employee.role | titlecaseText }}
              </td>

              <td class="salary-cell">
                {{ employee.salary | salary }}
              </td>

              <td class="compensation-cell">
                {{ employee.salary | bonus:12 | salary }}
              </td>

              <td class="date-cell">
                {{ employee.joinDate | employeeDate }}
              </td>

            </tr>
          } @empty {
            <tr>
              <td colspan="8" class="empty">
                <div class="empty-icon">⌕</div>
                <strong>No employees found</strong>
                <p>Try changing your search or filter criteria.</p>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,

  styles: [`
    :host {
      display: block;
      width: 100%;
      font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
    }

    .table-wrapper {
      width: 100%;
      overflow-x: auto;
      border-radius: 8px;
    }

    table {
      width: 100%;
      min-width: 950px;
      border-collapse: collapse;
      background: #ffffff;
    }

    thead {
      background: #f7f9fc;
    }

    th {
      padding: 15px 13px;
      text-align: left;
      color: #8792a5;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      white-space: nowrap;
      border-bottom: 1px solid #e9edf4;
    }

    td {
      padding: 15px 13px;
      font-size: 12px;
      color: #526079;
      border-bottom: 1px solid #edf0f5;
      white-space: nowrap;
    }

    tbody tr {
      transition: background 0.2s ease;
    }

    tbody tr:hover {
      background: #f7f9ff;
    }

    tbody tr.selected {
      background: #eff4ff;
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    .checkbox-column {
      width: 65px;
    }

    input[type="checkbox"] {
      width: 16px;
      height: 16px;
      accent-color: #4263eb;
      cursor: pointer;
      vertical-align: middle;
    }

    .employee-id {
      color: #8995a8;
      font-weight: 600;
    }

    .employee-name {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #26354b;
      font-weight: 650;
    }

    .employee-avatar {
      width: 33px;
      height: 33px;
      min-width: 33px;
      border-radius: 50%;
      background: #eaf0ff;
      color: #4263eb;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 700;
    }

    .department-badge {
      display: inline-block;
      padding: 6px 10px;
      border-radius: 20px;
      font-size: 10px;
      font-weight: 650;
      background: #eef2f7;
      color: #526079;
    }

    .department-badge.it {
      background: #eaf0ff;
      color: #4263eb;
    }

    .department-badge.finance {
      background: #e6f8ef;
      color: #15965b;
    }

    .department-badge.hr {
      background: #f4eaff;
      color: #8755d9;
    }

    .department-badge.engineering {
      background: #fff1e6;
      color: #d97706;
    }

    .department-badge.operations {
      background: #e6f5fa;
      color: #1683a5;
    }

    .role-cell {
      color: #647187;
    }

    .salary-cell {
      color: #28364b;
      font-weight: 650;
    }

    .compensation-cell {
      color: #15965b;
      font-weight: 700;
    }

    .date-cell {
      color: #8490a3;
    }

    .empty {
      padding: 55px 20px;
      text-align: center;
      white-space: normal;
    }

    .empty-icon {
      font-size: 30px;
      color: #a3b0c4;
      margin-bottom: 10px;
    }

    .empty strong {
      display: block;
      color: #344158;
      font-size: 14px;
      margin-bottom: 6px;
    }

    .empty p {
      color: #98a2b3;
      font-size: 12px;
      margin: 0;
    }

    @media (max-width: 768px) {
      th, td {
        padding: 12px 10px;
      }
    }
  `]
})

export class EmployeeTableComponent {
  @Input({ required: true }) employees: Employee[] = [];

  @Output() readonly selectionChange = new EventEmitter<Employee[]>();

  selectedIds = new Set<number>();

  toggle(employee: Employee): void {
    if (this.selectedIds.has(employee.id)) {
      this.selectedIds.delete(employee.id);
    } else {
      this.selectedIds.add(employee.id);
    }

    this.selectionChange.emit(
      this.employees.filter(item => this.selectedIds.has(item.id))
    );
  }
}
