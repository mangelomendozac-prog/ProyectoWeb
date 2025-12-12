import { Component, OnInit, OnDestroy } from '@angular/core';
import { BrainService, BrainPart } from '../../services/Brain.service';
import { BrainStateService } from '../../services/brain-state.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-lugaresemblematicos',
  standalone: true,
  templateUrl: './lugaresemblematicos.html',
  styleUrl: './lugaresemblematicos.css',
  imports: []
})
export class Lugaresemblematicos implements OnInit, OnDestroy {

  parts: BrainPart[] = [];
  isLoading: boolean = true;
  selectedPart: BrainPart | null = null;
  private subscription: Subscription | null = null;

  constructor(
    private brainService: BrainService,
    private brainStateService: BrainStateService
  ) {
    console.log('🎯 Constructor de Lugaresemblematicos ejecutado');
  }

  ngOnInit(): void {
    console.log('🚀 ngOnInit ejecutado');
    this.loadParts();
    this.subscribeToSelection();
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
      console.log('🧹 Suscripción limpiada');
    }
  }

  // Cargar partes del cerebro de forma asíncrona
  loadParts(): void {
    console.log('⏳ Iniciando carga de datos...');
    this.isLoading = true;

    // Carga asíncrona (simula una llamada a API)
    this.brainService.getPartsAsync().subscribe({
      next: (data) => {
        this.parts = data;
        this.isLoading = false;
        console.log('✅ Datos cargados (asíncronamente):', data.length, 'partes');
      },
      error: (err) => {
        console.error('❌ Error al cargar datos:', err);
        this.isLoading = false;
      },
      complete: () => {
        console.log('🏁 Observable completado');
      }
    });
  }

  // Suscribirse a cambios en la selección
  subscribeToSelection(): void {
    this.subscription = this.brainStateService.selectedPart$.subscribe({
      next: (part) => {
        this.selectedPart = part;
        console.log('🔄 Selección actualizada en componente:', part?.name || 'ninguna');
      }
    });
  }
// Método para seleccionar una parte
  onSelectPart(part: BrainPart): void {
    console.log('👆 Click en parte:', part.name);
    this.brainStateService.selectPart(part);
  }

  // Método para limpiar selección
  onClearSelection(): void {
    console.log('🗑️ Limpiando selección...');
    this.brainStateService.clearSelection();
  }

  // Verificar si una parte está seleccionada
  isSelected(part: BrainPart): boolean {
    const selected = this.selectedPart?.id === part.id;
    return selected;
  }

  // TrackBy function para mejorar el rendimiento
  trackByFn(index: number, item: BrainPart): number {
    return item.id;
  }
}
