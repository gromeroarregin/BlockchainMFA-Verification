import { Component, OnInit, inject } from '@angular/core';
import { KeyService } from '../key.service';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-verification',
  standalone: false,
  templateUrl: './verification.component.html',
  styleUrl: './verification.component.css'
})

export class VerificationComponent implements OnInit{
  logged: any;
  user: any;
  pubkey: any = 'loading';

  formData: any;
  
  
  constructor(
    public keycloakService: KeyService,
    private activatedRoute: ActivatedRoute,
    private formBuilder: FormBuilder
  ){
    this.formData = this.formBuilder.group({
    smAddress: ''
  })
  }

  ngOnInit() {
    this.pubkey = this.activatedRoute.snapshot.paramMap.get('user');
    
	  this.readProfile().then(data => {this.user = data;});
	  this.readLogged().then(data2 => {this.logged = data2;})
    this.getParams().then(data3 => {this.pubkey = data3;})
  }
  
  onSubmit(){
    let address = this.formData.value.smAddress
	if (address !== undefined && address !== null){
		console.log(address)
		this.formData.reset();
		//TODO Interaccion blockchain
	}
	else{
		window.alert("Ingrese un valor válido");
	}
  }

  async readProfile(){
	  return this.keycloakService.getProfile();
  }
  
  async readLogged(){
	  return this.keycloakService.auth();
  }

  async getParams(){
    return await this.activatedRoute.snapshot.queryParamMap.get('user');
  }


}
