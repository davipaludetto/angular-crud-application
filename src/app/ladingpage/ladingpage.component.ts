import { Component } from '@angular/core';
import { Profile } from './profile.model';
import { Router } from '@angular/router'; 
import { AuthgoogleService } from '../authgoogle.service';

@Component({
  selector: 'app-ladingpage',
  standalone: false,
  templateUrl: './ladingpage.component.html',
  styleUrl: './ladingpage.component.scss'
})
export class LadingpageComponent {

  profile: Profile | undefined;

  constructor(
    private router: Router,
    private loginService: AuthgoogleService
  ){}

  navegar(){
    this.router.navigate(['/paginas/galeria']);
  }

  logarComGoogle(){
    this.loginService.login();
  }

  isLoggedIn(): boolean{ // verificar uma variável e retornar como booleano
    const dadosGoogle = this.loginService.getLoggedProfile();
    console.log('Dados Google: ', dadosGoogle);
    this.profile = dadosGoogle;
    return !! this.profile;
  }
}
