import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { StationListComponent } from './components/station-list/station-list.component';
import { PlayerComponent } from './components/player/player.component';
import { RadioService } from './services/radio.service';

@NgModule({
  declarations: [
    AppComponent,
    StationListComponent,
    PlayerComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [RadioService],
  bootstrap: [AppComponent]
})
export class AppModule { }
