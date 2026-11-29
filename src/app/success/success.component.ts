import { Component, OnInit } from '@angular/core';
import { KeyService } from '../key.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-success',
  standalone: false,
  templateUrl: './success.component.html',
  styleUrl: './success.component.css'
})
export class SuccessComponent implements OnInit{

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
