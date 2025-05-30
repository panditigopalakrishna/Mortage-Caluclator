import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MortgageFormComponent } from '../mortgage-form/mortgage-form.component';
import { HttpClientModule } from '@angular/common/http';
import { NgxUiLoaderModule } from 'ngx-ui-loader';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HttpClientModule,NgxUiLoaderModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'mortage-ui';
}
