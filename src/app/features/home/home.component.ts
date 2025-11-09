import { ChangeDetectionStrategy, Component, OnInit, ViewEncapsulation } from '@angular/core';
import { StoreService } from '../../core/services/store/store';
import { ApplicationPage } from '../../core/models/common.enum';

@Component({
  selector: 'cartzii-home',
  imports: [],
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {

  constructor(private store: StoreService) {

  }

  ngOnInit() {
    this.store.setAppPage(ApplicationPage.Home);
  }

}
