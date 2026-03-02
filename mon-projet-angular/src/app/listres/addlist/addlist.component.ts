// src/app/listres/addlist/addlist.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ResidenciesService, Suggestion } from '../../core/services/residences.service';

@Component({
  selector: 'app-addlist',
  templateUrl: './addlist.component.html',
  styleUrls: ['./addlist.component.css']
})
export class AddlistComponent {
  // Objet suggestion avec valeurs par défaut
  suggestion: Suggestion = {
    id: 0,
    title: '',
    description: '',
    image: '',
    status: 'en attente',
    nbLikes: 0,
    category: 'Général'
  };

  // Liste des catégories disponibles
  categories: string[] = [
    'Général',
    'Infrastructure et bâtiments',
    'Espaces verts',
    'Voirie et réseaux',
    'Éclairage public',
    'Équipements publics',
    'Transport et mobilité',
    'Propreté et environnement'
  ];

  loading = false;
  error = '';
  success = '';

  constructor(
    private router: Router,
    private residenciesService: ResidenciesService
  ) {}

  // Soumission du formulaire
  onSubmit(): void {
    // Réinitialiser les messages
    this.error = '';
    this.success = '';

    // Validation du titre
    if (!this.suggestion.title || this.suggestion.title.trim().length < 5) {
      this.error = 'Le titre doit contenir au moins 5 caractères';
      return;
    }

    // Validation de la description
    if (!this.suggestion.description || this.suggestion.description.trim().length < 30) {
      this.error = 'La description doit contenir au moins 30 caractères';
      return;
    }

    // Validation de la catégorie
    if (!this.suggestion.category) {
      this.error = 'Veuillez sélectionner une catégorie';
      return;
    }

    // Nettoyer les données
    this.suggestion.title = this.suggestion.title.trim();
    this.suggestion.description = this.suggestion.description.trim();
    this.suggestion.image = this.suggestion.image.trim();

    this.loading = true;

    // Appel au service
    this.residenciesService.addSuggestion(this.suggestion).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = '✅ Résidence ajoutée avec succès !';
        
        // Redirection après 2 secondes
        setTimeout(() => {
          this.router.navigate(['/listres']);
        }, 2000);
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        this.loading = false;
        this.error = '❌ Erreur lors de l\'ajout';
      }
    });
  }

  // Annulation
  onCancel(): void {
    if (confirm('Voulez-vous vraiment annuler ? Les données saisies seront perdues.')) {
      this.router.navigate(['/listres']);
    }
  }

  // Réinitialiser le formulaire
  resetForm(): void {
    this.suggestion = {
      id: 0,
      title: '',
      description: '',
      image: '',
      status: 'en attente',
      nbLikes: 0,
      category: 'Général'
    };
    this.error = '';
    this.success = '';
  }

  // Vérifier si le formulaire est valide - CORRIGÉ pour retourner un boolean strict
  isFormValid(): boolean {
    return (
      this.suggestion.title?.trim().length >= 5 &&
      this.suggestion.description?.trim().length >= 30 &&
      this.suggestion.category !== null &&
      this.suggestion.category !== undefined &&
      this.suggestion.category !== ''
    );
  }

  // Méthodes supplémentaires si nécessaire
  getTitleLength(): number {
    return this.suggestion.title?.length || 0;
  }

  getDescriptionLength(): number {
    return this.suggestion.description?.length || 0;
  }

  isTitleValid(): boolean {
    return this.suggestion.title?.trim().length >= 5;
  }

  isDescriptionValid(): boolean {
    return this.suggestion.description?.trim().length >= 30;
  }

  isCategoryValid(): boolean {
    return this.suggestion.category !== null && 
           this.suggestion.category !== undefined && 
           this.suggestion.category !== '';
  }
}