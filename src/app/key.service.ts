import { Injectable, inject } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { KeycloakProfile } from 'keycloak-js';

@Injectable({
  providedIn: 'root'
})
export class KeyService {

  public readonly keycloak: any;
  public islogged = false;
  public user: KeycloakProfile | null = null;
  public initial = false;
  

  constructor() {
    this.keycloak = inject(KeycloakService);
	this.init();
  }

  async init() {
    this.islogged = await this.keycloak.isLoggedIn();
    if (this.islogged){
      this.user = await this.keycloak.loadUserProfile();
    }
  }

  async auth() {
    this.islogged = await this.keycloak.isLoggedIn();
	return this.islogged;
  }

  login() {
    this.keycloak.login();
  }

  logout() {
    this.keycloak.logout();
  }

  async getProfile() {
    console.log("reading profile")
	this.islogged = await this.keycloak.isLoggedIn();
    if (this.islogged){
      this.user = await this.keycloak.loadUserProfile();
    }
    return this.user;
  }

} 
