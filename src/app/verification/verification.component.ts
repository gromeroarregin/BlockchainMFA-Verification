import { Component, OnDestroy, OnInit } from '@angular/core';
import { KeyService } from '../key.service';
import { FormBuilder } from '@angular/forms';
import { CookieService } from 'ngx-cookie-service';
import { ExpressService } from '../express.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-verification',
  standalone: false,
  templateUrl: './verification.component.html',
  styleUrl: './verification.component.css'
})

export class VerificationComponent implements OnInit, OnDestroy{
  logged: any = false;
  user: any;
  alias: any = 'loading';
  main: any = 'loading';
  attribAddress: any;

  formData: any;

  
  
  constructor(public keycloakService: KeyService, private formBuilder: FormBuilder, private cookie: CookieService,
    private express: ExpressService, private router: Router){

    this.formData = this.formBuilder.group({
    smAddress: ''
    })
  }

  ngOnInit() {
	  this.readProfile().then(data => {
      this.user = data;
      this.attribAddress = this.readAttribute('address');
    });
	  this.readLogged().then(data2 => {this.logged = data2;})
    this.getCookie();
    this.express.getStatus(this.alias).then(res => {
      if (res == 'WAIT'){
        this.express.getMain(this.alias).then(data => {
          this.main = data;
        })
      }
      else{
        console.log('Estado de login invalido', res);
        this.router.navigate(['/expired']);
      }
    })
    
  }

  
  async onSubmit(){
    let address = this.formData.value.smAddress
		console.log('Direccion: ', address)
    this.express.getStatus(this.alias).then(res => {
      if (res == 'VERIFYING'){
        this.express.putSec(this.alias, this.attribAddress, address).then((code) => {
          switch (code){
            case 200:{
              console.log("Verification Successful", code);
              this.router.navigate(['success']);
            }
            break;

            case 403:{
              console.log("Additional account mismatch", code);
              window.alert("Additional account mismatch");
            }
            break;

            case 404:{
              console.log("Contract Not Found", code);
              window.alert("El contrato o el deployer no existen");
            }
            break;

            case 500:{
              console.log("Express Error", code);
              window.alert("Express Error");
            }
            break;

            default:{
              console.log("Error en verificacion: ", code);
            }
          }
        })
      }
      else{
        console.log("Attempt expired during verification");
        this.router.navigate(['expired']);
      }
    });
	}

  ngOnDestroy(): void {
    this.deleteCookie();
    if (this.logged){
      this.logged = false;
      this.keycloakService.logout();
    }
    this.formData.reset();
  }

  async readProfile(){
	  return this.keycloakService.getProfile();
  }
  
  async readLogged(){
	  return this.keycloakService.auth();
  }

  readUser(param:any){
    if (this.user == null){
      return '';
	  }
	  else{
		  return this.user[param]; 
	  }
  }

  readAttribute(param:any){
    if (this.user == null){
      return '';
	  }
	  else{
      try{
        let attrib = this.user.attributes;
        if (Object.keys(attrib).length != 0){
          return this.user.attributes[param][0]; 
        }
        else{
          return 'No address';
        }
      } catch (error){
        return 'Loading';
      }
	  }
  }

  //NGX Methods
  getCookie(){
    if (this.cookie.check('alias'))
      this.alias = this.cookie.get('alias');
    else
      console.error('No existe cookie de alias');
  }

  deleteCookie(){
    if (this.cookie.check('alias')){
      this.alias = '';
      this.cookie.delete('alias');
    }
  }

  //Testing Methods
  sendStatus(status: string){
    switch (status){
      case 'OK':{
        console.log('Sending OK');
        this.express.putState('OK');
      }
      break;

      case 'EXPIRED':{
        console.log('Sending EXPIRED');
        this.express.putState('EXPIRED');
      }
      break;

      case 'VERIFYING':{
        console.log('Sending VERIFYING');
        this.express.putState('VERIFYING');
      }
      break;

      default:
        console.log('Invalid Send');
    }
  }


}
