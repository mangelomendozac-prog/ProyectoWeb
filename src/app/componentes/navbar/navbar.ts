import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BrainStateService } from '../../services/brain-state.service';
import { BrainPart } from '../../services/Brain.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit, OnDestroy {

  selectedPart: BrainPart | null = null;
  private subscription: Subscription | null = null;

  constructor(private brainStateService: BrainStateService) {}

  ngOnInit(): void {
    // Suscribirse a cambios en la selección
    this.subscription = this.brainStateService.selectedPart$.subscribe({
      next: (part) => {
        this.selectedPart = part;
        if (part) {
          console.log('🔔 Navbar notificado de nueva selección:', part.name);
        }
      }
    });
  }

  ngOnDestroy(): void {
    // Importante: limpiar suscripciones para evitar memory leaks
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  getSelectionHistory(): BrainPart[] {
    return this.brainStateService.getSelectionHistory();
  }
}