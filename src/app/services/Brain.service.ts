import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';

export interface BrainPart {
  id: number;
  name: string;
  function: string;
  region: string;
}

@Injectable({
  providedIn: 'root'
})
export class BrainService {

  // Datos mock (simulando una base de datos)
  private parts: BrainPart[] = [
    { 
      id: 1, 
      name: 'Lóbulo frontal', 
      function: 'Procesamiento cognitivo, toma de decisiones, personalidad.',
      region: 'Frontal'
    },
    { 
      id: 2, 
      name: 'Cerebelo', 
      function: 'Coordinación motora, equilibrio y precisión de movimientos.',
      region: 'Posterior'
    },
    { 
      id: 3, 
      name: 'Hipocampo', 
      function: 'Memoria a largo plazo y navegación espacial.',
      region: 'Temporal'
    },
    { 
      id: 4, 
      name: 'Amígdala', 
      function: 'Procesamiento de emociones, especialmente miedo.',
      region: 'Temporal'
    },
    { 
      id: 5, 
      name: 'Corteza prefrontal', 
      function: 'Planificación, control de impulsos y funciones ejecutivas.',
      region: 'Frontal'
    }
  ];
constructor(private http: HttpClient) {
    console.log('🧠 BrainService inicializado');
  }

  // Método sincrónico (tu método actual)
  getParts(): BrainPart[] {
    return this.parts;
  }

  // Método asíncrono simulando una llamada HTTP
  getPartsAsync(): Observable<BrainPart[]> {
    // Simula una llamada HTTP con delay de 1 segundo
    return of(this.parts).pipe(delay(1000));
  }

  // Obtener una parte específica por ID
  getPartById(id: number): Observable<BrainPart | undefined> {
    const part = this.parts.find(p => p.id === id);
    return of(part).pipe(delay(500));
  }

  // Buscar partes por región
  getPartsByRegion(region: string): BrainPart[] {
    return this.parts.filter(p => p.region === region);
  }

  // Método para consumir una API REAL (comentado, actívalo cuando tengas un backend)
  /*
  getPartsFromAPI(): Observable<BrainPart[]> {
    return this.http.get<BrainPart[]>('https://tu-api.com/brain-parts');
  }
  */
}