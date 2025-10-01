import { Component,input } from '@angular/core';
import { PokeResult } from '../../core/models/poke-result.model'; 
import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { PokeImgPipe } from './poke-img-pipe';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'poke-card',
  imports: [TitleCasePipe,PokeImgPipe,NgOptimizedImage,RouterLink],
  template: `
    <a class="poke-card" [routerLink] = "pokeResult().name">
      <img 
      width="120"
      height="120"
      [alt]="pokeResult().name"
      [ngSrc]="pokeResult().url | pokeImg"
      
      />
      <p>{{pokeResult().name | titlecase}}</p>
    </a>
  `,
  styleUrl: './card.css'
})
export class Card {
  readonly pokeResult = input.required<PokeResult>();
}