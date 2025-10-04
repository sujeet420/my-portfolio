import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule , ReactiveFormsModule} from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './sections/hero/hero.component';
// import { AboutComponent } from './sections/about/about.component';
import { SkillsComponent } from './sections/skills/skills.component';
import { EducationComponent } from './sections/education/education.component';
import { WorkComponent } from './sections/work/work.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { FooterComponent } from './components/footer/footer.component';
import { ContactComponent } from "./sections/contact/contact.component";


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HeroComponent,
    // AboutComponent,
    SkillsComponent,
    EducationComponent,
    WorkComponent,
    ExperienceComponent,
    FooterComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    ContactComponent,
    CommonModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
