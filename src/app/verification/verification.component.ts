import { Component, OnInit } from '@angular/core';
import { KeyService } from '../key.service';
import { FormBuilder } from '@angular/forms';
import { CookieService } from 'ngx-cookie-service';
import { ExpressService } from '../express.service';

@Component({
  selector: 'app-verification',
  standalone: false,
  templateUrl: './verification.component.html',
  styleUrl: './verification.component.css'
})

export class VerificationComponent implements OnInit{
  logged: any = false;
  user: any;
  alias: any = 'loading';
  main: any = 'loading';

  formData: any;

  
  
  constructor(public keycloakService: KeyService, private formBuilder: FormBuilder, private cookie: CookieService, private express: ExpressService){
    this.formData = this.formBuilder.group({
    smAddress: ''
    })
  }

  ngOnInit() {
	  this.readProfile().then(data => {this.user = data;});
	  this.readLogged().then(data2 => {this.logged = data2;})
    this.getCookie();
    this.express.getStatus(this.alias).then(res => {
      if (res == 'WAIT'){
        this.express.getMain(this.alias).then(data => {
          console.log(data);
          this.main = data;
        })
      }
      else{
        console.log('Estado de login invalido', res);
        //TODO Expired
      }
    })
    
  }

  
  async onSubmit(){
    let address = this.formData.value.smAddress
		console.log(address)
		this.formData.reset();
		//Interaccion PUT Express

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

  //NGX Methods
  getCookie(){
    if (this.cookie.check('alias'))
      this.alias = this.cookie.get('alias');
    else
      console.error('No existe cookie de alias');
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
