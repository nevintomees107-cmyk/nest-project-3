import { Component } from '@angular/core';
import { Accordion } from '../accordion/accordion';

@Component({
  imports: [Accordion],
  selector: 'app-grid',
  styleUrl: './grid.css',
  templateUrl: './grid.html',
})
export class Grid {}
