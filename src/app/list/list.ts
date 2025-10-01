import { Component, inject } from '@angular/core';
import { PokeService } from '../core/services/poke.service';
import { Card } from './card/card';

@Component({
  selector: 'poke-list',
  imports: [Card],
  template: `
   <h1 class = "title">Pokemon List</h1>
   <div class ="poke-container">
    @if (pokeListResource.isLoading()) {
      <p>Loading...</p>
    }
    @else if (pokeListResource.error()) {
      <p>Error loading Pokemon list</p>
    }
    @else {
      <div class="poke-container">
      @let pokelist = pokeListResource.value();
      @for (pokeResult of pokelist?.results; track pokeResult) {
        <poke-card [pokeResult] = "pokeResult" />
      }
      </div>
    }
   </div> 
  `,
  styleUrl: './list.css'
})
export class List {
  readonly #pokeService = inject(PokeService);
  protected readonly  pokeListResource = this.#pokeService.getPokeList();
}
