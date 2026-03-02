// src/app/listres/listres.component.ts
import { Component, OnInit } from '@angular/core';
import { ResidenciesService, Suggestion } from '../../core/services/residences.service';

@Component({
  selector: 'app-listres',
  templateUrl: './listres.component.html',
  styleUrls: ['./listres.component.css']
})
export class ListresComponent implements OnInit {
  suggestions: Suggestion[] = [];
  loading = false;
  error = '';

  constructor(private residenciesService: ResidenciesService) { }

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions(): void {
    this.loading = true;
    this.error = '';
    
    this.residenciesService.getSuggestions().subscribe({
      next: (data: Suggestion[]) => {
        this.suggestions = data;
        this.loading = false;
        console.log('✅ Suggestions chargées:', data);
      },
      error: (err: any) => {
        console.error('❌ Erreur:', err);
        this.error = 'Impossible de charger les suggestions';
        this.loading = false;
      }
    });
  }

  // ✅ AJOUT DE LA MÉTHODE deleteSuggestion
  deleteSuggestion(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette suggestion ?')) {
      this.loading = true;
      
      this.residenciesService.deleteSuggestion(id).subscribe({
        next: () => {
          this.loadSuggestions(); // Recharger la liste après suppression
          this.loading = false;
          alert('Suggestion supprimée avec succès !');
        },
        error: (err: any) => {
          console.error('❌ Erreur lors de la suppression:', err);
          this.error = 'Erreur lors de la suppression';
          this.loading = false;
        }
      });
    }
  }

  // Optionnel: méthode pour rafraîchir la liste
  refreshList(): void {
    this.loadSuggestions();
  }
}