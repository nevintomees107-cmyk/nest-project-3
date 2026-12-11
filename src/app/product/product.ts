import { ChangeDetectorRef, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api';

@Component({
  imports: [RouterLink],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  cards: any[] = [];
constructor(private Api_service: Api,private cdr:ChangeDetectorRef

) {}

ngOnInit() 
{this.Api_service.getproducts().subscribe((res:any)=>{
  this.cards=res;
  this.cdr.detectChanges();

})

  
}
}
