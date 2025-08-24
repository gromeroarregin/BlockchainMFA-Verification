import { Component, OnInit, inject } from '@angular/core';
import { KeyService } from '../key.service';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})

export class ProfileComponent implements OnInit{
  logged: any;
  user: any;

  constructor(
    public keycloakService: KeyService
  ){}

  ngOnInit() {
	  this.readProfile().then(data => {this.user = data; console.log(this.user);});
	  this.readLogged().then(data2 => {this.logged = data2; console.log(this.logged);})
  }
  
  async readProfile(){
	  return this.keycloakService.getProfile();
  }
  
  async readLogged(){
	  return this.keycloakService.auth();
  }


}
