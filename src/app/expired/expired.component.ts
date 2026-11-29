import { Component, OnInit } from '@angular/core';
import { KeyService } from '../key.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-expired',
  standalone: false,
  templateUrl: './expired.component.html',
  styleUrl: './expired.component.css'
})
export class ExpiredComponent implements OnInit{

  constructor(public keycloak: KeyService, private cookie: CookieService){}

  ngOnInit(): void {
    this.readLogged().then((res) => {
      if (res){
        this.keycloak.logout();
      }
    })
    this.deleteCookie();
  }

  async readLogged(){
	  return this.keycloak.auth();
  }

  deleteCookie(){
    if (this.cookie.check('alias')){
      this.cookie.delete('alias');
    }
  }

}
