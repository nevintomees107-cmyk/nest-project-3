import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { Accordion } from '../accordion/accordion';
import { Grid } from '../grid/grid';

@Component({
  imports: [Carousel, Accordion, Grid],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {}
