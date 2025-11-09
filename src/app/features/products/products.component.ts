import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { StoreService } from '../../core/services/store/store';
import { ApplicationPage } from '../../core/models/common.enum';

@Component({
  selector: 'cartzii-products',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsComponent implements OnInit {

  constructor(private store: StoreService) { }

  ngOnInit() {
    this.store.appState$.subscribe(appState => {
      console.log('Current App State:====', appState);
    });
  }

}
