// src/app/core/services/residences.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Suggestion {
  id: number;
  title: string;        // correspond à name dans la BD
  description: string;  // correspond à address dans la BD
  image: string;
  status: string;
  nbLikes?: number;
  category?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ResidenciesService {
  // URL de votre backend - utilisez le même endpoint pour GET/POST
  private apiUrl = 'http://localhost:3000/residences';

  constructor(private http: HttpClient) { 
    console.log('✅ Service connecté à:', this.apiUrl);
  }

  // Récupérer toutes les résidences
  getSuggestions(): Observable<Suggestion[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(residences => residences.map(res => ({
        id: res.id,
        title: res.name,
        description: res.address,
        image: res.image || '',
        status: res.status,
        nbLikes: 0,
        category: 'Général'
      })))
    );
  }

  // AJOUTER une résidence
  addSuggestion(suggestion: Suggestion): Observable<Suggestion> {
    // Format pour la base ; inclure toutes les propriétés attendues
    const residenceData = {
      name: suggestion.title,
      address: suggestion.description,
      image: suggestion.image || '',
      status: suggestion.status || 'en attente',
      category: suggestion.category || 'Général',
      nbLikes: suggestion.nbLikes || 0
    };
    
    console.log('📤 Envoi au backend:', residenceData);
    
    return this.http.post<any>(this.apiUrl, residenceData, {
      headers: { 'Content-Type': 'application/json' }
    }).pipe(
      map(res => ({
        id: res.id,
        title: res.name,
        description: res.address,
        image: res.image || '',
        status: res.status,
        nbLikes: res.nbLikes || 0,
        category: res.category || 'Général'
      }))
    );
  }

  getSuggestionById(id: number): Observable<Suggestion> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(res => ({
        id: res.id,
        title: res.name,
        description: res.address,
        image: res.image || '',
        status: res.status,
        nbLikes: 0,
        category: 'Général'
      }))
    );
  }

  deleteSuggestion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateSuggestion(id: number, data: Partial<Suggestion>): Observable<any> {
    const updateData = {
      name: data.title,
      address: data.description,
      image: data.image,
      status: data.status
    };
    return this.http.put(`${this.apiUrl}/${id}`, updateData);
  }
}