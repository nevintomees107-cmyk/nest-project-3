import { Component } from '@angular/core';
import { Accordion } from '../accordion/accordion';
import { Carousel } from '../carousel/carousel';
import { Grid } from '../grid/grid';
import { Navbar } from '../navbar/navbar';

@Component({
  imports: [Accordion, Carousel, Grid, Navbar],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
