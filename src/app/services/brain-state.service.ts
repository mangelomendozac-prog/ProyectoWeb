import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { BrainPart } from './Brain.service';

@Injectable({
  providedIn: 'root'
})
export class BrainStateService {

  // BehaviorSubject: mantiene el último valor emitido
  private selectedPartSubject = new BehaviorSubject<BrainPart | null>(null);

  // Observable público para que los componentes se suscriban
  public selectedPart$: Observable<BrainPart | null> = this.selectedPartSubject.asObservable();

  // Historial de partes seleccionadas
  private selectionHistory: BrainPart[] = [];

  constructor() {
    console.log('🧠 BrainStateService inicializado (singleton en root)');
  }

  // Método para seleccionar una parte del cerebro
  selectPart(part: BrainPart): void {
    this.selectedPartSubject.next(part);
    this.selectionHistory.push(part);
    console.log('✅ Parte seleccionada:', part.name);
  }

  // Método para limpiar la selección
  clearSelection(): void {
    this.selectedPartSubject.next(null);
    console.log('🗑️ Selección limpiada');
  }

  // Obtener el historial de selecciones
  getSelectionHistory(): BrainPart[] {
    return [...this.selectionHistory];
  }

  // Obtener la parte actualmente seleccionada (valor sincrónico)
  getCurrentSelection(): BrainPart | null {
    return this.selectedPartSubject.value;
  }
}
