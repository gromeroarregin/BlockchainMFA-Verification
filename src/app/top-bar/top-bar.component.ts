import { Component, OnInit } from '@angular/core';
import { KeyService } from '../key.service';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.css'],
  standalone: false
})
export class TopBarComponent implements OnInit{

  logged: any;

  constructor(
    public keycloakService: KeyService
  ){}
  
  ngOnInit() {
	  this.readLogged().then(data2 => {this.logged = data2})
  }

  login() {
    this.keycloakService.login();
  }

  logout() {
    this.keycloakService.logout();
  }
  
  async readLogged(){
	  return this.keycloakService.auth();
  }
}