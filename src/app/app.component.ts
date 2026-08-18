import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="calculadora">

      <h1>Calculadora</h1>

      <label>Número 1:</label>
      <input type="number" [(ngModel)]="num1">

      <label>Número 2:</label>
      <input type="number" [(ngModel)]="num2">

      <label>Operación:</label>

      <div class="operaciones">
        <button (click)="calcular('+')">+</button>
        <button (click)="calcular('-')">-</button>
        <button (click)="calcular('*')">*</button>
        <button (click)="calcular('/')">/</button>
      </div>

      <label>Resultado:</label>
      <input type="text" [value]="resultado" readonly>

      <label>Historial:</label>

      <div class="historial">
        <p *ngFor="let operacion of historial">
          {{ operacion }}
        </p>
      </div>

    </div>
  `,
  styles: [`
    .calculadora {
      width: 350px;
      margin: 50px auto;
      padding: 25px;
      border: 1px solid #ccc;
      border-radius: 10px;
      font-family: Arial, sans-serif;
    }

    h1 {
      text-align: center;
    }

    label {
      display: block;
      margin-top: 15px;
      margin-bottom: 5px;
    }

    input {
      width: 100%;
      padding: 8px;
      box-sizing: border-box;
    }

    .operaciones {
      display: flex;
      gap: 10px;
    }

    button {
      flex: 1;
      padding: 10px;
      font-size: 18px;
      cursor: pointer;
    }

    .historial {
      border: 1px solid #ccc;
      min-height: 50px;
      padding: 5px;
    }

    .historial p {
      margin: 5px;
    }
  `]
})
export class AppComponent {

  num1: number = 0;
  num2: number = 0;

  resultado: number | string = '';

  historial: string[] = [];

  calcular(operacion: string) {

    switch (operacion) {

      case '+':
        this.resultado = this.num1 + this.num2;
        break;

      case '-':
        this.resultado = this.num1 - this.num2;
        break;

      case '*':
        this.resultado = this.num1 * this.num2;
        break;

      case '/':
        if (this.num2 === 0) {
          this.resultado = 'No se puede dividir por 0';
          return;
        }

        this.resultado = this.num1 / this.num2;
        break;
    }

    this.historial.push(
      `${this.num1} ${operacion} ${this.num2} = ${this.resultado}`
    );
  }
}