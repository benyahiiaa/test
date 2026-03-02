// src/app/listres/detailres/detailres.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ResidenciesService, Suggestion } from '../../core/services/residences.service';

@Component({
  selector: 'app-details',
  templateUrl: './detailres.component.html',
  styleUrls: ['./detailres.component.css']
})
export class DetailsComponent implements OnInit {
  suggestion: Suggestion | null = null;
  loading = false;
  error = '';
  isEditing = false;
  editingData: Partial<Suggestion> = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private residenciesService: ResidenciesService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadSuggestion(id);
  }

  loadSuggestion(id: number): void {
    this.loading = true;
    this.error = '';
    
    this.residenciesService.getSuggestionById(id).subscribe({
      next: (data: Suggestion) => {
        this.suggestion = data;
        this.loading = false;
        console.log('✅ Suggestion chargée:', data);
      },
      error: (err: any) => {
        console.error('❌ Erreur:', err);
        this.error = 'Impossible de charger la suggestion';
        this.loading = false;
      }
    });
  }

  editSuggestion(): void {
    this.isEditing = true;
    if (this.suggestion) {
      this.editingData = {
        title: this.suggestion.title,
        description: this.suggestion.description,
        category: this.suggestion.category,
        status: this.suggestion.status
      };
    }
  }

  saveEdit(): void {
    if (!this.suggestion) return;
    
    this.loading = true;
    this.error = '';
    
    this.residenciesService.updateSuggestion(this.suggestion.id, this.editingData).subscribe({
      next: (data: Suggestion) => {
        this.suggestion = data;
        this.isEditing = false;
        this.loading = false;
        alert('✅ Suggestion mise à jour avec succès !');
      },
      error: (err: any) => {
        console.error('❌ Erreur:', err);
        this.error = 'Erreur lors de la mise à jour';
        this.loading = false;
      }
    });
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editingData = {};
  }

  deleteSuggestion(): void {
    if (!this.suggestion) return;
    
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette suggestion ?')) {
      return;
    }

    this.loading = true;
    this.error = '';
    
    this.residenciesService.deleteSuggestion(this.suggestion.id).subscribe({
      next: () => {
        this.loading = false;
        alert('✅ Suggestion supprimée avec succès !');
        this.router.navigate(['/listres']);
      },
      error: (err: any) => {
        console.error('❌ Erreur:', err);
        this.error = 'Erreur lors de la suppression';
        this.loading = false;
      }
    });
  }

  likeSuggestion(): void {
    if (!this.suggestion) return;
    
    // Incrémenter le nombre de likes
    this.suggestion.nbLikes = (this.suggestion.nbLikes || 0) + 1;
    
    // TODO: Vous pouvez ajouter ici un appel au service pour sauvegarder le like en base
    alert(`❤️ ${this.suggestion.title} a maintenant ${this.suggestion.nbLikes} likes !`);
  }

  goBack(): void {
    this.router.navigate(['/listres']);
  }
}