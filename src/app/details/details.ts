import { Component,input,inject } from '@angular/core';
import { PokeService } from '../core/services/poke.service';
import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'poke-details',
  imports: [TitleCasePipe,NgOptimizedImage,RouterLink],
  template: `
   @if (pokemonResource.isLoading()) {
      <p>Loading...</p>
   } @else if (pokemonResource.error()) {
      <p>Error loading Pokémon.</p>
   } @else {
    @if (pokemonResource.value(); as pokemon) {
      <div class="poke-details">
        <img 
        width="200"
        height="200"
        [alt]="name()"
        [ngSrc]="pokemon.sprites.front_default"
        />

        <h1 class="title">{{name() | titlecase}}</h1>
      <div>
        @for (type of pokemon.types; track type) {
          <span class="type-badge">{{type.type.name}}</span>
        }
      </div>  
      <a routerLink="/" class="back-link">back to pokemon</a>
      </div>
    }
  }
  `,
  styleUrl: './details.css'
})
export default class Details {
  readonly name = input<string>('');

  readonly #pokeService = inject(PokeService);
  protected readonly pokemonResource = this.#pokeService.getPokemon(this.name);
}
