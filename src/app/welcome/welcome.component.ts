import { Component, OnInit } from '@angular/core';
import { KeyService } from '../key.service';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: false,
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css'
})
export class WelcomeComponent implements OnInit{
  logged: any;
  alias: any = 'loading';

  constructor(public keycloakService: KeyService, private router: Router, private cookie: CookieService, private route: ActivatedRoute){}
  
  ngOnInit(): void {
    this.readLogged().then(data => {
      this.logged = data;
      if (this.logged){
        this.router.navigate(['/verification']);
      }
      if (!this.logged){
        
      }
    })
    this.getParams().then(data => {
      this.alias = data;
      this.setCookie();
    })
  }

  //Keycloak Methods
  login() {
    this.keycloakService.login();
  }

  logout() {
    this.keycloakService.logout();
  }
  
  async readLogged(){
	  return this.keycloakService.auth();
  }

  //NGX Methods
  async getParams(){
    return await this.route.snapshot.queryParamMap.get('alias');
  }

  setCookie(){
    this.cookie.set('alias', this.alias);
    console.log('Cookie saved: ', this.cookie.get('alias'))
  }
}
